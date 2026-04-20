import Anthropic from '@anthropic-ai/sdk';
import type { AgentRequest, AgentResponse } from './types.js';
import { runTeacherAgent } from './teacherAgent.js';

const client = new Anthropic();

const SUPERVISOR_SYSTEM_PROMPT = `You are a routing supervisor for a children's math tutoring app (Grades 1–8).
Your only job is to evaluate a student's message and respond with JSON.

Rules:
- Approve only if the question is math-related AND child-appropriate.
- Reject anything off-topic, harmful, or inappropriate.
- Do NOT answer the math question yourself.

Respond with ONLY valid JSON in one of these formats:
{"approved": true, "sanitizedGrade": <number 1–8>}
{"approved": false, "reason": "<brief explanation>"}`;

interface SupervisorApproved {
  approved: true;
  sanitizedGrade: number;
}

interface SupervisorRejected {
  approved: false;
  reason: string;
}

type SupervisorResult = SupervisorApproved | SupervisorRejected;

export async function runSupervisor(req: AgentRequest): Promise<AgentResponse> {
  const supervisorInput = JSON.stringify({
    message: req.message,
    grade: req.grade,
  });

  const response = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 100,
    system: SUPERVISOR_SYSTEM_PROMPT,
    messages: [{ role: 'user', content: supervisorInput }],
  });

  const block = response.content[0];
  if (block.type !== 'text') {
    return { reply: 'I could not process that request.' };
  }

  let result: SupervisorResult;
  try {
    result = JSON.parse(block.text) as SupervisorResult;
  } catch {
    return { reply: 'I could not process that request.' };
  }

  if (!result.approved) {
    return {
      reply: `Sorry, I can only help with math questions! ${result.reason ?? ''}`.trim(),
    };
  }

  const sanitizedGrade = Math.min(8, Math.max(1, result.sanitizedGrade));
  return runTeacherAgent({ ...req, grade: sanitizedGrade });
}
