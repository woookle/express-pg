import express from 'express';
import { 
  register, 
  login, 
  logout, 
  getMe 
} from '../controllers/authController.js';
import { 
  validateRegistration, 
  validateLogin 
} from '../middleware/validationMiddleware.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', validateRegistration, register);
router.post('/login', validateLogin, login);
router.post('/logout', logout);
router.get('/me', authenticateToken, getMe);

export default router;