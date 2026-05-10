import React, { useState } from 'react';

import axios from 'axios';

import { useNavigate } from 'react-router-dom';

import './pages.css';

function Login() {

  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  function manejarCorreo(e) {
    setCorreo(e.target.value);
  }

  function manejarPassword(e) {
    setPassword(e.target.value);
  }

  async function iniciarSesion(e) {

    e.preventDefault();

    try {

      const respuesta = await axios.post(
        'http://localhost:5000/api/auth/Login',
        {
          correo,
          password
        }
      );

      localStorage.setItem(
        'token',
        respuesta.data.token
      );

      console.log(respuesta.data);

      alert('Login exitoso');

      navigate('/dashboard');

    } catch (error) {

      console.log(error);

      alert('Correo o contraseña incorrectos');
    }
  }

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
          onChange={manejarCorreo}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={manejarPassword}
        />

        <button type="submit">
          Ingresar
        </button>

      </form>

    </div>
  );
}

export default Login;