const { Router } = require('express');
const { body } = require('express-validator');
const { validarCampos } = require('../middlewares/validarCampos');

const router = Router();

router.get('/salud', (req, res) => {
  res.json({ estado: 'ok', servicio: 'api-segura' });
});

router.post(
  '/registro',
  [
    body('nombre')
      .trim()
      .notEmpty()
      .withMessage('El nombre no puede estar vacio'),
    body('correo')
      .trim()
      .isEmail()
      .withMessage('El correo debe tener un formato valido')
      .normalizeEmail(),
    // Principio aplicado: validacion de entradas en el limite de confianza.
    // Validar y normalizar los datos antes de procesarlos reduce inyecciones,
    // datos malformados y errores por confiar en informacion enviada por usuarios.
    validarCampos,
  ],
  (req, res) => {
    const { nombre, correo } = req.body;

    res.status(201).json({
      mensaje: 'Registro recibido correctamente',
      usuario: { nombre, correo },
    });
  }
);

router.post(
  '/login',
  [
    body('correo')
      .trim()
      .isEmail()
      .withMessage('El correo debe tener un formato valido')
      .normalizeEmail(),
    body('password')
      .isLength({ min: 8 })
      .withMessage('La contrasena debe tener al menos 8 caracteres'),
    validarCampos,
  ],
  (req, res) => {
    res.json({ mensaje: 'Credenciales con formato valido' });
  }
);

module.exports = router;
