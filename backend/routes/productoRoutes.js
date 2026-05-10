import express from 'express';

import {
  obtenerProductos,
  obtenerProducto,
  crearProducto,
  actualizarProducto,
  eliminarProducto
} from '../controllers/productoController.js';

import verificarToken from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', verificarToken, obtenerProductos);

router.get('/:id', verificarToken, obtenerProducto);

router.post('/', verificarToken, crearProducto);

router.put('/:id', verificarToken, actualizarProducto);

router.delete('/:id', verificarToken, eliminarProducto);

export default router;