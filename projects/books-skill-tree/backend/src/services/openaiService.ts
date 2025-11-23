import OpenAI from 'openai';
import { BookExtractionResult, Book, RoadmapStep } from '../types';
import fs from 'fs';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export const openaiService = {
  async extractBookInfo(imagePath: string): Promise<BookExtractionResult> {
    try {
      const imageBuffer = fs.readFileSync(imagePath);
      const base64Image = imageBuffer.toString('base64');

      const response = await openai.chat.completions.create({
        model: 'gpt-4o',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'Extract the book title and author from this image. If this is a book cover, table of contents, or title page, identify the book title and author. Return your response in JSON format with fields: title (string), author (string), and confidence (number between 0 and 1). If you cannot identify a book, return confidence 0.'
              },
              {
                type: 'image_url',
                image_url: {
                  url: `data:image/jpeg;base64,${base64Image}`
                }
              }
            ]
          }
        ],
        response_format: { type: 'json_object' },
        max_tokens: 500
      });

      const content = response.choices[0].message.content;
      if (!content) {
        throw new Error('No response from OpenAI');
      }

      const result = JSON.parse(content);
      return {
        title: result.title || 'Unknown',
        author: result.author || 'Unknown',
        confidence: result.confidence || 0
      };
    } catch (error) {
      console.error('Error extracting book info:', error);
      throw new Error('Failed to extract book information');
    }
  },

  async generateLearningPlan(goals: string[], books: Book[]): Promise<RoadmapStep[]> {
    try {
      const booksList = books.map(b => `- "${b.title}" by ${b.author}`).join('\n');
      const goalsList = goals.map((g, i) => `${i + 1}. ${g}`).join('\n');

      const response = await openai.chat.completions.create({
        model: 'gpt-4o',
        messages: [
          {
            role: 'system',
            content: 'You are an expert learning advisor who creates personalized reading roadmaps to help people achieve their goals. Analyze the available books and create a strategic reading progression that builds knowledge systematically.'
          },
          {
            role: 'user',
            content: `Create a personalized learning roadmap based on these goals and available books.

GOALS:
${goalsList}

AVAILABLE BOOKS:
${booksList}

Create a reading progression roadmap that:
1. Orders the books strategically to build knowledge progressively
2. Explains why each book is important for achieving the goals
3. Suggests what key takeaways to focus on from each book
4. Estimates time commitment (optional)

Return your response in JSON format as an array of steps with fields:
- bookTitle (string): The exact book title from the list
- bookAuthor (string): The exact author name from the list
- order (number): Reading order (1, 2, 3, etc.)
- reasoning (string): Why this book is important and when to read it
- estimatedDuration (string, optional): How long to spend on it
- keyTakeaways (string array, optional): Main points to focus on

Only include books that are relevant to the goals. If a book isn't helpful, exclude it.`
          }
        ],
        response_format: { type: 'json_object' },
        max_tokens: 2000
      });

      const content = response.choices[0].message.content;
      if (!content) {
        throw new Error('No response from OpenAI');
      }

      const result = JSON.parse(content);
      const roadmap: RoadmapStep[] = result.roadmap || result.steps || [];

      return roadmap.map((step: any, index: number) => {
        const book = books.find(
          b => b.title.toLowerCase() === step.bookTitle.toLowerCase()
        );

        return {
          bookId: book?.id || 0,
          bookTitle: step.bookTitle,
          bookAuthor: step.bookAuthor,
          order: step.order || index + 1,
          reasoning: step.reasoning,
          estimatedDuration: step.estimatedDuration,
          keyTakeaways: step.keyTakeaways
        };
      });
    } catch (error) {
      console.error('Error generating learning plan:', error);
      throw new Error('Failed to generate learning plan');
    }
  }
};
