const { v4: uuidv4 } = require("uuid");
const solicitudes = require("../data/store");

const crearSolicitud = (req, res) => {
  const { dniCliente, nombreCompleto, montoSolicitado, plazoMeses, tasaInteres } = req.body;

  const nuevaSolicitud = {
    id: uuidv4(),
    dniCliente,
    nombreCompleto,
    montoSolicitado,
    plazoMeses,
    tasaInteres: tasaInteres ?? 5.0,
    estado: "PENDIENTE",
    fechaCreacion: new Date().toISOString(),
  };

  solicitudes.push(nuevaSolicitud);

  return res.status(201).json({
    status: "success",
    mensaje: "Solicitud creada exitosamente.",
    data: nuevaSolicitud,
  });
};

const obtenerSolicitudes = (req, res) => {
  const { estado } = req.query;

  let resultado = solicitudes;

  if (estado) {
    const estadoUpper = estado.toUpperCase();
    resultado = solicitudes.filter((s) => s.estado === estadoUpper);
  }

  return res.status(200).json({
    status: "success",
    total: resultado.length,
    data: resultado,
  });
};

const obtenerSolicitudPorId = (req, res) => {
  const { id } = req.params;
  const solicitud = solicitudes.find((s) => s.id === id);

  if (!solicitud) {
    return res.status(404).json({
      status: "error",
      mensaje: `No se encontró ninguna solicitud con el ID: ${id}`,
    });
  }

  return res.status(200).json({
    status: "success",
    data: solicitud,
  });
};

const actualizarSolicitud = (req, res) => {
  const { id } = req.params;
  const indice = solicitudes.findIndex((s) => s.id === id);

  if (indice === -1) {
    return res.status(404).json({
      status: "error",
      mensaje: `No se encontró ninguna solicitud con el ID: ${id}`,
    });
  }

  const solicitud = solicitudes[indice];

  if (solicitud.estado !== "PENDIENTE") {
    return res.status(409).json({
      status: "error",
      mensaje: `No se puede modificar la solicitud. Estado actual: ${solicitud.estado}`,
    });
  }

  const { nombreCompleto, montoSolicitado, plazoMeses, tasaInteres } = req.body;

  if (nombreCompleto !== undefined) solicitud.nombreCompleto = nombreCompleto;
  if (montoSolicitado !== undefined) solicitud.montoSolicitado = montoSolicitado;
  if (plazoMeses !== undefined) solicitud.plazoMeses = plazoMeses;
  if (tasaInteres !== undefined) solicitud.tasaInteres = tasaInteres;

  solicitudes[indice] = solicitud;

  return res.status(200).json({
    status: "success",
    mensaje: "Solicitud actualizada exitosamente.",
    data: solicitud,
  });
};

const cambiarEstadoSolicitud = (req, res) => {
  const { id } = req.params;
  const { estado } = req.body;

  const indice = solicitudes.findIndex((s) => s.id === id);

  if (indice === -1) {
    return res.status(404).json({
      status: "error",
      mensaje: `No se encontró ninguna solicitud con el ID: ${id}`,
    });
  }

  solicitudes[indice].estado = estado;

  return res.status(200).json({
    status: "success",
    mensaje: `Estado actualizado a '${estado}' exitosamente.`,
    data: solicitudes[indice],
  });
};

const eliminarSolicitud = (req, res) => {
  const { id } = req.params;
  const indice = solicitudes.findIndex((s) => s.id === id);

  if (indice === -1) {
    return res.status(404).json({
      status: "error",
      mensaje: `No se encontró ninguna solicitud con el ID: ${id}`,
    });
  }

  const eliminada = solicitudes.splice(indice, 1)[0];

  return res.status(200).json({
    status: "success",
    mensaje: "Solicitud eliminada exitosamente.",
    data: eliminada,
  });
};

module.exports = {
  crearSolicitud,
  obtenerSolicitudes,
  obtenerSolicitudPorId,
  actualizarSolicitud,
  cambiarEstadoSolicitud,
  eliminarSolicitud,
};
