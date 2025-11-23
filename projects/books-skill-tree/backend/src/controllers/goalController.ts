import { Request, Response } from 'express';
import { goalModel } from '../models/goalModel';
import { z } from 'zod';

const goalSchema = z.object({
  goals: z.array(z.string().min(1)).min(1).max(5)
});

export const goalController = {
  async setGoals(req: Request, res: Response) {
    try {
      const validation = goalSchema.safeParse(req.body);

      if (!validation.success) {
        return res.status(400).json({
          error: 'Invalid goals format',
          details: validation.error.errors
        });
      }

      const userId = req.headers['x-user-id'] as string || 'default-user';
      const { goals } = validation.data;

      goalModel.deleteByUserId(userId);

      const createdGoals = goals.map(goal =>
        goalModel.create(userId, goal)
      );

      res.json({ goals: createdGoals });
    } catch (error) {
      console.error('Error setting goals:', error);
      res.status(500).json({ error: 'Failed to set goals' });
    }
  },

  async getGoals(req: Request, res: Response) {
    try {
      const userId = req.headers['x-user-id'] as string || 'default-user';
      const goals = goalModel.findByUserId(userId);

      res.json({ goals });
    } catch (error) {
      console.error('Error fetching goals:', error);
      res.status(500).json({ error: 'Failed to fetch goals' });
    }
  }
};
