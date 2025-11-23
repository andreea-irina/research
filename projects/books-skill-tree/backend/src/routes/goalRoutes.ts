import { Router } from 'express';
import { goalController } from '../controllers/goalController';

const router = Router();

router.post('/', goalController.setGoals);
router.get('/', goalController.getGoals);

export default router;
