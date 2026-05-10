import React from 'react';

import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

function Dashboard() {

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

        <h1>Dashboard</h1>

        <div className="cards-container">

          <div className="card">
            <h3>Total Ventas</h3>
            <p>S/ 2500</p>
          </div>

          <div className="card">
            <h3>Productos</h3>
            <p>120</p>
          </div>

          <div className="card">
            <h3>Alertas</h3>
            <p>5 productos</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;