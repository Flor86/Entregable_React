import React from 'react';

import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

function Ventas() {

  return (
    <div>

      <Navbar />

      <Sidebar />

      <div
        style={{
          marginLeft: '240px',
          padding: '20px'
        }}
      >

        <h1>Ventas</h1>

        <p>Módulo de ventas en construcción.</p>

      </div>

    </div>
  );
}

export default Ventas;