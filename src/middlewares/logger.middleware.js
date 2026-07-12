const loggerMiddleware = (req, res, next) => {
  const fecha = new Date().toISOString();
  const metodo = req.method;
  const ruta = req.originalUrl;
  const body = Object.keys(req.body).length > 0 ? JSON.stringify(req.body) : "{}";

  console.log(`[${fecha}] ${metodo} - ${ruta} - Body: ${body}`);

  next();
};

module.exports = loggerMiddleware;
