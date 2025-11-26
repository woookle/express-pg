import express from 'express';
import { 
  getDashboard, 
  updateProfile 
} from '../controllers/userController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// Все маршруты требуют аутентификации
router.get('/dashboard', authenticateToken, getDashboard);
router.put('/profile', authenticateToken, updateProfile);

export default router;