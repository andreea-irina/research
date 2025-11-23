import { Router } from 'express';
import { learningPlanController } from '../controllers/learningPlanController';

const router = Router();

router.post('/generate', learningPlanController.generatePlan);
router.get('/latest', learningPlanController.getLatestPlan);
router.get('/', learningPlanController.getAllPlans);

export default router;
