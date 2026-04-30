import express from 'express';
import { createTask, getTasks, updateTaskStatus, deleteTask } from '../controllers/taskController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();
router.route('/').post(protect, adminOnly, createTask).get(protect, getTasks);
router.patch('/:id/status', protect, updateTaskStatus);
router.delete('/:id', protect, adminOnly, deleteTask);
export default router;
