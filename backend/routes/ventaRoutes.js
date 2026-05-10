import express from 'express';

import {
  obtenerVentas,
  crearVenta
} from '../controllers/ventaController.js';

import verificarToken from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', verificarToken, obtenerVentas);

router.post('/', verificarToken, crearVenta);

export default router;