const prisma = require('../prisma/client');

async function getProfile(req, res) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        email: true,
        playlists: true,
        sharedPlaylists: true,
      },
    });

    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error('Error en /me:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
}

module.exports = { getProfile };
