import pool from '../config/db.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const login = async (req, res) => {
  try {

    const { correo, password } = req.body;

    const usuario = await pool.query(
      'SELECT * FROM usuarios WHERE correo = $1',
      [correo]
    );

    if (usuario.rows.length === 0) {
      return res.status(404).json({
        mensaje: 'Usuario no encontrado'
      });
    }

    const user = usuario.rows[0];

    const passwordValido = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordValido) {
      return res.status(401).json({
        mensaje: 'Contraseña incorrecta'
      });
    }

    const token = jwt.sign(
      {
        id: user.id_usuario,
        rol: user.rol
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '8h'
      }
    );

    res.json({
      mensaje: 'Login exitoso',
      token,
      usuario: {
        id: user.id_usuario,
        nombre: user.nombre,
        correo: user.correo,
        rol: user.rol
      }
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      mensaje: 'Error del servidor'
    });
  }
};

export const register = async (req, res) => {
  try {

    const { nombre, correo, password, rol } = req.body;

    const existe = await pool.query(
      'SELECT * FROM usuarios WHERE correo = $1',
      [correo]
    );

    if (existe.rows.length > 0) {
      return res.status(400).json({
        mensaje: 'El correo ya existe'
      });
    }

    const salt = await bcrypt.genSalt(10);

    const passwordHash = await bcrypt.hash(
      password,
      salt
    );

    const nuevoUsuario = await pool.query(
      `INSERT INTO usuarios
      (nombre, correo, password, rol)
      VALUES ($1, $2, $3, $4)
      RETURNING *`,
      [nombre, correo, passwordHash, rol]
    );

    res.status(201).json({
      mensaje: 'Usuario registrado',
      usuario: nuevoUsuario.rows[0]
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      mensaje: 'Error del servidor'
    });
  }
};
export const obtenerUsuarios = async (req, res) => {
  try {
    const resultado = await pool.query(
      'SELECT nombre, correo, rol FROM usuarios'
    );

    res.json(resultado.rows);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      mensaje: 'Error al obtener usuarios'
    });
  }
};