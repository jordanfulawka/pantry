import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

export function httpAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers?.authorization;

  const token = authHeader?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'missing jwt token' });
  }

  const secret = process.env.JWT_SECRET;
  if (!secret || typeof process.env.JWT_SECRET !== 'string') {
    return res.status(500).json({ error: 'missing jwt secret' });
  }

  jwt.verify(token, secret, (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: 'invalid or expired' });
    }
    (req as any).user = decoded;
    next();
  });
}

export default httpAuth;
