export interface Book {
  id: number;
  title: string;
  author: string;
  imageUrl: string;
  imagePath: string;
  createdAt: string;
}

export interface Goal {
  id: number;
  userId: string;
  description: string;
  createdAt: string;
}

export interface LearningPlan {
  id: number;
  userId: string;
  goals: string[];
  roadmap: RoadmapStep[];
  createdAt: string;
}

export interface RoadmapStep {
  bookId: number;
  bookTitle: string;
  bookAuthor: string;
  order: number;
  reasoning: string;
  estimatedDuration?: string;
  keyTakeaways?: string[];
}

export interface BookExtractionResult {
  title: string;
  author: string;
  confidence: number;
}
