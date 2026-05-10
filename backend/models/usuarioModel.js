import pool from '../config/db.js';

const UsuarioModel = {

  obtenerUsuarios: async () => {

    const query = `
      SELECT id_usuario, nombre, correo, rol
      FROM usuarios
      ORDER BY id_usuario ASC
    `;

    const resultado = await pool.query(query);

    return resultado.rows;
  },

  obtenerUsuarioPorCorreo: async (correo) => {

    const query = `
      SELECT *
      FROM usuarios
      WHERE correo = $1
    `;

    const resultado = await pool.query(query, [correo]);

    return resultado.rows[0];
  },

  crearUsuario: async (
    nombre,
    correo,
    password,
    rol
  ) => {

    const query = `
      INSERT INTO usuarios
      (nombre, correo, password, rol)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;

    const valores = [
      nombre,
      correo,
      password,
      rol
    ];

    const resultado = await pool.query(
      query,
      valores
    );

    return resultado.rows[0];
  }

};

export default UsuarioModel;