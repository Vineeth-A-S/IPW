import express from 'express';
const router = express.Router();
import {
  getBatches,
  createBatch,
  addFruitToBatch,
} from '../controllers/batchController.js';
import { protect } from '../middleware/authMiddleware.js';

router.route('/').get(protect, getBatches).post(protect, createBatch);
router.route('/:batchId/fruits').post(protect, addFruitToBatch);

export default router;
