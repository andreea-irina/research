import { db } from './database';
import { Book } from '../types';

export const bookModel = {
  create: (book: Omit<Book, 'id' | 'createdAt'>): Book => {
    const stmt = db.prepare(
      'INSERT INTO books (title, author, imageUrl, imagePath) VALUES (?, ?, ?, ?)'
    );
    const result = stmt.run(book.title, book.author, book.imageUrl, book.imagePath);

    return {
      id: result.lastInsertRowid as number,
      ...book,
      createdAt: new Date().toISOString()
    };
  },

  findAll: (): Book[] => {
    const stmt = db.prepare('SELECT * FROM books ORDER BY createdAt DESC');
    return stmt.all() as Book[];
  },

  findById: (id: number): Book | undefined => {
    const stmt = db.prepare('SELECT * FROM books WHERE id = ?');
    return stmt.get(id) as Book | undefined;
  },

  delete: (id: number): boolean => {
    const stmt = db.prepare('DELETE FROM books WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }
};
