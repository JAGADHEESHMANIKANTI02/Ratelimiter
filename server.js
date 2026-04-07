import express from 'express';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import requestRoutes from './routes/requestRoutes.js';

dotenv.config();

const app = express();
app.use(express.json());

// MongoDB connection
connectDB();

app.use('/request', requestRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
