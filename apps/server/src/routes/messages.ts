import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { optionalAuth, requireAuth } from '../auth/middleware';

export default function messagesRouter(prisma: PrismaClient, io: import('socket.io').Server) {
  const router = Router();

  // List messages between two users
  router.get('/', optionalAuth, async (req, res) => {
    const { a, b, limit = '50' } = req.query as { a?: string; b?: string; limit?: string };
    if (!a || !b) return res.status(400).json({ error: 'Missing user ids a & b' });
    const take = Math.min(Number(limit) || 50, 200);
    const messages = await prisma.message.findMany({
      where: {
        OR: [
          { senderId: a, receiverId: b },
          { senderId: b, receiverId: a },
        ],
      },
      orderBy: { createdAt: 'desc' },
      take,
    });
    res.json({ messages: messages.reverse() });
  });

  // Send a message (auth required)
  router.post('/', requireAuth, async (req, res) => {
    const { receiverId, content } = req.body ?? {};
    const senderId = req.user!.userId;
    if (!receiverId || !content) return res.status(400).json({ error: 'Missing fields' });

    const message = await prisma.message.create({ data: { senderId, receiverId, content } });

    // Notify receiver via Socket.IO room
    io.to(`user:${receiverId}`).emit('message:new', message);

    res.status(201).json({ message });
  });

  return router;
}
