import pool from '../config/db.js';

export const obtenerProductos = async (req, res) => {
  try {

    const productos = await pool.query(
      'SELECT * FROM productos ORDER BY id_producto ASC'
    );

    res.json(productos.rows);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      mensaje: 'Error al obtener productos'
    });
  }
};

export const obtenerProducto = async (req, res) => {
  try {

    const { id } = req.params;

    const producto = await pool.query(
      'SELECT * FROM productos WHERE id_producto = $1',
      [id]
    );

    if (producto.rows.length === 0) {
      return res.status(404).json({
        mensaje: 'Producto no encontrado'
      });
    }

    res.json(producto.rows[0]);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      mensaje: 'Error del servidor'
    });
  }
};

export const crearProducto = async (req, res) => {
  try {

    const {
      nombre,
      categoria,
      precio,
      stock,
      fecha_vencimiento,
      proveedor
    } = req.body;

    const nuevoProducto = await pool.query(
      `INSERT INTO productos
      (nombre, categoria, precio, stock, fecha_vencimiento, proveedor)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *`,
      [
        nombre,
        categoria,
        precio,
        stock,
        fecha_vencimiento,
        proveedor
      ]
    );

    res.status(201).json({
      mensaje: 'Producto creado',
      producto: nuevoProducto.rows[0]
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      mensaje: 'Error al crear producto'
    });
  }
};

export const actualizarProducto = async (req, res) => {
  try {

    const { id } = req.params;

    const {
      nombre,
      categoria,
      precio,
      stock,
      fecha_vencimiento,
      proveedor
    } = req.body;

    const actualizar = await pool.query(
      `UPDATE productos
      SET nombre = $1,
          categoria = $2,
          precio = $3,
          stock = $4,
          fecha_vencimiento = $5,
          proveedor = $6
      WHERE id_producto = $7
      RETURNING *`,
      [
        nombre,
        categoria,
        precio,
        stock,
        fecha_vencimiento,
        proveedor,
        id
      ]
    );

    res.json({
      mensaje: 'Producto actualizado',
      producto: actualizar.rows[0]
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      mensaje: 'Error al actualizar'
    });
  }
};

export const eliminarProducto = async (req, res) => {
  try {

    const { id } = req.params;

    await pool.query(
      'DELETE FROM productos WHERE id_producto = $1',
      [id]
    );

    res.json({
      mensaje: 'Producto eliminado'
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      mensaje: 'Error al eliminar'
    });
  }
};