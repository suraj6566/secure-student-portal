import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import studentRoutes from './routes/studentRoutes';

dotenv.config();

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL ?? 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api', studentRoutes);

export default app;
