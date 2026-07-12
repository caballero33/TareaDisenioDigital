const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${new Date().toISOString()} - ${err.message}`);
  console.error(err.stack);

  res.status(500).json({
    status: "error",
    mensaje: "Ocurrió un error interno en el servidor.",
    detalle: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
};

module.exports = errorHandler;
