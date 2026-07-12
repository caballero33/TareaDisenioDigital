const express = require("express");
const loggerMiddleware = require("./middlewares/logger.middleware");
const errorHandler = require("./middlewares/errorHandler.middleware");
const solicitudesRoutes = require("./routes/solicitudes.routes");

const app = express();

app.use(express.json());
app.use(loggerMiddleware);

app.use("/api/solicitudes", solicitudesRoutes);

app.get("/", (req, res) => {
  res.json({
    status: "ok",
    mensaje: "API de Solicitudes de Crédito - Cooperativa",
    version: "1.0.0",
    endpoints: {
      solicitudes: "/api/solicitudes",
    },
  });
});

app.use(errorHandler);

module.exports = app;
