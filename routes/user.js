/**
 * @swagger
 * /me:
 *  get:
 *      summary: Obtener perfil del usuario autenticado
 *      tags: [Auth]
 *      security:
 *          -bearerAuth: []
 *      responses:
 *          200:
 *              description: Datos del usuario autenticado
 *              content:
 *                  application/json:
 *                      schema:
 *                          type: object
 *                          properties:
 *                              id:
 *                                  type: integer
 *                                  example: 1
 *                              name:
 *                                  type: string
 *                                  example: Juan Pérez
 *                              email:
 *                                  type: string
 *                                  format: email
 *                                  example: juan@example.com
 *          401:
 *              description: Token no proporcionado o invalido
 */
const express = require('express');
const router = express.Router();
const { getProfile } = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/me', authMiddleware, getProfile);

module.exports = router;
