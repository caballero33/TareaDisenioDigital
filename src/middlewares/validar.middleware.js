const validarSchema = (schema) => (req, res, next) => {
  const resultado = schema.safeParse(req.body);

  if (!resultado.success) {
    const errores = resultado.error.errors.map((err) => ({
      campo: err.path.join(".") || "body",
      mensaje: err.message,
    }));

    return res.status(400).json({
      status: "error",
      mensaje: "Datos de entrada inválidos.",
      errores,
    });
  }

  req.body = resultado.data;
  next();
};

module.exports = validarSchema;
