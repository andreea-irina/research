import { db } from './database';
import { LearningPlan, RoadmapStep } from '../types';

export const learningPlanModel = {
  create: (userId: string, goals: string[], roadmap: RoadmapStep[]): LearningPlan => {
    const stmt = db.prepare(
      'INSERT INTO learning_plans (userId, goals, roadmap) VALUES (?, ?, ?)'
    );
    const result = stmt.run(
      userId,
      JSON.stringify(goals),
      JSON.stringify(roadmap)
    );

    return {
      id: result.lastInsertRowid as number,
      userId,
      goals,
      roadmap,
      createdAt: new Date().toISOString()
    };
  },

  findByUserId: (userId: string): LearningPlan[] => {
    const stmt = db.prepare('SELECT * FROM learning_plans WHERE userId = ? ORDER BY createdAt DESC');
    const rows = stmt.all(userId) as any[];

    return rows.map(row => ({
      ...row,
      goals: JSON.parse(row.goals),
      roadmap: JSON.parse(row.roadmap)
    }));
  },

  findLatestByUserId: (userId: string): LearningPlan | undefined => {
    const stmt = db.prepare('SELECT * FROM learning_plans WHERE userId = ? ORDER BY createdAt DESC LIMIT 1');
    const row = stmt.get(userId) as any;

    if (!row) return undefined;

    return {
      ...row,
      goals: JSON.parse(row.goals),
      roadmap: JSON.parse(row.roadmap)
    };
  }
};
