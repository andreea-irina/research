# Research Monorepo

A collection of small research and experimental projects.

## Projects

### [Books Skill Tree](./projects/books-skill-tree)

An AI-powered learning roadmap generator that helps you create personalized reading plans based on your book collection and learning goals.

**Features:**
- Upload book screenshots with automatic title/author extraction using AI
- Visual book collection management
- Define 1-5 learning goals
- AI-generated personalized learning roadmaps
- Reading progression with reasoning and key takeaways

**Tech Stack:** React, TypeScript, Node.js, Express, OpenAI API, SQLite

[View detailed documentation →](./projects/books-skill-tree/README.md)

## Monorepo Structure

```
research/
├── projects/
│   └── books-skill-tree/
│       ├── backend/
│       └── frontend/
└── package.json
```

## Getting Started

Each project has its own README with specific setup instructions. Navigate to the project directory for details.

## Scripts

Run projects from the root directory using workspace commands:

```bash
# Books Skill Tree
npm run books-skill-tree:dev        # Run both frontend and backend
npm run books-skill-tree:backend    # Run backend only
npm run books-skill-tree:frontend   # Run frontend only
```
