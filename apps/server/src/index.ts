import express from 'express';
import http from 'http';
import cors from 'cors';
import helmet from 'helmet';
import { Server as IOServer } from 'socket.io';
import { env } from './config/env';
import { PrismaClient } from '@prisma/client';
import authRouter from './routes/auth';
import accountsRouter from './routes/accounts';
import messagesRouter from './routes/messages';

const app = express();
const server = http.createServer(app);
const io = new IOServer(server, {
  cors: {
    origin: env.corsOrigin,
  },
});

const prisma = new PrismaClient();

app.use(cors({ origin: env.corsOrigin }));
app.use(helmet());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'ermess-server' });
});

app.use('/api/auth', authRouter(prisma));
app.use('/api/accounts', accountsRouter(prisma));
app.use('/api/messages', messagesRouter(prisma, io));

io.on('connection', (socket) => {
  const userId = (socket.handshake.auth?.userId as string) || (socket.handshake.query.userId as string);
  if (userId) {
    socket.join(`user:${userId}`);
  }
  socket.on('disconnect', () => {});
});

server.listen(env.port, () => {
  console.log(`ERMESS server running on http://localhost:${env.port}`);
});
