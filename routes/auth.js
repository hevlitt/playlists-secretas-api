/**
 * @swagger
 * /auth/register:
 *  post:
 *      summary: Registrar un nuevo usario
 *      tags: [Auth]
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      required:
 *                          -email
 *                          -password
 *                      properties:
 *                          email:
 *                              type: string
 *                          password:
 *                              type: string
 *          responses:
 *              201:
 *                  description: Usuario registrado exitosamente
 *              400:
 *                  description: Error de Validación
 * /auth/login:
 *  post:
 *      summary: Iniciar sesión
 *      tags: [Auth]
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      required:
 *                          -email
 *                          -password
 *                      properties:
 *                          email:
 *                              type: string
 *                              format: email
 *                              example: juan@example.com
 *                          password:
 *                              type: string
 *                              format: password
 *                              example: contrasena123
 *          responses:
 *              200:
 *                  description: Inicio de sesión exitoso
 *                  content:
 *                      application/json:
 *                          schema:
 *                              type: object
 *                              properties:
 *                                  token:
 *                                      type: string
 *                                      example: eyJhbGciOiJIUzI1NiIsInR5cCI6...
 *              401:
 *                  description: Credenciales incorrectas
 *              500:
 *                  description: Error interno del servidor
 */

const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

router.post('/register', register);
router.post('/login', login);

module.exports = router;
