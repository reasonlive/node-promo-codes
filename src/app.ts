import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import promoCodeRoutes from './routes/promoCodeRoutes';
import activationRoutes from './routes/activationRoutes';
import { errorHandler } from './middleware/errorHandler';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

// routes
app.use('/api/promo-codes', promoCodeRoutes);
app.use('/api/activations', activationRoutes);

// health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// global error handler
app.use(errorHandler);

export default app;