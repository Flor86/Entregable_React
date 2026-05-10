import pool from '../config/db.js';

const ProductoModel = {

  obtenerProductos: async () => {

    const query = `
      SELECT *
      FROM productos
      ORDER BY id_producto ASC
    `;

    const resultado = await pool.query(query);

    return resultado.rows;
  },

  obtenerProductoPorId: async (id) => {

    const query = `
      SELECT *
      FROM productos
      WHERE id_producto = $1
    `;

    const resultado = await pool.query(query, [id]);

    return resultado.rows[0];
  },

  crearProducto: async (
    nombre,
    categoria,
    precio,
    stock,
    fecha_vencimiento,
    proveedor
  ) => {

    const query = `
      INSERT INTO productos
      (
        nombre,
        categoria,
        precio,
        stock,
        fecha_vencimiento,
        proveedor
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;

    const valores = [
      nombre,
      categoria,
      precio,
      stock,
      fecha_vencimiento,
      proveedor
    ];

    const resultado = await pool.query(
      query,
      valores
    );

    return resultado.rows[0];
  },

  actualizarProducto: async (
    id,
    nombre,
    categoria,
    precio,
    stock,
    fecha_vencimiento,
    proveedor
  ) => {

    const query = `
      UPDATE productos
      SET nombre = $1,
          categoria = $2,
          precio = $3,
          stock = $4,
          fecha_vencimiento = $5,
          proveedor = $6
      WHERE id_producto = $7
      RETURNING *
    `;

    const valores = [
      nombre,
      categoria,
      precio,
      stock,
      fecha_vencimiento,
      proveedor,
      id
    ];

    const resultado = await pool.query(
      query,
      valores
    );

    return resultado.rows[0];
  },

  eliminarProducto: async (id) => {

    const query = `
      DELETE FROM productos
      WHERE id_producto = $1
    `;

    await pool.query(query, [id]);

    return true;
  }

};

export default ProductoModel;