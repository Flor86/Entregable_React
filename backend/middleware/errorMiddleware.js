const errorMiddleware = (err, req, res, next) => {

  console.log(err.stack);

  res.status(500).json({
    mensaje: 'Error interno del servidor',
    error: err.message
  });
};

export default errorMiddleware;