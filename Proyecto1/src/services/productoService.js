import API from './api';

const productoService = {

  // OBTENER TODOS
  obtenerProductos: async () => {

    try {

      const respuesta = await API.get(
        '/productos'
      );

      return respuesta.data;

    } catch (error) {

      console.log(
        'Error al obtener productos',
        error
      );

      throw error;
    }
  },

  // OBTENER UNO
  obtenerProducto: async (id) => {

    try {

      const respuesta = await API.get(
        `/productos/${id}`
      );

      return respuesta.data;

    } catch (error) {

      console.log(
        'Error al obtener producto',
        error
      );

      throw error;
    }
  },

  // CREAR
  crearProducto: async (producto) => {

    try {

      const respuesta = await API.post(
        '/productos',
        producto
      );

      return respuesta.data;

    } catch (error) {

      console.log(
        'Error al crear producto',
        error
      );

      throw error;
    }
  },

  // ACTUALIZAR
  actualizarProducto: async (
    id,
    producto
  ) => {

    try {

      const respuesta = await API.put(
        `/productos/${id}`,
        producto
      );

      return respuesta.data;

    } catch (error) {

      console.log(
        'Error al actualizar producto',
        error
      );

      throw error;
    }
  },

  // ELIMINAR
  eliminarProducto: async (id) => {

    try {

      const respuesta = await API.delete(
        `/productos/${id}`
      );

      return respuesta.data;

    } catch (error) {

      console.log(
        'Error al eliminar producto',
        error
      );

      throw error;
    }
  }

};

export default productoService;