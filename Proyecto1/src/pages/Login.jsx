import React, { useState } from 'react';

import axios from 'axios';

import { useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

import './pages.css';

function Login() {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [correo, setCorreo] = useState('');

  const [password, setPassword] = useState('');

  const iniciarSesion = async (e) => {

    e.preventDefault();

    try {

      const respuesta = await axios.post(
        'http://localhost:5000/api/auth/login',
        {
          correo,
          password
        }
      );

      login(
        respuesta.data.token,
        respuesta.data.usuario
      );

      alert('Bienvenido');

      navigate('/dashboard');

    } catch (error) {

      console.log(error);

      alert('Credenciales incorrectas');
    }
  };

  return (
    <div className="login-container">

      <form
        className="login-form"
        onSubmit={iniciarSesion}
      >

        <h2>Botica Nova Salud</h2>

        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) =>
            setCorreo(e.target.value)
          }
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          required
        />

        <button type="submit">
          Ingresar
        </button>

      </form>

    </div>
  );
}

export default Login;