import React, { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import productoService from "../services/productoService";

function Productos() {

  const [productos, setProductos] = useState([]);

  const [busqueda, setBusqueda] = useState("");

  const [loading, setLoading] = useState(true);

  // FORMULARIO
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");

  // EDICION
  const [modoEdicion, setModoEdicion] =
    useState(false);

  const [idProducto, setIdProducto] =
    useState(null);

  // CARGAR PRODUCTOS
  const cargarProductos = async () => {

    try {

      setLoading(true);

      const data =
        await productoService.obtenerProductos();

      setProductos(data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  // FILTRAR PRODUCTOS
  const productosFiltrados =
    productos.filter((producto) =>
      producto.nombre
        ?.toLowerCase()
        .includes(busqueda.toLowerCase())
    );

  // AGREGAR PRODUCTO
  const agregarProducto = async (e) => {

    e.preventDefault();

    try {

      const nuevoProducto = {
        nombre,
        precio,
        stock
      };

      await productoService.crearProducto(
        nuevoProducto
      );

      alert("Producto agregado");

      limpiarFormulario();

      cargarProductos();

    } catch (error) {

      console.log(error);
    }
  };

  // ELIMINAR PRODUCTO
  const eliminarProducto = async (id) => {

    const confirmar = window.confirm(
      "¿Deseas eliminar este producto?"
    );

    if (!confirmar) return;

    try {

      await productoService.eliminarProducto(id);

      alert("Producto eliminado");

      cargarProductos();

    } catch (error) {

      console.log(error);
    }
  };

  // EDITAR PRODUCTO
  const editarProducto = (producto) => {

    setModoEdicion(true);

    setIdProducto(producto.id_producto);

    setNombre(producto.nombre);

    setPrecio(producto.precio);

    setStock(producto.stock);
  };

  // ACTUALIZAR PRODUCTO
  const actualizarProducto = async (e) => {

    e.preventDefault();

    try {

      const productoActualizado = {
        nombre,
        precio,
        stock
      };

      await productoService.actualizarProducto(
        idProducto,
        productoActualizado
      );

      alert("Producto actualizado");

      limpiarFormulario();

      cargarProductos();

    } catch (error) {

      console.log(error);
    }
  };

  // LIMPIAR
  const limpiarFormulario = () => {

    setNombre("");
    setPrecio("");
    setStock("");

    setModoEdicion(false);

    setIdProducto(null);
  };

  return (

    <div
      style={{
        backgroundColor: "#f4f6f9",
        minHeight: "100vh"
      }}
    >

      <Navbar />

      <Sidebar />

      <div
        style={{
          marginLeft: "240px",
          padding: "30px"
        }}
      >

        {/* HEADER */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px"
          }}
        >

          <div>

            <h1
              style={{
                margin: 0,
                color: "#1e293b"
              }}
            >
              Gestión de Productos
            </h1>

            <p
              style={{
                color: "#64748b",
                marginTop: "8px"
              }}
            >
              Administración del inventario de la botica
            </p>

          </div>

        </div>

        {/* TARJETAS */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            marginBottom: "30px"
          }}
        >

          <div
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "12px",
              flex: 1,
              boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
            }}
          >

            <h3
              style={{
                margin: 0,
                color: "#64748b"
              }}
            >
              Total Productos
            </h3>

            <h2
              style={{
                marginTop: "10px",
                color: "#0f172a"
              }}
            >
              {productos.length}
            </h2>

          </div>

          <div
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "12px",
              flex: 1,
              boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
            }}
          >

            <h3
              style={{
                margin: 0,
                color: "#64748b"
              }}
            >
              Productos Mostrados
            </h3>

            <h2
              style={{
                marginTop: "10px",
                color: "#0f172a"
              }}
            >
              {productosFiltrados.length}
            </h2>

          </div>

        </div>

        {/* FORMULARIO */}
        <form
          onSubmit={
            modoEdicion
              ? actualizarProducto
              : agregarProducto
          }
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "25px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
          }}
        >

          <h2
            style={{
              marginBottom: "20px"
            }}
          >
            {
              modoEdicion
                ? "Editar Producto"
                : "Nuevo Producto"
            }
          </h2>

          <div
            style={{
              display: "flex",
              gap: "15px",
              flexWrap: "wrap"
            }}
          >

            <input
              type="text"
              placeholder="Nombre"
              value={nombre}
              onChange={(e) =>
                setNombre(e.target.value)
              }
              style={{
                flex: 1,
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1"
              }}
            />

            <input
              type="number"
              placeholder="Precio"
              value={precio}
              onChange={(e) =>
                setPrecio(e.target.value)
              }
              style={{
                flex: 1,
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1"
              }}
            />

            <input
              type="number"
              placeholder="Stock"
              value={stock}
              onChange={(e) =>
                setStock(e.target.value)
              }
              style={{
                flex: 1,
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1"
              }}
            />

            <button
              type="submit"
              style={{
                backgroundColor: modoEdicion
                  ? "#f59e0b"
                  : "#2563eb",
                color: "white",
                border: "none",
                padding: "12px 20px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold"
              }}
            >

              {
                modoEdicion
                  ? "Actualizar"
                  : "Agregar"
              }

            </button>

          </div>

        </form>

        {/* BUSCADOR */}
        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "25px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
          }}
        >

          <input
            type="text"
            placeholder="Buscar producto..."
            value={busqueda}
            onChange={(e) =>
              setBusqueda(e.target.value)
            }
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
              outline: "none",
              fontSize: "15px"
            }}
          />

        </div>

        {/* TABLA */}
        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
          }}
        >

          {
            loading
              ? (
                <p>Cargando productos...</p>
              )
              : (

                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse"
                  }}
                >

                  <thead>

                    <tr>

                      <th>ID</th>
                      <th>Nombre</th>
                      <th>Precio</th>
                      <th>Stock</th>
                      <th>Acciones</th>

                    </tr>

                  </thead>

                  <tbody>

                    {
                      productosFiltrados.map(
                        (producto) => (

                          <tr
                            key={
                              producto.id_producto
                            }
                          >

                            <td>
                              {producto.id_producto}
                            </td>

                            <td>
                              {producto.nombre}
                            </td>

                            <td>
                              S/ {producto.precio}
                            </td>

                            <td>
                              {producto.stock}
                            </td>

                            <td>

                              <button
                                onClick={() =>
                                  editarProducto(
                                    producto
                                  )
                                }
                                style={{
                                  backgroundColor:
                                    "#f59e0b",
                                  color: "white",
                                  border: "none",
                                  padding:
                                    "8px 12px",
                                  marginRight: "10px",
                                  borderRadius: "5px",
                                  cursor: "pointer"
                                }}
                              >
                                Editar
                              </button>

                              <button
                                onClick={() =>
                                  eliminarProducto(
                                    producto.id_producto
                                  )
                                }
                                style={{
                                  backgroundColor:
                                    "#dc2626",
                                  color: "white",
                                  border: "none",
                                  padding:
                                    "8px 12px",
                                  borderRadius: "5px",
                                  cursor: "pointer"
                                }}
                              >
                                Eliminar
                              </button>

                            </td>

                          </tr>
                        )
                      )
                    }

                  </tbody>

                </table>
              )
          }

        </div>

      </div>

    </div>
  );
}

export default Productos;