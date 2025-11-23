# Books Skill Tree

An intelligent learning roadmap generator that helps you create personalized reading plans based on your book collection and learning goals using AI.

## Features

### 1. Smart Book Collection
- Upload screenshots of book covers, title pages, or table of contents
- AI automatically extracts book title and author using GPT-4 Vision
- Visual gallery of your book collection
- Easy management and deletion of books

### 2. Goal Setting
- Define 1-5 learning goals you want to achieve
- Goals persist and can be updated anytime
- Clear, focused approach to learning

### 3. AI-Generated Learning Roadmap
- Personalized reading progression based on your goals and available books
- Strategic ordering that builds knowledge systematically
- Detailed reasoning for why each book is important
- Key takeaways to focus on for each book
- Estimated time commitments (optional)

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for fast development and building
- React Dropzone for file uploads
- Axios for API communication
- Custom CSS with modern design

### Backend
- Node.js with Express
- TypeScript
- SQLite with better-sqlite3 for data persistence
- OpenAI API (GPT-4o) for vision and text generation
- Multer for file upload handling
- Sharp for image processing

## Prerequisites

- Node.js 18 or higher
- OpenAI API key
- npm or yarn

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd research/projects/books-skill-tree
```

### 2. Install dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. Configure environment variables

Create a `.env` file in the `backend` directory:

```bash
cd backend
cp .env.example .env
```

Edit `.env` and add your OpenAI API key:

```env
PORT=3001
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development
UPLOAD_DIR=./uploads
DATABASE_PATH=./data/books.db
```

## Running the Application

### Option 1: Run from monorepo root

```bash
# From the research/ directory
npm run books-skill-tree:dev
```

### Option 2: Run manually

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## Usage Guide

### Step 1: Add Books
1. Go to the "My Books" tab
2. Drag and drop or click to upload a screenshot of a book
3. The AI will automatically extract the title and author
4. The book will appear in your collection

### Step 2: Set Goals
1. Go to the "My Goals" tab
2. Enter 1-5 learning goals you want to achieve
3. Click "Save Goals"

### Step 3: Generate Roadmap
1. Go to the "Learning Roadmap" tab
2. Click "Generate Plan"
3. The AI will create a personalized reading progression
4. Each step includes:
   - Book to read
   - Why it's important
   - Key takeaways to focus on
   - Estimated duration (if applicable)

### Step 4: Follow Your Roadmap
- Review the recommended reading order
- Understand the reasoning behind each book
- Focus on the suggested key takeaways
- Track your progress as you complete each book

## API Endpoints

### Books
- `POST /api/books/upload` - Upload a book screenshot
- `GET /api/books` - Get all books
- `DELETE /api/books/:id` - Delete a book

### Goals
- `POST /api/goals` - Set learning goals
- `GET /api/goals` - Get current goals

### Learning Plans
- `POST /api/learning-plans/generate` - Generate a new learning plan
- `GET /api/learning-plans/latest` - Get the most recent plan
- `GET /api/learning-plans` - Get all plans

## Project Structure

```
books-skill-tree/
├── backend/
│   ├── src/
│   │   ├── controllers/       # Request handlers
│   │   ├── models/            # Database models
│   │   ├── routes/            # API routes
│   │   ├── services/          # Business logic (OpenAI)
│   │   ├── middleware/        # Upload middleware
│   │   ├── types/             # TypeScript types
│   │   └── index.ts           # Server entry point
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── pages/             # Page components
│   │   ├── services/          # API client
│   │   ├── types/             # TypeScript types
│   │   ├── App.tsx            # Main app component
│   │   └── main.tsx           # Entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
└── README.md
```

## Development

### Build for production

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

### Type checking

```bash
# Backend
cd backend
npm run type-check

# Frontend
cd frontend
npm run type-check
```

## How It Works

### Book Extraction
1. User uploads an image
2. Image is sent to OpenAI GPT-4o with vision capabilities
3. AI analyzes the image and extracts book title and author
4. Confidence score ensures accuracy
5. Book is saved to database with image reference

### Learning Plan Generation
1. User's goals are retrieved from database
2. All books in collection are fetched
3. Goals and book list are sent to OpenAI GPT-4o
4. AI creates a strategic reading order with:
   - Logical progression that builds knowledge
   - Reasoning for why each book is important
   - Key concepts to focus on
   - Estimated time commitments
5. Plan is saved and displayed as an interactive roadmap

## Future Enhancements

- Progress tracking for completed books
- Book recommendations based on goals
- Export learning plans to PDF
- Social sharing of reading lists
- Integration with Goodreads or other book APIs
- Mobile app version
- Multiple user accounts
- Reading notes and highlights

## Troubleshooting

### Images not uploading
- Check that UPLOAD_DIR exists and has write permissions
- Verify image file size is under 10MB
- Ensure image format is supported (PNG, JPG, JPEG, GIF, WebP)

### AI extraction failing
- Verify OpenAI API key is valid
- Check API quota and usage limits
- Ensure image clearly shows book title and author
- Try uploading a clearer or different image

### Database errors
- Check that DATABASE_PATH directory exists
- Verify SQLite is properly installed
- Delete existing database file to reset (will lose data)

### Port already in use
- Change PORT in backend/.env
- Update proxy in frontend/vite.config.ts to match

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
