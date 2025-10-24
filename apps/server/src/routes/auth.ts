import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { signJwt } from '../auth/jwt';

export default function authRouter(prisma: PrismaClient) {
  const router = Router();

  router.post('/register', async (req, res) => {
    const { email, password, displayName } = req.body ?? {};
    if (!email || !password || !displayName) {
      return res.status(400).json({ error: 'Missing fields' });
    }
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(409).json({ error: 'Email already registered' });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { email, passwordHash, displayName },
    });
    const token = signJwt({ userId: user.id, role: user.role });
    return res.status(201).json({ token, user: { id: user.id, email: user.email, displayName: user.displayName } });
  });

  router.post('/login', async (req, res) => {
    const { email, password } = req.body ?? {};
    if (!email || !password) {
      return res.status(400).json({ error: 'Missing fields' });
    }
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = signJwt({ userId: user.id, role: user.role });
    return res.json({ token, user: { id: user.id, email: user.email, displayName: user.displayName } });
  });

  return router;
}
