import React from 'react';

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import Productos from '../pages/Productos';
import Ventas from '../pages/Ventas';
import Reportes from '../pages/Reportes';

import { useAuth }
from '../context/AuthContext';

function RutaPrivada({ children }) {

  const { usuario, loading } = useAuth();

  if (loading) {
    return <h2>Cargando...</h2>;
  }

  return usuario
    ? children
    : <Navigate to="/" />;
}

function AppRoutes() {

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={
            <RutaPrivada>
              <Dashboard />
            </RutaPrivada>
          }
        />

        <Route
          path="/productos"
          element={
            <RutaPrivada>
              <Productos />
            </RutaPrivada>
          }
        />

        <Route
          path="/ventas"
          element={
            <RutaPrivada>
              <Ventas />
            </RutaPrivada>
          }
        />

        <Route
          path="/reportes"
          element={
            <RutaPrivada>
              <Reportes />
            </RutaPrivada>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;