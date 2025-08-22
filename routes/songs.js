/**
 * @swagger
 * /songs/search:
 *   get:
 *     summary: Buscar canciones por nombre o artista
 *     description: Devuelve una lista de canciones cuyo nombre o artista contenga el texto de búsqueda, sin importar mayúsculas o minúsculas.
 *     tags:
 *       - Songs
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Texto para buscar en el nombre o artista de la canción
 *     responses:
 *       200:
 *         description: Lista de canciones que coinciden con la búsqueda
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   name:
 *                     type: string
 *                     example: "Let It Be"
 *                   artist:
 *                     type: string
 *                     example: "The Beatles"
 *                   url:
 *                     type: string
 *                     example: "https://example.com/let-it-be.mp3"
 *       400:
 *         description: Parámetro de búsqueda faltante o inválido
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "El parámetro de búsqueda es requerido"
 *       404:
 *         description: No se encontraron canciones que coincidan
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "No se encontraron canciones"
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Error interno del servidor"
 */

const express = require('express');
const router = express.Router();

const { searchSongs } = require('../controllers/songController');

const authToken = require('../middleware/authMiddleware');

router.get('/search', authToken, searchSongs);

module.exports = router;
