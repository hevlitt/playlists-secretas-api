const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const searchSongs = async (req, res) => {
  const query = req.query.query;

  if (!query || query.trim() === '') {
    return res
      .satus(400)
      .json({ message: 'El parametro de busqueda es requerido' });
  }

  try {
    const songs = await prisma.song.findMany({
      where: {
        OR: [
          {
            name: {
              contains: query,
              mode: 'insensitive',
            },
          },
          {
            artist: {
              contains: query,
              mode: 'insensitive',
            },
          },
        ],
      },
    });

    if (songs.length === 0) {
      return res.status(404).json({ message: 'No se encontraron canciones' });
    }

    res.status(200).json(songs);
  } catch (error) {
    console.error('Error en busqueda de canciones', error);
    res.status(500).json({ message: 'Error interno de servidor' });
  }
};

module.exports = {
  searchSongs,
};
