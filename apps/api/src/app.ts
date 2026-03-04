import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import healthRoute from './routes/health';
import { errorHandler } from './middleware/errors';

// Load environment variables from .env file
dotenv.config();

const app = express();

// Handle CORS for requests from the frontend
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  }),
);

// Parse JSON bodies for API requests
app.use(express.json());

// Routes
app.use('/health', healthRoute);

// Error handling middleware
app.use(errorHandler);

export { app };
