const { z } = require("zod");

const crearSolicitudSchema = z.object({
  dniCliente: z
    .string({
      required_error: "El DNI del cliente es obligatorio.",
      invalid_type_error: "El DNI debe ser un texto.",
    })
    .min(13, "El DNI debe tener entre 13 y 15 caracteres (puede incluir guiones).")
    .max(15, "El DNI debe tener entre 13 y 15 caracteres (puede incluir guiones)."),

  nombreCompleto: z
    .string({
      required_error: "El nombre completo es obligatorio.",
      invalid_type_error: "El nombre completo debe ser un texto.",
    })
    .min(5, "El nombre completo debe tener al menos 5 caracteres.")
    .max(100, "El nombre completo no puede superar los 100 caracteres."),

  montoSolicitado: z
    .number({
      required_error: "El monto solicitado es obligatorio.",
      invalid_type_error: "El monto solicitado debe ser un número.",
    })
    .min(1000, "El monto mínimo es 1,000.")
    .max(100000, "El monto máximo es 100,000."),

  plazoMeses: z
    .number({
      required_error: "El plazo en meses es obligatorio.",
      invalid_type_error: "El plazo en meses debe ser un número.",
    })
    .int("El plazo en meses debe ser un número entero.")
    .min(1, "El plazo mínimo es 1 mes.")
    .max(60, "El plazo máximo es 60 meses."),

  tasaInteres: z
    .number({ invalid_type_error: "La tasa de interés debe ser un número." })
    .optional()
    .default(5.0),

  estado: z
    .undefined({
      errorMap: () => ({
        message: "El campo 'estado' no puede ser enviado al crear una solicitud.",
      }),
    })
    .optional(),
});

const actualizarSolicitudSchema = z.object({
  nombreCompleto: z
    .string()
    .min(5, "El nombre completo debe tener al menos 5 caracteres.")
    .max(100, "El nombre completo no puede superar los 100 caracteres.")
    .optional(),

  montoSolicitado: z
    .number()
    .min(1000, "El monto mínimo es 1,000.")
    .max(100000, "El monto máximo es 100,000.")
    .optional(),

  plazoMeses: z
    .number()
    .int("El plazo en meses debe ser un número entero.")
    .min(1, "El plazo mínimo es 1 mes.")
    .max(60, "El plazo máximo es 60 meses.")
    .optional(),

  tasaInteres: z.number().optional(),
});

const cambiarEstadoSchema = z.object({
  estado: z.enum(["APROBADA", "RECHAZADA"], {
    required_error: "El campo 'estado' es obligatorio.",
    invalid_type_error: "El estado debe ser un texto.",
    message: "El estado solo puede ser 'APROBADA' o 'RECHAZADA'.",
  }),
});

module.exports = {
  crearSolicitudSchema,
  actualizarSolicitudSchema,
  cambiarEstadoSchema,
};
