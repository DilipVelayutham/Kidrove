import cors from 'cors';
import express from 'express';
import { enquiryRouter } from './routes/enquiryRoutes.js';

const app = express();
const port = Number(process.env.PORT) || 4000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ success: true, message: 'API is running' });
});

app.use('/api', enquiryRouter);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
