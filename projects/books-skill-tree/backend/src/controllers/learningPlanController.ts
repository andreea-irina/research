import { Request, Response } from 'express';
import { learningPlanModel } from '../models/learningPlanModel';
import { goalModel } from '../models/goalModel';
import { bookModel } from '../models/bookModel';
import { openaiService } from '../services/openaiService';

export const learningPlanController = {
  async generatePlan(req: Request, res: Response) {
    try {
      const userId = req.headers['x-user-id'] as string || 'default-user';

      const goals = goalModel.findByUserId(userId);
      if (goals.length === 0) {
        return res.status(400).json({
          error: 'No goals set. Please set your goals first.'
        });
      }

      const books = bookModel.findAll();
      if (books.length === 0) {
        return res.status(400).json({
          error: 'No books in collection. Please add books first.'
        });
      }

      const goalDescriptions = goals.map(g => g.description);
      const roadmap = await openaiService.generateLearningPlan(
        goalDescriptions,
        books
      );

      const learningPlan = learningPlanModel.create(
        userId,
        goalDescriptions,
        roadmap
      );

      res.json({ learningPlan });
    } catch (error) {
      console.error('Error generating learning plan:', error);
      res.status(500).json({ error: 'Failed to generate learning plan' });
    }
  },

  async getLatestPlan(req: Request, res: Response) {
    try {
      const userId = req.headers['x-user-id'] as string || 'default-user';
      const learningPlan = learningPlanModel.findLatestByUserId(userId);

      if (!learningPlan) {
        return res.status(404).json({
          error: 'No learning plan found. Generate one first.'
        });
      }

      res.json({ learningPlan });
    } catch (error) {
      console.error('Error fetching learning plan:', error);
      res.status(500).json({ error: 'Failed to fetch learning plan' });
    }
  },

  async getAllPlans(req: Request, res: Response) {
    try {
      const userId = req.headers['x-user-id'] as string || 'default-user';
      const learningPlans = learningPlanModel.findByUserId(userId);

      res.json({ learningPlans });
    } catch (error) {
      console.error('Error fetching learning plans:', error);
      res.status(500).json({ error: 'Failed to fetch learning plans' });
    }
  }
};
