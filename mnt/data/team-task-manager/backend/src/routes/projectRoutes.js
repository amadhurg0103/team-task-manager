import express from 'express';
import { createProject, getProjects, getProjectById, addMember, getDashboard } from '../controllers/projectController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();
router.get('/dashboard', protect, getDashboard);
router.route('/').post(protect, adminOnly, createProject).get(protect, getProjects);
router.get('/:id', protect, getProjectById);
router.post('/:id/members', protect, adminOnly, addMember);
export default router;
