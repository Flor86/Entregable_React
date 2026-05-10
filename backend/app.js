import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import authRoutes from './routes/authRoutes.js';
import productoRoutes from './routes/productoRoutes.js';
import ventaRoutes from './routes/ventaRoutes.js';

import errorMiddleware from './middleware/errorMiddleware.js';

const app = express();

app.use(cors());

app.use(express.json());

app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.json({
    mensaje: 'API Botica Nova Salud funcionando'
  });
});

app.use('/api/auth', authRoutes);

app.use('/api/productos', productoRoutes);

app.use('/api/ventas', ventaRoutes);

app.use(errorMiddleware);

export default app;