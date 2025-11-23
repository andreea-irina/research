import { db } from './database';
import { Goal } from '../types';

export const goalModel = {
  create: (userId: string, description: string): Goal => {
    const stmt = db.prepare(
      'INSERT INTO goals (userId, description) VALUES (?, ?)'
    );
    const result = stmt.run(userId, description);

    return {
      id: result.lastInsertRowid as number,
      userId,
      description,
      createdAt: new Date().toISOString()
    };
  },

  findByUserId: (userId: string): Goal[] => {
    const stmt = db.prepare('SELECT * FROM goals WHERE userId = ? ORDER BY createdAt DESC');
    return stmt.all(userId) as Goal[];
  },

  deleteByUserId: (userId: string): boolean => {
    const stmt = db.prepare('DELETE FROM goals WHERE userId = ?');
    const result = stmt.run(userId);
    return result.changes > 0;
  }
};
