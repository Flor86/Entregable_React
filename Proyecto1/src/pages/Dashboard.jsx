import React, { useEffect, useState } from 'react';

import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

import productoService from '../services/productoService';
import ventaService from '../services/ventaService';

function Dashboard() {

  const [productos, setProductos] =
    useState([]);

  const [ventas, setVentas] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // CARGAR DATOS
  const cargarDatos = async () => {

    try {

      setLoading(true);

      const productosData =
        await productoService.obtenerProductos();

      const ventasData =
        await ventaService.obtenerVentas();

      setProductos(productosData);

      setVentas(ventasData);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  // CALCULOS
  const totalProductos =
    productos.length;

  const totalVentas =
    ventas.length;

  const ingresosTotales =
    ventas.reduce(
      (acc, venta) =>
        acc + parseFloat(venta.total),
      0
    );

  // STOCK BAJO
  const stockBajo =
    productos.filter(
      (producto) =>
        producto.stock <= 5
    );

  return (

    <div
      style={{
        backgroundColor: '#f1f5f9',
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
            marginBottom: '30px'
          }}
        >

          <h1
            style={{
              margin: 0,
              color: '#0f172a',
              fontSize: '32px'
            }}
          >
            Dashboard
          </h1>

          <p
            style={{
              color: '#64748b',
              marginTop: '10px',
              fontSize: '16px'
            }}
          >
            Panel principal del sistema
            Botica Nova Salud
          </p>

        </div>

        {
          loading
            ? (
              <p>Cargando información...</p>
            )
            : (
              <>

                {/* TARJETAS */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns:
                      'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '20px',
                    marginBottom: '35px'
                  }}
                >

                  {/* INGRESOS */}
                  <div
                    style={{
                      backgroundColor: 'white',
                      padding: '25px',
                      borderRadius: '16px',
                      boxShadow:
                        '0 4px 12px rgba(0,0,0,0.08)'
                    }}
                  >

                    <h3
                      style={{
                        color: '#64748b',
                        marginBottom: '10px'
                      }}
                    >
                      Ingresos Totales
                    </h3>

                    <h1
                      style={{
                        color: '#16a34a',
                        margin: 0,
                        fontSize: '34px'
                      }}
                    >
                      S/ {
                        ingresosTotales.toFixed(2)
                      }
                    </h1>

                  </div>

                  {/* PRODUCTOS */}
                  <div
                    style={{
                      backgroundColor: 'white',
                      padding: '25px',
                      borderRadius: '16px',
                      boxShadow:
                        '0 4px 12px rgba(0,0,0,0.08)'
                    }}
                  >

                    <h3
                      style={{
                        color: '#64748b',
                        marginBottom: '10px'
                      }}
                    >
                      Productos
                    </h3>

                    <h1
                      style={{
                        color: '#2563eb',
                        margin: 0,
                        fontSize: '34px'
                      }}
                    >
                      {totalProductos}
                    </h1>

                  </div>

                  {/* VENTAS */}
                  <div
                    style={{
                      backgroundColor: 'white',
                      padding: '25px',
                      borderRadius: '16px',
                      boxShadow:
                        '0 4px 12px rgba(0,0,0,0.08)'
                    }}
                  >

                    <h3
                      style={{
                        color: '#64748b',
                        marginBottom: '10px'
                      }}
                    >
                      Ventas Registradas
                    </h3>

                    <h1
                      style={{
                        color: '#f59e0b',
                        margin: 0,
                        fontSize: '34px'
                      }}
                    >
                      {totalVentas}
                    </h1>

                  </div>

                  {/* ALERTAS */}
                  <div
                    style={{
                      backgroundColor: 'white',
                      padding: '25px',
                      borderRadius: '16px',
                      boxShadow:
                        '0 4px 12px rgba(0,0,0,0.08)'
                    }}
                  >

                    <h3
                      style={{
                        color: '#64748b',
                        marginBottom: '10px'
                      }}
                    >
                      Stock Bajo
                    </h3>

                    <h1
                      style={{
                        color: '#dc2626',
                        margin: 0,
                        fontSize: '34px'
                      }}
                    >
                      {stockBajo.length}
                    </h1>

                  </div>

                </div>

                {/* TABLA PRODUCTOS */}
                <div
                  style={{
                    backgroundColor: 'white',
                    borderRadius: '16px',
                    padding: '25px',
                    marginBottom: '30px',
                    boxShadow:
                      '0 4px 12px rgba(0,0,0,0.08)'
                  }}
                >

                  <div
                    style={{
                      display: 'flex',
                      justifyContent:
                        'space-between',
                      alignItems: 'center',
                      marginBottom: '20px'
                    }}
                  >

                    <h2
                      style={{
                        margin: 0,
                        color: '#0f172a'
                      }}
                    >
                      Productos con Stock Bajo
                    </h2>

                  </div>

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

                        <th
                          style={{
                            padding: '12px'
                          }}
                        >
                          ID
                        </th>

                        <th
                          style={{
                            padding: '12px'
                          }}
                        >
                          Producto
                        </th>

                        <th
                          style={{
                            padding: '12px'
                          }}
                        >
                          Precio
                        </th>

                        <th
                          style={{
                            padding: '12px'
                          }}
                        >
                          Stock
                        </th>

                      </tr>

                    </thead>

                    <tbody>

                      {
                        stockBajo.length > 0
                          ? (
                            stockBajo.map(
                              (producto) => (

                                <tr
                                  key={
                                    producto.id_producto
                                  }
                                  style={{
                                    borderBottom:
                                      '1px solid #e2e8f0'
                                  }}
                                >

                                  <td
                                    style={{
                                      padding:
                                        '12px'
                                    }}
                                  >
                                    {
                                      producto.id_producto
                                    }
                                  </td>

                                  <td
                                    style={{
                                      padding:
                                        '12px'
                                    }}
                                  >
                                    {
                                      producto.nombre
                                    }
                                  </td>

                                  <td
                                    style={{
                                      padding:
                                        '12px'
                                    }}
                                  >
                                    S/ {
                                      producto.precio
                                    }
                                  </td>

                                  <td
                                    style={{
                                      padding:
                                        '12px',
                                      color:
                                        '#dc2626',
                                      fontWeight:
                                        'bold'
                                    }}
                                  >
                                    {
                                      producto.stock
                                    }
                                  </td>

                                </tr>
                              )
                            )
                          )
                          : (
                            <tr>

                              <td
                                colSpan="4"
                                style={{
                                  textAlign:
                                    'center',
                                  padding:
                                    '20px'
                                }}
                              >
                                No hay productos
                                con stock bajo
                              </td>

                            </tr>
                          )
                      }

                    </tbody>

                  </table>

                </div>

                {/* ACTIVIDAD */}
                <div
                  style={{
                    backgroundColor: 'white',
                    borderRadius: '16px',
                    padding: '25px',
                    boxShadow:
                      '0 4px 12px rgba(0,0,0,0.08)'
                  }}
                >

                  <h2
                    style={{
                      color: '#0f172a',
                      marginBottom: '20px'
                    }}
                  >
                    Actividad Reciente
                  </h2>

                  {
                    ventas.slice(0, 5).map(
                      (venta) => (

                        <div
                          key={venta.id_venta}
                          style={{
                            display: 'flex',
                            justifyContent:
                              'space-between',
                            alignItems: 'center',
                            padding:
                              '15px 0',
                            borderBottom:
                              '1px solid #e2e8f0'
                          }}
                        >

                          <div>

                            <h4
                              style={{
                                margin: 0,
                                color:
                                  '#1e293b'
                              }}
                            >
                              Venta #
                              {
                                venta.id_venta
                              }
                            </h4>

                            <p
                              style={{
                                margin:
                                  '5px 0 0 0',
                                color:
                                  '#64748b'
                              }}
                            >
                              Usuario:
                              {' '}
                              {
                                venta.usuario
                              }
                            </p>

                          </div>

                          <div
                            style={{
                              textAlign:
                                'right'
                            }}
                          >

                            <h3
                              style={{
                                margin: 0,
                                color:
                                  '#16a34a'
                              }}
                            >
                              S/ {
                                venta.total
                              }
                            </h3>

                            <p
                              style={{
                                margin:
                                  '5px 0 0 0',
                                color:
                                  '#64748b'
                              }}
                            >
                              {
                                new Date(
                                  venta.fecha
                                ).toLocaleDateString()
                              }
                            </p>

                          </div>

                        </div>
                      )
                    )
                  }

                </div>

              </>
            )
        }

      </div>

    </div>
  );
}

export default Dashboard;