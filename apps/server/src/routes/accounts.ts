import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

export default function accountsRouter(prisma: PrismaClient) {
  const router = Router();

  router.get('/', async (_req, res) => {
    const accounts = await prisma.officialAccount.findMany({ include: { subscribers: true } });
    res.json({ accounts });
  });

  router.post('/', async (req, res) => {
    const { name, type, verified, description, ownerId } = req.body ?? {};
    if (!name || !type || !ownerId) {
      return res.status(400).json({ error: 'Missing fields' });
    }
    const account = await prisma.officialAccount.create({
      data: { name, type, verified: Boolean(verified), description, ownerId },
    });
    res.status(201).json({ account });
  });

  router.post('/:id/subscribe', async (req, res) => {
    const { userId } = req.body ?? {};
    const { id } = req.params;
    if (!userId) return res.status(400).json({ error: 'Missing userId' });

    const sub = await prisma.subscription.create({ data: { userId, officialAccountId: id } });
    res.status(201).json({ subscription: sub });
  });

  return router;
}
