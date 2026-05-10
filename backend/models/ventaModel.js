import pool from '../config/db.js';

const VentaModel = {

  obtenerVentas: async () => {

    const query = `
      SELECT *
      FROM ventas
      ORDER BY id_venta DESC
    `;

    const resultado = await pool.query(query);

    return resultado.rows;
  },

  crearVenta: async (
    total,
    id_usuario
  ) => {

    const query = `
      INSERT INTO ventas
      (total, id_usuario)
      VALUES ($1, $2)
      RETURNING *
    `;

    const valores = [
      total,
      id_usuario
    ];

    const resultado = await pool.query(
      query,
      valores
    );

    return resultado.rows[0];
  },

  crearDetalleVenta: async (
    id_venta,
    id_producto,
    cantidad,
    subtotal
  ) => {

    const query = `
      INSERT INTO detalle_venta
      (
        id_venta,
        id_producto,
        cantidad,
        subtotal
      )
      VALUES ($1, $2, $3, $4)
    `;

    const valores = [
      id_venta,
      id_producto,
      cantidad,
      subtotal
    ];

    await pool.query(query, valores);

    return true;
  },

  actualizarStock: async (
    id_producto,
    cantidad
  ) => {

    const query = `
      UPDATE productos
      SET stock = stock - $1
      WHERE id_producto = $2
    `;

    await pool.query(query, [
      cantidad,
      id_producto
    ]);

    return true;
  }

};

export default VentaModel;