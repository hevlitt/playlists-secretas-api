/**
 * @swagger
 * /playlists:
 *   post:
 *     summary: Crear una nueva playlist
 *     description: Crea una nueva playlist para el usuario autenticado. Puede ser pública o secreta. Si es secreta, el usuario tiene un límite de 10 playlists secretas.
 *     tags: [Playlists]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: Mi nueva playlist
 *               description:
 *                 type: string
 *                 example: Lista de canciones para el verano
 *               isSecret:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       201:
 *         description: Playlist creada correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 name:
 *                   type: string
 *                 description:
 *                   type: string
 *                 isSecret:
 *                   type: boolean
 *                 creatorId:
 *                   type: integer
 *       400:
 *         description: El nombre es obligatorio
 *       403:
 *         description: Límite de playlists secretas alcanzado
 *       500:
 *         description: Error al crear la playlist
 */

/**
 * @swagger
 * /playlists:
 *   get:
 *     summary: Obtener todas las playlists creadas por el usuario autenticado
 *     description: Retorna todas las playlists que fueron creadas por el usuario que hace la solicitud.
 *     tags: [Playlists]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Listado de playlists obtenidas correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   name:
 *                     type: string
 *                   description:
 *                     type: string
 *                   isSecret:
 *                     type: boolean
 *                   creatorId:
 *                     type: integer
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *                   updatedAt:
 *                     type: string
 *                     format: date-time
 *                   playlistSongs:
 *                     type: array
 *                     description: Canciones asociadas a la playlist
 *                     items:
 *                       type: object
 *                   sharedWith:
 *                     type: array
 *                     description: Usuarios con los que se compartió la playlist
 *                     items:
 *                       type: object
 *       404:
 *         description: No tienes playlist creadas
 *       500:
 *         description: Error al obtener tus playlists
 */

/**
 * @swagger
 * /playlists/{id}:
 *   patch:
 *     summary: Actualizar una playlist por su ID
 *     description: Permite al creador de la playlist modificar el nombre y la descripción de la misma.
 *     tags: [Playlists]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la playlist a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Nuevo nombre de la playlist
 *                 example: Mi nueva playlist
 *               description:
 *                 type: string
 *                 description: Nueva descripción de la playlist
 *                 example: Playlist actualizada con mis canciones favoritas
 *     responses:
 *       200:
 *         description: Playlist actualizada correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 name:
 *                   type: string
 *                 description:
 *                   type: string
 *                 isSecret:
 *                   type: boolean
 *                 creatorId:
 *                   type: integer
 *                 createdAt:
 *                   type: string
 *                   format: date-time
 *                 updatedAt:
 *                   type: string
 *                   format: date-time
 *       400:
 *         description: ID inválido
 *       403:
 *         description: No tienes acceso a esta playlist
 *       404:
 *         description: Playlist no encontrada
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /playlists/shared-with-me:
 *   get:
 *     summary: Obtener playlists que han sido compartidas contigo
 *     description: Devuelve una lista de playlists a las que tienes acceso porque fueron compartidas contigo.
 *     tags: [Playlists]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de playlists compartidas contigo
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 5
 *                   name:
 *                     type: string
 *                     example: Mi Playlist Secreta
 *                   description:
 *                     type: string
 *                     example: Playlist para fiestas
 *                   isSecret:
 *                     type: boolean
 *                     example: true
 *                   creator:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       email:
 *                         type: string
 *                         example: creador@example.com
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /playlists/{id}:
 *   delete:
 *     summary: Eliminar una playlist por su ID
 *     description: Permite al creador de la playlist eliminarla permanentemente.
 *     tags: [Playlists]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la playlist a eliminar
 *     responses:
 *       200:
 *         description: Playlist eliminada correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: La playlist 5, Mi Playlist Favorita ha sido eliminada
 *       400:
 *         description: ID inválido
 *       403:
 *         description: No tienes acceso a esta playlist
 *       404:
 *         description: Playlist no encontrada
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /playlists/{id}/songs:
 *   post:
 *     summary: Agregar una canción a una playlist
 *     description: Permite al creador o a un usuario con acceso compartido agregar una canción a la playlist. Si la canción no existe, se crea y se asocia a la playlist.
 *     tags: [Playlists]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la playlist
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - artist
 *               - url
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Shape of You"
 *               artist:
 *                 type: string
 *                 example: "Ed Sheeran"
 *               url:
 *                 type: string
 *                 example: "https://example.com/shape-of-you.mp3"
 *     responses:
 *       201:
 *         description: Canción agregada a la playlist exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Canción agregada a la playlist
 *                 song:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                     name:
 *                       type: string
 *                     artist:
 *                       type: string
 *                     url:
 *                       type: string
 *       400:
 *         description: ID inválido, campos incompletos o canción ya existente en la playlist
 *       403:
 *         description: No tienes acceso a esta playlist
 *       404:
 *         description: Playlist no encontrada
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /playlists/{id}/songs:
 *   get:
 *     summary: Obtener las canciones de una playlist específica
 *     description: Devuelve todas las canciones de una playlist si el usuario es el creador o tiene acceso compartido.
 *     tags: [Playlists]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la playlist
 *     responses:
 *       200:
 *         description: Listado de canciones obtenidas correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   name:
 *                     type: string
 *                   artist:
 *                     type: string
 *                   url:
 *                     type: string
 *       400:
 *         description: ID inválido
 *       403:
 *         description: No tienes acceso a esta playlist
 *       404:
 *         description: Playlist no encontrada
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /playlists/{id}/share:
 *   post:
 *     summary: Compartir una playlist con otro usuario
 *     description: Permite al creador de la playlist compartirla con otro usuario.
 *     tags: [Playlists]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la playlist a compartir
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *             properties:
 *               userId:
 *                 type: integer
 *                 example: 2
 *                 description: ID del usuario con quien se desea compartir la playlist
 *     responses:
 *       201:
 *         description: Playlist compartida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Playlist compartida exitosamente
 *                 sharedWith:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                     playlistId:
 *                       type: integer
 *                     userId:
 *                       type: integer
 *       400:
 *         description: Datos inválidos (ID o userId faltantes o mal formateados)
 *       403:
 *         description: No tienes permisos para compartir esta playlist
 *       404:
 *         description: Playlist o usuario no encontrados
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /playlists/{id}/shared-users:
 *   get:
 *     summary: Obtener usuarios con quienes se compartió una playlist
 *     description: Solo el creador de la playlist puede ver la lista de usuarios con quienes la ha compartido.
 *     tags: [Playlists]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la playlist
 *     responses:
 *       200:
 *         description: Lista de usuarios compartidos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 3
 *                   email:
 *                     type: string
 *                     example: usuario@example.com
 *       400:
 *         description: ID inválido
 *       403:
 *         description: No tienes permiso para ver los usuarios compartidos
 *       404:
 *         description: Playlist no encontrada o sin usuarios compartidos
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /playlists/{id}/cover:
 *   patch:
 *     summary: Actualizar la imagen de portada de una playlist
 *     description: Permite al creador de la playlist subir o cambiar la imagen de portada.
 *     tags: [Playlists]
 *     security:
 *       - bearerAuth: []
 *     consumes:
 *       - multipart/form-data
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la playlist a actualizar
 *       - in: formData
 *         name: cover
 *         type: file
 *         required: true
 *         description: Archivo de imagen para la portada
 *     responses:
 *       200:
 *         description: Portada de playlist actualizada correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 name:
 *                   type: string
 *                   example: Mi Playlist
 *                 description:
 *                   type: string
 *                   example: Descripción opcional
 *                 isSecret:
 *                   type: boolean
 *                   example: true
 *                 coverUrl:
 *                   type: string
 *                   example: portada12345.png
 *       400:
 *         description: ID inválido o no se envió imagen
 *       403:
 *         description: No tienes permiso para editar esta playlist
 *       404:
 *         description: Playlist no encontrada
 *       500:
 *         description: Error interno del servidor
 */

const express = require('express');
const router = express.Router();
const {
  createPlaylist,
  getMyPlaylists,
  getPlaylistById,
  updatePlaylist,
  deletePlaylist,
  addSongToPlaylist,
  getPlaylistSongs,
  sharePlaylist,
  getSharedUser,
  getSharedWithMe,
  updatePlaylistCover,
} = require('../controllers/playlistController');

const authToken = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');

router.post('/', authToken, createPlaylist);
router.get('/shared-with-me', authToken, getSharedWithMe);
router.get('/', authToken, getMyPlaylists);
router.get('/:id', authToken, getPlaylistById);
router.patch('/:id', authToken, updatePlaylist);
router.delete('/:id', authToken, deletePlaylist);
router.post('/:id/songs', authToken, addSongToPlaylist);
router.get('/:id/songs', authToken, getPlaylistSongs);
router.post('/:id/share', authToken, sharePlaylist);
router.get('/:id/shared-users', authToken, getSharedUser);
router.patch(
  '/:id/cover',
  authToken,
  upload.single('image'),
  updatePlaylistCover
);

module.exports = router;
