import React, { useEffect, useState } from 'react';

import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

import productoService from '../services/productoService';
import ventaService from '../services/ventaService';

function Reportes() {

  const [productos, setProductos] =
    useState([]);

  const [ventas, setVentas] =
    useState([]);

  // CARGAR DATOS
  const cargarDatos = async () => {

    try {

      const productosData =
        await productoService.obtenerProductos();

      const ventasData =
        await ventaService.obtenerVentas();

      setProductos(productosData);

      setVentas(ventasData);

    } catch (error) {

      console.log(error);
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
            marginBottom: '30px'
          }}
        >

          <h1
            style={{
              margin: 0,
              color: '#1e293b'
            }}
          >
            Reportes del Sistema
          </h1>

          <p
            style={{
              color: '#64748b',
              marginTop: '10px'
            }}
          >
            Visualización general de
            estadísticas y rendimiento
            de la botica
          </p>

        </div>

        {/* TARJETAS */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '20px',
            marginBottom: '30px'
          }}
        >

          {/* PRODUCTOS */}
          <div
            style={{
              backgroundColor: 'white',
              padding: '25px',
              borderRadius: '15px',
              boxShadow:
                '0 2px 10px rgba(0,0,0,0.08)'
            }}
          >

            <h3
              style={{
                color: '#64748b',
                marginBottom: '10px'
              }}
            >
              Total Productos
            </h3>

            <h1
              style={{
                color: '#2563eb',
                margin: 0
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
              borderRadius: '15px',
              boxShadow:
                '0 2px 10px rgba(0,0,0,0.08)'
            }}
          >

            <h3
              style={{
                color: '#64748b',
                marginBottom: '10px'
              }}
            >
              Total Ventas
            </h3>

            <h1
              style={{
                color: '#16a34a',
                margin: 0
              }}
            >
              {totalVentas}
            </h1>

          </div>

          {/* INGRESOS */}
          <div
            style={{
              backgroundColor: 'white',
              padding: '25px',
              borderRadius: '15px',
              boxShadow:
                '0 2px 10px rgba(0,0,0,0.08)'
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
                color: '#dc2626',
                margin: 0
              }}
            >
              S/ {ingresosTotales.toFixed(2)}
            </h1>

          </div>

        </div>

        {/* TABLA VENTAS */}
        <div
          style={{
            backgroundColor: 'white',
            borderRadius: '15px',
            padding: '25px',
            boxShadow:
              '0 2px 10px rgba(0,0,0,0.08)',
            marginBottom: '30px'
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
                color: '#1e293b'
              }}
            >
              Últimas Ventas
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
                  Fecha
                </th>

                <th
                  style={{
                    padding: '12px'
                  }}
                >
                  Usuario
                </th>

                <th
                  style={{
                    padding: '12px'
                  }}
                >
                  Total
                </th>

              </tr>

            </thead>

            <tbody>

              {
                ventas.map((venta) => (

                  <tr
                    key={venta.id_venta}
                    style={{
                      borderBottom:
                        '1px solid #e2e8f0'
                    }}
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
                      {
                        new Date(
                          venta.fecha
                        ).toLocaleDateString()
                      }
                    </td>

                    <td
                      style={{
                        padding: '12px'
                      }}
                    >
                      {venta.usuario}
                    </td>

                    <td
                      style={{
                        padding: '12px',
                        color: '#16a34a',
                        fontWeight: 'bold'
                      }}
                    >
                      S/ {venta.total}
                    </td>

                  </tr>
                ))
              }

            </tbody>

          </table>

        </div>

        {/* RESUMEN */}
        <div
          style={{
            backgroundColor: 'white',
            borderRadius: '15px',
            padding: '25px',
            boxShadow:
              '0 2px 10px rgba(0,0,0,0.08)'
          }}
        >

          <h2
            style={{
              color: '#1e293b'
            }}
          >
            Resumen General
          </h2>

          <p
            style={{
              color: '#64748b',
              lineHeight: '28px'
            }}
          >
            El sistema actualmente cuenta con
            {' '}
            <strong>
              {totalProductos}
            </strong>
            {' '}
            productos registrados y
            {' '}
            <strong>
              {totalVentas}
            </strong>
            {' '}
            ventas realizadas.
            Los ingresos acumulados ascienden
            a
            {' '}
            <strong>
              S/ {ingresosTotales.toFixed(2)}
            </strong>.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Reportes;