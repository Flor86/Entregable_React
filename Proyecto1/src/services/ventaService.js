import API from './api';

const ventaService = {

  obtenerVentas: async () => {

    const respuesta = await API.get('/ventas');

    return respuesta.data;
  },

  crearVenta: async (venta) => {

    const respuesta = await API.post(
      '/ventas',
      venta
    );

    return respuesta.data;
  }

};

export default ventaService;