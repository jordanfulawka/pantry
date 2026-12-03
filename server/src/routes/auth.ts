import express, { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { createUser, getUserByEmail } from '../database/users';

const router = express.Router();

router.post('/register', async (req: Request, res: Response) => {
  const { email, name, password } = req.body ?? {};

  if (!email || !name || !password) {
    return res
      .status(400)
      .json({ error: 'email, name and password are required' });
  }

  const hashed_password = await bcrypt.hash(password, 10);
  const user = await createUser({ email, name, hashed_password });

  res.status(201).json(user);
});

router.post('/login', async (req: Request, res: Response) => {
  const { email, password } = req.body ?? {};

  if (!email || !password) {
    return res.status(400).json({ error: 'email and password are required' });
  }

  const user = await getUserByEmail(email);
  if (!user) {
    return res.status(401).json({ error: 'invalid credentials' });
  }

  const match = await bcrypt.compare(password, user.hashed_password);
  if (!match) {
    return res.status(401).json({ error: 'invalid credentials' });
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return res.status(500).json({ error: 'missing JWt secret' });
  }
  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
      name: user.name,
    },
    secret,
  );
  if (token) {
    return res.status(200).json({ token });
  }
  return res.status(500).json({ error: 'unknown server error' });
});

export default router;
