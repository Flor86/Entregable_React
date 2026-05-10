import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import Productos from '../pages/Productos';
import Ventas from '../pages/Ventas';
import Reportes from '../pages/Reportes';

function AppRoutes() {

  return (

    <BrowserRouter>

      <Routes>

        {/* LOGIN */}
        <Route
          path="/"
          element={<Login />}
        />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* PRODUCTOS */}
        <Route
          path="/productos"
          element={<Productos />}
        />

        {/* VENTAS */}
        <Route
          path="/ventas"
          element={<Ventas />}
        />

        {/* REPORTES */}
        <Route
          path="/reportes"
          element={<Reportes />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;