const { prisma } = require('../utils/prisma');
const { decodeToken, verifyAccessToken } = require('../utils/jwt');

async function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers['authorization'] || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

    if (!token) {
      return res.status(401).json({ message: 'Authorization token missing' });
    }

    const decoded = decodeToken(token);
    const userId = decoded?.sub;

    if (!userId) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    const user = await prisma.user.findUnique({
      where: { id: Number(userId) },
      select: { id: true, email: true, username: true, jwtSecret: true, isActive: true },
    });

    if (!user || !user.isActive) {
      return res.status(401).json({ message: 'User not found or inactive' });
    }

    try {
      verifyAccessToken(token, user.jwtSecret);
    } catch (err) {
      const type = err?.name;
      if (type === 'TokenExpiredError') return res.status(401).json({ message: 'Token expired' });
      if (type === 'JsonWebTokenError') return res.status(401).json({ message: 'Invalid token' });
      return res.status(401).json({ message: 'Unauthorized' });
    }

    req.user = { id: user.id, email: user.email, username: user.username };
    next();
  } catch (error) {
    next(error);
  }
}

module.exports = { authMiddleware };


