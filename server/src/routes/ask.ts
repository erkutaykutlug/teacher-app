import { Router } from 'express';
import type { Request, Response } from 'express';
import { runSupervisor } from '../agents/supervisor.js';
import type { AgentRequest } from '../agents/types.js';

const router = Router();

router.post('/', async (req: Request, res: Response): Promise<void> => {
  const { message, grade, lessonContext } = req.body as Partial<AgentRequest>;

  if (!message || typeof message !== 'string' || message.trim() === '') {
    res.status(400).json({ error: 'message is required' });
    return;
  }

  if (grade === undefined || grade === null || typeof grade !== 'number' || !Number.isInteger(grade)) {
    res.status(400).json({ error: 'grade must be an integer' });
    return;
  }

  if (grade < 1 || grade > 8) {
    res.status(400).json({ error: 'grade must be between 1 and 8' });
    return;
  }

  try {
    const agentReq: AgentRequest = {
      message: message.trim(),
      grade,
      lessonContext: typeof lessonContext === 'string' ? lessonContext : undefined,
    };
    const result = await runSupervisor(agentReq);
    res.json(result);
  } catch (err) {
    console.error('Agent error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
