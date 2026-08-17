import express from 'express';
import cors from 'cors';
import { initDB } from './db';
import { seedCourses } from './seed';
import authRoutes from './routes/auth';
import courseRoutes from './routes/courses';
import progressRoutes from './routes/progress';
import communityRoutes from './routes/community';
import achievementRoutes from './routes/achievements';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

async function start() {
  // Initialize database and seed data
  await initDB();
  seedCourses();

  // Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/courses', courseRoutes);
  app.use('/api/progress', progressRoutes);
  app.use('/api/community', communityRoutes);
  app.use('/api/achievements', achievementRoutes);

  // Health check
  app.get('/api/health', (_, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.listen(PORT, () => {
    console.log(`🌐 LinguaLearn API server running on http://localhost:${PORT}`);
  });
}

start().catch(console.error);