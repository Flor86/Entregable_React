import React from 'react';

import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

function Reportes() {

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

        <h1>Reportes</h1>

        <p>Reportes del sistema.</p>

      </div>

    </div>
  );
}

export default Reportes;