import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import bookRoutes from './routes/bookRoutes';
import goalRoutes from './routes/goalRoutes';
import learningPlanRoutes from './routes/learningPlanRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.use('/api/books', bookRoutes);
app.use('/api/goals', goalRoutes);
app.use('/api/learning-plans', learningPlanRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Books Skill Tree API is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
});
