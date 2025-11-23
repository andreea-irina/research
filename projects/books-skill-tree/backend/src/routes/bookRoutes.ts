import { Router } from 'express';
import { bookController } from '../controllers/bookController';
import { upload } from '../middleware/upload';

const router = Router();

router.post('/upload', upload.single('image'), bookController.uploadBook);
router.get('/', bookController.getAllBooks);
router.delete('/:id', bookController.deleteBook);

export default router;
