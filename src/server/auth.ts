import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { db } from './db.js';

const JWT_SECRET = process.env.JWT_SECRET || 'plant_disease_prediction_super_secret_jwt_key_2026';

export interface AuthenticatedRequest extends Request {
  userId?: string;
  user?: any;
}

export function generateToken(userId: string): string {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
}

export function authenticateToken(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Authentication required. Please log in.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
    const user = db.findUserById(decoded.userId);
    if (!user) {
      return res.status(401).json({ error: 'User session invalid. Please log in again.' });
    }
    req.userId = decoded.userId;
    req.user = user;
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Session expired or invalid. Please log in again.' });
  }
}
