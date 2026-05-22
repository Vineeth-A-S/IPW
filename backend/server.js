import express from 'express';
import connectDB from './utils/db.js';
import dotenv from 'dotenv';
import cors from 'cors';

// Load env variables
dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
import authRoutes from './routes/authRoutes.js';
import batchRoutes from './routes/batchRoutes.js';

app.use('/api/auth', authRoutes);
app.use('/api/batches', batchRoutes);

// Connect to MongoDB
connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
