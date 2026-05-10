import React, { useEffect, useState } from 'react';

import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

import productoService from '../services/productoService';
import ventaService from '../services/ventaService';

function Ventas() {

  // PRODUCTOS
  const [productos, setProductos] =
    useState([]);

  // VENTAS
  const [ventas, setVentas] =
    useState([]);

  // FORMULARIO
  const [cliente, setCliente] =
    useState('');

  const [productoSeleccionado,
    setProductoSeleccionado] =
    useState('');

  const [cantidad, setCantidad] =
    useState(1);

  // CARGAR PRODUCTOS
  const cargarProductos = async () => {

    try {

      const data =
        await productoService.obtenerProductos();

      setProductos(data);

    } catch (error) {

      console.log(error);
    }
  };

  // CARGAR VENTAS
  const cargarVentas = async () => {

    try {

      const data =
        await ventaService.obtenerVentas();

      setVentas(data);

    } catch (error) {

      console.log(error);
    }
  };

  // INICIO
  useEffect(() => {

    cargarProductos();

    cargarVentas();

  }, []);

  // REGISTRAR VENTA
  const agregarVenta = async (e) => {

    e.preventDefault();

    try {

      const producto = productos.find(
        (p) =>
          p.id_producto ===
          parseInt(productoSeleccionado)
      );

      if (!producto) {

        alert('Seleccione un producto');

        return;
      }

      const nuevaVenta = {

        cliente,

        producto: producto.nombre,

        cantidad,

        precio: producto.precio,

        total:
          parseFloat(producto.precio) *
          parseInt(cantidad)
      };

      await ventaService.crearVenta(
        nuevaVenta
      );

      alert('Venta registrada');

      // LIMPIAR
      setCliente('');

      setProductoSeleccionado('');

      setCantidad(1);

      // RECARGAR
      cargarVentas();

    } catch (error) {

      console.log(error);
    }
  };

  // ELIMINAR VENTA
  const eliminarVenta = async (id) => {

    const confirmar = window.confirm(
      '¿Deseas eliminar esta venta?'
    );

    if (!confirmar) return;

    try {

      await ventaService.eliminarVenta(id);

      cargarVentas();

    } catch (error) {

      console.log(error);
    }
  };

  // TOTAL
  const totalVentas =
    ventas.reduce(
      (acc, venta) =>
        acc + parseFloat(venta.total),
      0
    );

  return (

    <div
      style={{
        backgroundColor: '#f4f6f9',
        minHeight: '100vh'
      }}
    >

      <Navbar />

      <Sidebar />

      <div
        style={{
          marginLeft: '240px',
          padding: '30px'
        }}
      >

        {/* HEADER */}
        <div
          style={{
            display: 'flex',
            justifyContent:
              'space-between',
            alignItems: 'center',
            marginBottom: '30px'
          }}
        >

          <div>

            <h1
              style={{
                margin: 0,
                color: '#1e293b'
              }}
            >
              Gestión de Ventas
            </h1>

            <p
              style={{
                color: '#64748b',
                marginTop: '8px'
              }}
            >
              Registro de ventas
              conectadas con PostgreSQL
            </p>

          </div>

        </div>

        {/* TARJETAS */}
        <div
          style={{
            display: 'flex',
            gap: '20px',
            marginBottom: '30px'
          }}
        >

          <div
            style={{
              backgroundColor: 'white',
              padding: '20px',
              borderRadius: '12px',
              flex: 1,
              boxShadow:
                '0 2px 10px rgba(0,0,0,0.08)'
            }}
          >

            <h3
              style={{
                margin: 0,
                color: '#64748b'
              }}
            >
              Total Ventas
            </h3>

            <h2
              style={{
                marginTop: '10px'
              }}
            >
              {ventas.length}
            </h2>

          </div>

          <div
            style={{
              backgroundColor: 'white',
              padding: '20px',
              borderRadius: '12px',
              flex: 1,
              boxShadow:
                '0 2px 10px rgba(0,0,0,0.08)'
            }}
          >

            <h3
              style={{
                margin: 0,
                color: '#64748b'
              }}
            >
              Ingresos Totales
            </h3>

            <h2
              style={{
                marginTop: '10px',
                color: '#16a34a'
              }}
            >
              S/ {totalVentas.toFixed(2)}
            </h2>

          </div>

        </div>

        {/* FORMULARIO */}
        <form
          onSubmit={agregarVenta}
          style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '12px',
            marginBottom: '30px',
            boxShadow:
              '0 2px 10px rgba(0,0,0,0.08)'
          }}
        >

          <h2
            style={{
              marginBottom: '20px'
            }}
          >
            Nueva Venta
          </h2>

          <div
            style={{
              display: 'flex',
              gap: '15px',
              flexWrap: 'wrap'
            }}
          >

            <input
              type="text"
              placeholder="Cliente"
              value={cliente}
              onChange={(e) =>
                setCliente(
                  e.target.value
                )
              }
              style={{
                flex: 1,
                padding: '12px',
                borderRadius: '8px',
                border:
                  '1px solid #cbd5e1'
              }}
            />

            <select
              value={
                productoSeleccionado
              }
              onChange={(e) =>
                setProductoSeleccionado(
                  e.target.value
                )
              }
              style={{
                flex: 1,
                padding: '12px',
                borderRadius: '8px',
                border:
                  '1px solid #cbd5e1'
              }}
            >

              <option value="">
                Seleccione Producto
              </option>

              {
                productos.map(
                  (producto) => (

                    <option
                      key={
                        producto.id_producto
                      }
                      value={
                        producto.id_producto
                      }
                    >

                      {producto.nombre}
                      {' - '}
                      S/ {producto.precio}

                    </option>
                  )
                )
              }

            </select>

            <input
              type="number"
              min="1"
              value={cantidad}
              onChange={(e) =>
                setCantidad(
                  e.target.value
                )
              }
              style={{
                width: '120px',
                padding: '12px',
                borderRadius: '8px',
                border:
                  '1px solid #cbd5e1'
              }}
            />

            <button
              type="submit"
              style={{
                backgroundColor:
                  '#16a34a',
                color: 'white',
                border: 'none',
                padding:
                  '12px 20px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              Registrar Venta
            </button>

          </div>

        </form>

        {/* TABLA */}
        <div
          style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '12px',
            boxShadow:
              '0 2px 10px rgba(0,0,0,0.08)'
          }}
        >

          <table
            style={{
              width: '100%',
              borderCollapse:
                'collapse'
            }}
          >

            <thead>

              <tr
                style={{
                  backgroundColor:
                    '#e2e8f0'
                }}
              >

                <th style={{ padding: '12px' }}>
                  ID
                </th>

                <th style={{ padding: '12px' }}>
                  Cliente
                </th>

                <th style={{ padding: '12px' }}>
                  Producto
                </th>

                <th style={{ padding: '12px' }}>
                  Cantidad
                </th>

                <th style={{ padding: '12px' }}>
                  Precio
                </th>

                <th style={{ padding: '12px' }}>
                  Total
                </th>

                <th style={{ padding: '12px' }}>
                  Fecha
                </th>

                <th style={{ padding: '12px' }}>
                  Acciones
                </th>

              </tr>

            </thead>

            <tbody>

              {
                ventas.map(
                  (venta) => (

                    <tr
                      key={venta.id_venta}
                    >

                      <td
                        style={{
                          padding: '12px'
                        }}
                      >
                        {venta.id_venta}
                      </td>

                      <td
                        style={{
                          padding: '12px'
                        }}
                      >
                        {venta.cliente}
                      </td>

                      <td
                        style={{
                          padding: '12px'
                        }}
                      >
                        {venta.producto}
                      </td>

                      <td
                        style={{
                          padding: '12px'
                        }}
                      >
                        {venta.cantidad}
                      </td>

                      <td
                        style={{
                          padding: '12px'
                        }}
                      >
                        S/ {venta.precio}
                      </td>

                      <td
                        style={{
                          padding: '12px',
                          color: '#16a34a',
                          fontWeight:
                            'bold'
                        }}
                      >
                        S/ {venta.total}
                      </td>

                      <td
                        style={{
                          padding: '12px'
                        }}
                      >
                        {venta.fecha}
                      </td>

                      <td
                        style={{
                          padding: '12px'
                        }}
                      >

                        <button
                          onClick={() =>
                            eliminarVenta(
                              venta.id_venta
                            )
                          }
                          style={{
                            backgroundColor:
                              '#dc2626',
                            color: 'white',
                            border: 'none',
                            padding:
                              '8px 12px',
                            borderRadius:
                              '5px',
                            cursor:
                              'pointer'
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

        </div>

      </div>

    </div>
  );
}

export default Ventas;