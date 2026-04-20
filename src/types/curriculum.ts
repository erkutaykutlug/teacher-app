export type Route = 'normal' | 'accelerated' | 'both';

export interface Example {
  expression: string;
  result: number;
  visualHint?: string;
  unit?: string;
}

export interface Question {
  id: string;
  prompt: string;
  answer: number;
  choices: number[];
  explanation: string;
  unit?: string;
}

export interface Lesson {
  id: string;
  title: string;
  conceptText: string;
  examples: Example[];
  questions: Question[];
  route: Route;
}

export interface Topic {
  id: string;
  name: string;
  lessons: Lesson[];
}
