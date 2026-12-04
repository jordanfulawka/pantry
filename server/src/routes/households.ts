import express, { Request, Response } from 'express';
import httpAuth from '../middleware/httpAuth';
import { addUserToHousehold, createHousehold } from '../database/households';

const router = express.Router();

router.post('/', httpAuth, async (req: Request, res: Response) => {
  const { name } = req.body ?? {};
  const userId = (req as any).user.id;

  if (!name) {
    return res.status(400).json({ error: 'mising name field' });
  }

  const household = await createHousehold({ name, userId });
  return res.status(200).json({ household });
});

router.post('/join', httpAuth, async (req: Request, res: Response) => {
  const { inviteCode } = req.body ?? {};

  const userId = (req as any).user.id;

  if (!inviteCode) {
    return res.status(400).json({ error: 'missing invite code' });
  }

  await addUserToHousehold({ inviteCode, userId });

  return res.status(204).json();
});

export default router;
