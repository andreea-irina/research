import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Book } from '../types';
import './BookCollection.css';

interface BookCollectionProps {
  refresh: number;
}

export const BookCollection: React.FC<BookCollectionProps> = ({ refresh }) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadBooks();
  }, [refresh]);

  const loadBooks = async () => {
    try {
      setLoading(true);
      setError(null);
      const { books } = await api.books.getAll();
      setBooks(books);
    } catch (err) {
      setError('Failed to load books');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this book?')) {
      return;
    }

    try {
      await api.books.delete(id);
      setBooks(books.filter(book => book.id !== id));
    } catch (err) {
      alert('Failed to delete book');
    }
  };

  if (loading) {
    return <div className="loading">Loading books...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  if (books.length === 0) {
    return (
      <div className="empty-state">
        <p>No books in your collection yet. Upload your first book to get started!</p>
      </div>
    );
  }

  return (
    <div className="book-collection">
      <h2>Your Book Collection ({books.length})</h2>
      <div className="books-grid">
        {books.map(book => (
          <div key={book.id} className="book-card">
            <div className="book-image">
              <img src={book.imageUrl} alt={book.title} />
            </div>
            <div className="book-info">
              <h3>{book.title}</h3>
              <p className="author">{book.author}</p>
              <button
                className="delete-button"
                onClick={() => handleDelete(book.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
