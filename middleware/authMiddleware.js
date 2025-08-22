const jwt = require('jsonwebtoken');
const prisma = require('../prisma/client');

async function authToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'token no proporcionado' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
    });

    if (!user) {
      return res.status(401).json({ message: 'Usuario no valido o eliminado' });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: 'token no valido o expirado' });
  }
}

module.exports = authToken;
