const Joi = require('joi');
const bcrypt = require('bcryptjs');
const { prisma } = require('../utils/prisma');
const { generateUserSecret, signAccessToken } = require('../utils/jwt');

const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  username: Joi.string().min(3).max(32).required(),
  password: Joi.string().min(8).max(128).required(),
  firstName: Joi.string().min(1).max(64).required(),
  lastName: Joi.string().min(1).max(64).required(),
  avatar: Joi.string().uri().optional(),
});

const loginSchema = Joi.object({
  identifier: Joi.string().required(), // email or username
  password: Joi.string().required(),
});

async function register(req, res, next) {
  try {
    const data = await registerSchema.validateAsync(req.body, { abortEarly: false, stripUnknown: true });

    const exists = await prisma.user.findFirst({
      where: { OR: [{ email: data.email }, { username: data.username }] },
      select: { id: true },
    });
    if (exists) return res.status(409).json({ message: 'Email or username already exists' });

    const saltRounds = Number(process.env.BCRYPT_ROUNDS || 12);
    const passwordHash = await bcrypt.hash(data.password, saltRounds);
    const userSecret = generateUserSecret();

    const user = await prisma.user.create({
      data: {
        email: data.email,
        username: data.username,
        password: passwordHash,
        firstName: data.firstName,
        lastName: data.lastName,
        avatar: data.avatar || null,
        jwtSecret: userSecret,
      },
      select: { id: true, email: true, username: true, firstName: true, lastName: true, avatar: true },
    });

    return res.status(201).json({ user });
  } catch (err) {
    if (err?.isJoi) return res.status(400).json({ errors: err.details.map(d => d.message) });
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const data = await loginSchema.validateAsync(req.body, { abortEarly: false, stripUnknown: true });

    const user = await prisma.user.findFirst({
      where: {
        OR: [{ email: data.identifier }, { username: data.identifier }],
      },
    });
    if (!user || !user.isActive) return res.status(401).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(data.password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const token = signAccessToken(user.id, user.jwtSecret);

    return res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName,
        avatar: user.avatar,
      },
    });
  } catch (err) {
    if (err?.isJoi) return res.status(400).json({ errors: err.details.map(d => d.message) });
    next(err);
  }
}

async function profile(req, res, next) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: Number(req.user.id) },
      select: { id: true, email: true, username: true, firstName: true, lastName: true, avatar: true, createdAt: true, updatedAt: true },
    });
    if (!user) return res.status(404).json({ message: 'User not found' });
    return res.json({ user });
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login, profile };


