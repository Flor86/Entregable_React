import express from 'express';

import {
  login,
  register,
  obtenerUsuarios
} from '../controllers/authController.js';

const router = express.Router();
router.get('/usuarios', obtenerUsuarios);

router.post('/login', login);

router.post('/register', register);

export default router;