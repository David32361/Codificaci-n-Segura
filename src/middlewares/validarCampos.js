const { validationResult } = require('express-validator');

function validarCampos(req, res, next) {
  const errores = validationResult(req);

  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array() });
  }

  return next();
}

module.exports = { validarCampos };
