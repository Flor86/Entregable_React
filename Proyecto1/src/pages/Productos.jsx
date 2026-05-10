import React, { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import TablaProductos from "../components/TablaProductos";

import productoService from "../services/productoService";

function Productos() {

  const [productos, setProductos] = useState([]);

  const cargarProductos = async () => {

    try {

      const data =
        await productoService.obtenerProductos();

      setProductos(data);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  return (
    <div>

      <Navbar />

      <Sidebar />

      <div
        style={{
          marginLeft: "240px",
          padding: "20px"
        }}
      >

        <h1>Productos</h1>

        <TablaProductos productos={productos} />

      </div>

    </div>
  );
}

export default Productos;