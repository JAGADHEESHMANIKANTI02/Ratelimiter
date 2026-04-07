import mongoose from 'mongoose';

const requestSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  name: { type: String, required: true },
  password: { type: String, required: true },
  email: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model('User', requestSchema, 'User');