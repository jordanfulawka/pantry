import 'dotenv/config';

import express, { Request, Response } from 'express';
import cors from 'cors';
import authRouter from './routes/auth';
import householdRouter from './routes/households';

const app = express();
app.use(express.json());
app.use(cors());

app.get('/', (req: Request, res: Response) => {
  res.send('hello world!');
});

app.use('/auth', authRouter);
app.use('/household', householdRouter);

export { app };
