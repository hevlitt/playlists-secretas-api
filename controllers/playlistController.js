const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const createPlaylist = async (req, res) => {
  const { name, description, isSecret } = req.body;
  if (!name) {
    return res.status(400).json({ message: 'el nombre es obligatorio' });
  }

  try {
    //validar si se quiere crear una playlist secreta

    if (isSecret) {
      const secretCount = await prisma.playlist.count({
        where: {
          creatorId: req.user.id,
          isSecret: true,
        },
      });

      if (secretCount >= 2) {
        return res
          .status(403)
          .json({ message: 'Limite de 10 playlist secretas alcanzado' });
      }
    }

    //crear playlist de manera normal
    const newPlaylist = await prisma.playlist.create({
      data: {
        name,
        description,
        isSecret: isSecret || false,
        creatorId: req.user.id,
      },
    });
    res.status(201).json(newPlaylist);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al crear la playlist' });
  }
};

const getSharedWithMe = async (req, res) => {
  try {
    const sharedPlaylists = await prisma.sharedPlaylist.findMany({
      where: {
        userId: req.user.id,
      },
      include: {
        playlist: {
          include: {
            creator: {
              select: { id: true, email: true },
            },
          },
        },
      },
    });

    const playlist = sharedPlaylists.map((entry) => ({
      id: entry.playlist.id,
      name: entry.playlist.name,
      description: entry.playlist.description,
      isSecret: entry.playlist.isSecret,
      creator: entry.playlist.creator,
    }));

    res.status(200).json(playlist);
  } catch (error) {
    console.error('Error al obtener las playlists', error);
    res.status(500).json({ message: 'Error  al obtener las playlists' });
  }
};

const getMyPlaylists = async (req, res) => {
  try {
    const playlists = await prisma.playlist.findMany({
      where: {
        creatorId: req.user.id,
      },
      include: {
        playlistSongs: true,
        sharedWith: true,
      },
    });

    if (playlists.length === 0) {
      return res.status(404).json({ message: 'No tienes playlist creadas' });
    }

    res.json(playlists);
  } catch (error) {
    console.error('Error en get /playlists', error);
    res.status(500).json({ message: 'Error al obtener tus playlists' });
  }
};

const getPlaylistById = async (req, res) => {
  const playlistId = parseInt(req.params.id);
  if (isNaN(playlistId)) {
    return res.status(400).json({ message: 'ID inválido' });
  }

  try {
    const playlist = await prisma.playlist.findUnique({
      where: { id: playlistId },
      include: {
        playlistSongs: {
          include: {
            song: true,
          },
        },
        sharedWith: {
          include: {
            user: { select: { id: true, email: true } },
          },
        },
      },
    });

    if (!playlist) {
      return res
        .status(404)
        .json({ message: 'No se ha encontrado la playlist' });
    }

    const isCreator = playlist.creatorId === req.user.id;
    const isSharedWithUser = playlist.sharedWith.some(
      (share) => share.userId === req.user.id
    );

    //const hasAccess = isCreator || isSharedWithUser;

    if (!isCreator && !isSharedWithUser) {
      return res
        .status(403)
        .json({ message: 'No tienes acceso a esta playlist' });
    }

    res.status(200).json(playlist);
  } catch (error) {
    console.error('Error en get /playlists:id', error);
    res.status(500).json({ message: 'Error al obtener tu playlist' });
  }
};

const updatePlaylist = async (req, res) => {
  const playlistId = parseInt(req.params.id);
  const { name, description } = req.body;

  if (isNaN(playlistId)) {
    return res.status(400).json({ message: 'ID inválido' });
  }

  try {
    const playlist = await prisma.playlist.findUnique({
      where: { id: playlistId },
    });

    if (!playlist) {
      return res
        .status(404)
        .json({ message: 'No se ha encontrado la playlist' });
    }

    const isCreator = playlist.creatorId === req.user.id;

    if (!isCreator) {
      return res
        .status(403)
        .json({ message: 'No tienes acceso a esta playlist' });
    }

    const updatedData = await prisma.playlist.update({
      where: { id: playlistId },
      data: {
        name: name,
        description: description,
      },
    });

    res.status(200).json(updatedData);
  } catch (error) {
    console.error('Error en patch /playlists:id', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

const deletePlaylist = async (req, res) => {
  const playlistId = parseInt(req.params.id);

  if (isNaN(playlistId)) {
    return res.status(400).json({ message: 'ID inválido' });
  }

  try {
    const playlist = await prisma.playlist.findUnique({
      where: { id: playlistId },
    });

    if (!playlist) {
      return res
        .status(404)
        .json({ message: 'No se ha encontrado la playlist' });
    }

    const isCreator = playlist.creatorId === req.user.id;

    if (!isCreator) {
      return res
        .status(403)
        .json({ message: 'No tienes acceso a esta playlist' });
    }

    const deletedPlaylist = await prisma.playlist.delete({
      where: { id: playlistId },
    });

    res.status(200).json({
      message: `La playlist ${deletedPlaylist.id}, ${deletedPlaylist.name} ha sido eliminada`,
    });
  } catch (error) {
    console.error('Error en delete /playlists:id', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

const addSongToPlaylist = async (req, res) => {
  const playlistId = parseInt(req.params.id);
  const { name, artist, url } = req.body;

  if (isNaN(playlistId)) {
    return res.status(400).json({ message: 'ID inválido' });
  }

  if (!name || !artist || !url) {
    return res.status(400).json({ message: 'Todos los campos son necesarios' });
  }

  try {
    const playlist = await prisma.playlist.findUnique({
      where: { id: playlistId },
      include: {
        sharedWith: true,
      },
    });

    if (!playlist) {
      return res
        .status(404)
        .json({ message: 'No se ha encontrado la playlist' });
    }

    const isCreator = playlist.creatorId === req.user.id;
    const isSharedWithUser = playlist.sharedWith.some(
      (share) => share.userId === req.user.id
    );

    if (!isCreator && !isSharedWithUser) {
      return res
        .status(403)
        .json({ message: 'No tienes acceso a esta playlist' });
    }

    let song = await prisma.song.findFirst({
      where: {
        name,
        artist,
        url,
      },
    });

    if (!song) {
      song = await prisma.song.create({
        data: { name, artist, url },
      });
    }

    //relacionar con la playlist
    await prisma.playlistSong.create({
      data: {
        playlistId,
        songId: song.id,
      },
    });

    res.status(201).json({
      message: 'Canción agregada a la playlist',
      song,
    });
  } catch (error) {
    if (error.code === 'P2002') {
      return res.status(400).json({
        message: 'La canción ya está en esta playlist',
      });
    }
    console.error('Error al agregar la canción', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

const getPlaylistSongs = async (req, res) => {
  const playlistId = parseInt(req.params.id);

  if (isNaN(playlistId)) {
    return res.status(400).json({ message: 'ID inválido' });
  }

  try {
    const playlist = await prisma.playlist.findUnique({
      where: {
        id: playlistId,
      },
      include: {
        sharedWith: true,
      },
    });

    if (!playlist) {
      return res.status(404).json({ message: 'Playlist no encontrada' });
    }

    const isCreator = playlist.creatorId === req.user.id;
    const isSharedWithUser = playlist.sharedWith.some(
      (share) => share.userId === req.user.id
    );

    if (!isCreator && !isSharedWithUser) {
      return res
        .status(403)
        .json({ message: 'No tienes acceso a esta playlist' });
    }

    const songs = await prisma.playlistSong.findMany({
      where: {
        playlistId,
      },
      include: {
        song: true,
      },
    });

    const result = songs.map((entry) => entry.song);

    res.json(result);
  } catch (error) {
    console.error('Error al obtener canciones de la playlist: ', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

const sharePlaylist = async (req, res) => {
  const playlistId = parseInt(req.params.id);
  const { userId } = req.body;
  const currentUserId = req.user.id;

  if (isNaN(playlistId) || !userId) {
    return res.status(400).json({ message: 'Datos inválido' });
  }

  try {
    const playlist = await prisma.playlist.findUnique({
      where: { id: playlistId },
    });

    if (!playlist) {
      return res.status(404).json({ message: 'Playlist no encontrada' });
    }

    if (playlist.creatorId !== currentUserId) {
      return res
        .status(403)
        .json({ message: 'No tienes permisos para compartir esta playlist' });
    }

    const userToShare = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!userToShare) {
      return res.status.json({
        message: 'El usuario con quien compartir no existe',
      });
    }

    const alreadyShared = await prisma.sharedPlaylist.findFirst({
      where: { playlistId, userId },
    });

    if (alreadyShared) {
      return res.status.json({
        message: 'La playlist ya fue compartida con este usuario',
      });
    }

    const shared = await prisma.sharedPlaylist.create({
      data: {
        playlistId,
        userId,
      },
    });

    res.status(201).json({
      message: 'Playlist compartida exitosamente',
      sharedWith: shared,
    });
  } catch (error) {
    console.error('Error al compartir la playlist', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

const getSharedUser = async (req, res) => {
  const playlistId = parseInt(req.params.id);

  if (isNaN(playlistId)) {
    return res.status(400).json({ message: 'ID inválido' });
  }

  try {
    const playlist = await prisma.playlist.findUnique({
      where: { id: playlistId },
    });

    if (!playlist) {
      return res.status(404).json({ message: 'Playlist no encontrada' });
    }

    if (playlist.creatorId !== req.user.id) {
      return res.status(403).json({
        message: 'No tienes permiso para ver los usuarios compartidos',
      });
    }

    const sharedUsers = await prisma.sharedPlaylist.findMany({
      where: {
        playlistId,
      },
      include: {
        user: true /*{
          select: {
            email: true,
          },*/,
      },
    });

    if (!sharedUsers) {
      return res.status(404).json({ message: 'no hay usuarios compartidos' });
    }

    const users = sharedUsers.map((entry) => ({
      email: entry.user.email,
      id: entry.user.id,
    }));

    res.status(200).json(users);
  } catch (error) {
    console.error('Error al obtener los usuarios', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

const updatePlaylistCover = async (req, res) => {
  const playlistId = parseInt(req.params.id);
  const file = req.file;

  if (isNaN(playlistId)) {
    return res.status(400).json({ message: 'ID inválido' });
  }

  if (!file) {
    return res.status(400).json({ message: 'No se envió ninguna imagen' });
  }

  try {
    const playlist = await prisma.playlist.findUnique({
      where: { id: playlistId },
    });

    if (!playlist) {
      return res.status(404).json({ message: 'Playlist no encontrada' });
    }

    if (playlist.creatorId !== req.user.id) {
      return res
        .status(403)
        .json({ message: 'No tienes permiso para editar esta playlist' });
    }

    const updated = await prisma.playlist.update({
      where: {
        id: playlistId,
      },
      data: {
        coverUrl: `${file.filename}`, //solo el nombre del archivo
      },
    });

    res.status(200).json(updated);
  } catch (error) {
    console.error('Error al subir la imagen', error);
    rest.status(500).json({ message: 'Error interno del servidor' });
  }
};

module.exports = {
  createPlaylist,
  getSharedWithMe,
  getMyPlaylists,
  getPlaylistById,
  updatePlaylist,
  deletePlaylist,
  addSongToPlaylist,
  getPlaylistSongs,
  sharePlaylist,
  getSharedUser,
  updatePlaylistCover,
};
