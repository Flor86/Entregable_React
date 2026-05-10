import React from 'react';
import { Link } from 'react-router-dom';
import './components.css';

function Sidebar() {
  return (
    <div className="sidebar">
      <h3>Menú</h3>

      <ul>
        <li>
          <Link to="/dashboard">Dashboard</Link>
        </li>

        <li>
          <Link to="/productos">Productos</Link>
        </li>

        <li>
          <Link to="/ventas">Ventas</Link>
        </li>

        <li>
          <Link to="/reportes">Reportes</Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;