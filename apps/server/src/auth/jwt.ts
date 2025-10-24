import jwt from 'jsonwebtoken';
import { env } from '../config/env';

export type JwtPayload = {
  userId: string;
  role: 'USER' | 'ADMIN';
};

export function signJwt(payload: JwtPayload, expiresIn: string = '7d'): string {
  return jwt.sign(payload, env.jwtSecret, { expiresIn });
}

export function verifyJwt<T extends object = JwtPayload>(token: string): T | null {
  try {
    return jwt.verify(token, env.jwtSecret) as T;
  } catch {
    return null;
  }
}
