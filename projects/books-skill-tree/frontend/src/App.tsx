import React, { useState } from 'react';
import { BooksPage } from './pages/BooksPage';
import { GoalsPage } from './pages/GoalsPage';
import { RoadmapPage } from './pages/RoadmapPage';
import './App.css';

type Tab = 'books' | 'goals' | 'roadmap';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('books');

  return (
    <div className="app">
      <header className="header">
        <h1>Books Skill Tree</h1>
        <p>Build your personalized learning roadmap with AI</p>
      </header>

      <div className="tabs">
        <button
          className={`tab-button ${activeTab === 'books' ? 'active' : ''}`}
          onClick={() => setActiveTab('books')}
        >
          My Books
        </button>
        <button
          className={`tab-button ${activeTab === 'goals' ? 'active' : ''}`}
          onClick={() => setActiveTab('goals')}
        >
          My Goals
        </button>
        <button
          className={`tab-button ${activeTab === 'roadmap' ? 'active' : ''}`}
          onClick={() => setActiveTab('roadmap')}
        >
          Learning Roadmap
        </button>
      </div>

      <div className="content">
        {activeTab === 'books' && <BooksPage />}
        {activeTab === 'goals' && <GoalsPage />}
        {activeTab === 'roadmap' && <RoadmapPage />}
      </div>
    </div>
  );
}

export default App;
