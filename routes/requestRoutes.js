import express from 'express';
import { handleRequest, getAllRequests } from '../controllers/requestController.js';

const router = express.Router();


router.get('/', getAllRequests);
router.post('/', handleRequest);

export default router;
