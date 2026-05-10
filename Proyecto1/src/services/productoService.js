import API from './api';

const productoService = {

  obtenerProductos: async () => {

    const respuesta = await API.get('/productos');

    return respuesta.data;
  },

  obtenerProducto: async (id) => {

    const respuesta = await API.get(
      `/productos/${id}`
    );

    return respuesta.data;
  },

  crearProducto: async (producto) => {

    const respuesta = await API.post(
      '/productos',
      producto
    );

    return respuesta.data;
  },

  actualizarProducto: async (
    id,
    producto
  ) => {

    const respuesta = await API.put(
      `/productos/${id}`,
      producto
    );

    return respuesta.data;
  },

  eliminarProducto: async (id) => {

    const respuesta = await API.delete(
      `/productos/${id}`
    );

    return respuesta.data;
  }

};

export default productoService;