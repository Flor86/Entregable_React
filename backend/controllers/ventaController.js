import pool from '../config/db.js';

export const obtenerVentas = async (req, res) => {
  try {

    const ventas = await pool.query(
      'SELECT * FROM ventas ORDER BY id_venta DESC'
    );

    res.json(ventas.rows);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      mensaje: 'Error al obtener ventas'
    });
  }
};

export const crearVenta = async (req, res) => {
  try {

    const {
      total,
      id_usuario,
      productos
    } = req.body;

    const nuevaVenta = await pool.query(
      `INSERT INTO ventas
      (total, id_usuario)
      VALUES ($1, $2)
      RETURNING *`,
      [total, id_usuario]
    );

    const venta = nuevaVenta.rows[0];

    for (const producto of productos) {

      await pool.query(
        `INSERT INTO detalle_venta
        (id_venta, id_producto, cantidad, subtotal)
        VALUES ($1, $2, $3, $4)`,
        [
          venta.id_venta,
          producto.id_producto,
          producto.cantidad,
          producto.subtotal
        ]
      );

      await pool.query(
        `UPDATE productos
        SET stock = stock - $1
        WHERE id_producto = $2`,
        [
          producto.cantidad,
          producto.id_producto
        ]
      );
    }

    res.status(201).json({
      mensaje: 'Venta registrada',
      venta
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      mensaje: 'Error al registrar venta'
    });
  }
};