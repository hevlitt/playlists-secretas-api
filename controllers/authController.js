const prisma = require('../prisma/client');
const generateToken = require('../utils/generateToken');
const hashPassword = require('../utils/hashPassword');
const bcrypt = require('bcryptjs');

const register = async (req, res) => {
  const { email, password } = req.body;

  // 1. Validación básica
  if (!email || !password) {
    return res.status(400).json({ error: 'Email y Contraseña son requeridos' });
  }

  try {
    // 2. Verificar si ya existe un usuario con ese email
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ error: 'Este Email ya está registrado' });
    }

    // 3. Hashear la contraseña

    const hashedPassword = await hashPassword(password);

    // 4. Crear usuario
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });

    // 5. Devolver respuesta sin enviar la contraseña
    res.status(201).json({
      id: user.id,
      email: user.email,
      message: 'Usuario registrado exitosamente',
    });
  } catch (error) {
    console.error('Error en registro: ', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      return res
        .status(400)
        .json({ message: 'Credenciales invalidas (email)' });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res
        .status(400)
        .json({ message: 'Credenciales invalidas (contraseña)' });
    }

    const token = generateToken(user.id, user.email);
    res.status(200).json({ message: 'login exitoso', token });
  } catch (error) {
    console.error('Error de login', error);
    res.status(500).json({ message: 'Error de servidor' });
  }
};

module.exports = { register, login };
