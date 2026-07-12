const { Router } = require("express");
const validarSchema = require("../middlewares/validar.middleware");
const {
  crearSolicitudSchema,
  actualizarSolicitudSchema,
  cambiarEstadoSchema,
} = require("../schemas/solicitud.schema");
const {
  crearSolicitud,
  obtenerSolicitudes,
  obtenerSolicitudPorId,
  actualizarSolicitud,
  cambiarEstadoSolicitud,
  eliminarSolicitud,
} = require("../controllers/solicitudes.controller");

const router = Router();

router.post("/", validarSchema(crearSolicitudSchema), crearSolicitud);
router.get("/", obtenerSolicitudes);
router.get("/:id", obtenerSolicitudPorId);
router.put("/:id", validarSchema(actualizarSolicitudSchema), actualizarSolicitud);
router.patch("/:id/estado", validarSchema(cambiarEstadoSchema), cambiarEstadoSolicitud);
router.delete("/:id", eliminarSolicitud);

module.exports = router;
