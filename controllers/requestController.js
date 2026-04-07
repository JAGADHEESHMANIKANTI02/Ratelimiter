import Request from '../models/Request.js';

export async function getAllRequests(req, res) {
  try {
    const requests = await Request.find();
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
}
import { logRequest, isRateLimited } from '../services/rateLimitService.js';

export async function handleRequest(req, res) {
  const { userId, name, password, email } = req.body;
  if (!userId || !name || !password || !email) {
    return res.status(400).json({ message: 'userId, name, password, and email are required' });
  }

  const limited = await isRateLimited(userId);
  if (limited) {
    return res.status(429).json({ message: 'Rate Limit Exceeded' });
  }
  await logRequest({ userId, name, password, email });
  return res.json({ message: 'Allowed' });
}
