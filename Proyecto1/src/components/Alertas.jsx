import React from 'react';
import './components.css';

function Alertas({ productos }) {
  const productosBajoStock = productos.filter(
    (producto) => producto.stock < 10
  );

  return (
    <div className="alertas">
      <h3>Alertas de Stock</h3>

      {productosBajoStock.length === 0 ? (
        <p>No hay alertas.</p>
      ) : (
        productosBajoStock.map((producto) => (
          <div className="alerta-item" key={producto.id_producto}>
            <p>
              {producto.nombre} tiene bajo stock ({producto.stock} unidades)
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default Alertas;