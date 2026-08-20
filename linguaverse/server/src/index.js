import express from 'express';
import cors from 'cors';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { db } from './db.js';
import { seedIfEmpty } from './seed/index.js';
import authRoutes from './routes/auth.js';
import courseRoutes from './routes/courses.js';
import studyRoutes from './routes/study.js';
import progressRoutes from './routes/progress.js';
import recommendRoutes from './routes/recommend.js';
import communityRoutes from './routes/community.js';
import achievementRoutes from './routes/achievements.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(cors());
app.use(express.json());

seedIfEmpty();

app.get('/api/health', (req, res) => res.json({ ok: true, name: 'LinguaVerse API' }));

app.use('/api/auth', authRoutes);
app.use('/api', courseRoutes);
app.use('/api/study', studyRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/recommend', recommendRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/achievements', achievementRoutes);

// 生产模式：托管前端构建产物
const dist = path.join(__dirname, '../../client/dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get(/^(?!\/api).*/, (req, res) => res.sendFile(path.join(dist, 'index.html')));
}

// 统一错误处理
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: '服务器开小差了，请稍后再试' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`[语界 LinguaVerse] API 服务已启动: http://localhost:${PORT}`));
