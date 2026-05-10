import React from 'react';

import { useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

import './components.css';

function Navbar() {

  const navigate = useNavigate();

  const { usuario, logout } = useAuth();

  const cerrarSesion = () => {

    logout();

    navigate('/');
  };

  return (
    <div className="navbar">

      <h2>Botica Nova Salud</h2>

      <div className="navbar-user">

        <span>
          {usuario?.nombre}
        </span>

        <button
          className="logout-btn"
          onClick={cerrarSesion}
        >
          Salir
        </button>

      </div>

    </div>
  );
}

export default Navbar;