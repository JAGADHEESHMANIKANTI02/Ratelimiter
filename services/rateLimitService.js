import Request from '../models/Request.js';
import redisClient from '../config/redisClient.js';

const WINDOW_SIZE = 60; // seconds
const MAX_REQUESTS = 5;

export async function logRequest({ userId, name, password, email }) {
  // Log to MongoDB for record-keeping
  return await Request.create({ userId, name, password, email });
}

export async function isRateLimited(userId) {
  const key = `rate_limit:${userId}`;
  const current = await redisClient.incr(key);
  if (current === 1) {
    await redisClient.expire(key, WINDOW_SIZE);
  }
  return current > MAX_REQUESTS;
}
