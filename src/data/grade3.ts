import type { Topic } from '../types/curriculum';
import type { TopicEntry } from './topicRegistry';

const multiplicationIntro: Topic = {
  id: 'g3-multiplication',
  name: 'Multiplication Intro',
  lessons: [
    {
      id: 'g3-mult-equal-groups',
      title: 'Equal Groups',
      route: 'normal' as const,
      conceptText:
        'Multiplication is a fast way to add equal groups. 3 groups of 4 means 4 + 4 + 4 = 12. We write it as 3 × 4 = 12.',
      examples: [
        { expression: '2 × 3', result: 6, visualHint: '🍎🍎🍎 and 🍎🍎🍎 = 6 apples' },
        { expression: '4 × 2', result: 8, visualHint: '4 pairs: 🐟🐟 🐟🐟 🐟🐟 🐟🐟' },
        { expression: '5 × 3', result: 15, visualHint: '5 groups of 3 stars' },
      ],
      questions: [
        {
          id: 'g3-mult-q1',
          prompt: 'What is 3 × 4?',
          answer: 12,
          choices: [8, 10, 12, 14],
          explanation: '3 groups of 4: 4 + 4 + 4 = 12.',
        },
        {
          id: 'g3-mult-q2',
          prompt: 'What is 5 × 2?',
          answer: 10,
          choices: [7, 8, 10, 12],
          explanation: '5 groups of 2: 2 + 2 + 2 + 2 + 2 = 10.',
        },
        {
          id: 'g3-mult-q3',
          prompt: 'What is 6 × 3?',
          answer: 18,
          choices: [15, 16, 18, 21],
          explanation: '6 × 3 = 18. Think of 6 groups of 3 objects.',
        },
        {
          id: 'g3-mult-q4',
          prompt: 'What is 4 × 4?',
          answer: 16,
          choices: [12, 14, 16, 20],
          explanation: '4 × 4 = 16. That is 4 rows of 4 in a square array.',
        },
      ],
    },
    {
      id: 'g3-mult-facts',
      title: 'Multiplication Facts (2s and 5s)',
      route: 'both' as const,
      conceptText:
        'Knowing your multiplication facts by heart helps you solve problems fast. Start with the 2s and 5s — they have patterns!',
      examples: [
        { expression: '2 × 7', result: 14, visualHint: '7 pairs = 14' },
        { expression: '5 × 6', result: 30, visualHint: 'Count by 5s: 5, 10, 15, 20, 25, 30' },
        { expression: '2 × 9', result: 18, visualHint: 'Doubles: 9 + 9 = 18' },
      ],
      questions: [
        {
          id: 'g3-mult-q5',
          prompt: 'What is 2 × 8?',
          answer: 16,
          choices: [14, 15, 16, 18],
          explanation: '2 × 8 = 16. Double 8: 8 + 8 = 16.',
        },
        {
          id: 'g3-mult-q6',
          prompt: 'What is 5 × 7?',
          answer: 35,
          choices: [30, 35, 40, 45],
          explanation: 'Count by 5s seven times: 5, 10, 15, 20, 25, 30, 35.',
        },
        {
          id: 'g3-mult-q7',
          prompt: 'What is 5 × 9?',
          answer: 45,
          choices: [40, 42, 45, 50],
          explanation: '5 × 9 = 45. Count by 5s nine times.',
        },
      ],
    },
  ],
};

const fractionsIntro: Topic = {
  id: 'g3-fractions',
  name: 'Fractions Intro',
  lessons: [
    {
      id: 'g3-frac-halves-quarters',
      title: 'Halves and Quarters',
      route: 'normal' as const,
      conceptText:
        'A fraction shows part of a whole. When you split something into 2 equal parts, each part is one half (1/2). Split into 4 equal parts — each is one quarter (1/4).',
      examples: [
        { expression: '1/2 of 8', result: 4, visualHint: '8 ÷ 2 = 4' },
        { expression: '1/4 of 12', result: 3, visualHint: '12 ÷ 4 = 3' },
        { expression: '1/2 of 10', result: 5, visualHint: '10 ÷ 2 = 5' },
      ],
      questions: [
        {
          id: 'g3-frac-q1',
          prompt: 'What is 1/2 of 6?',
          answer: 3,
          choices: [2, 3, 4, 6],
          explanation: '1/2 of 6 = 6 ÷ 2 = 3.',
        },
        {
          id: 'g3-frac-q2',
          prompt: 'What is 1/4 of 8?',
          answer: 2,
          choices: [1, 2, 3, 4],
          explanation: '1/4 of 8 = 8 ÷ 4 = 2.',
        },
        {
          id: 'g3-frac-q3',
          prompt: 'A pizza is cut into 4 equal slices. You eat 1 slice. What fraction did you eat?',
          answer: 1,
          choices: [1, 2, 3, 4],
          explanation: 'You ate 1 out of 4 slices, which is 1/4.',
        },
        {
          id: 'g3-frac-q4',
          prompt: 'What is 1/2 of 14?',
          answer: 7,
          choices: [5, 6, 7, 8],
          explanation: '1/2 of 14 = 14 ÷ 2 = 7.',
        },
      ],
    },
    {
      id: 'g3-frac-thirds',
      title: 'Thirds and More',
      route: 'both' as const,
      conceptText:
        'When you split something into 3 equal parts, each is one third (1/3). The bottom number (denominator) tells how many equal parts total.',
      examples: [
        { expression: '1/3 of 9', result: 3, visualHint: '9 ÷ 3 = 3' },
        { expression: '2/3 of 9', result: 6, visualHint: '3 × 2 = 6' },
        { expression: '3/4 of 8', result: 6, visualHint: '2 × 3 = 6' },
      ],
      questions: [
        {
          id: 'g3-frac-q5',
          prompt: 'What is 1/3 of 12?',
          answer: 4,
          choices: [3, 4, 5, 6],
          explanation: '1/3 of 12 = 12 ÷ 3 = 4.',
        },
        {
          id: 'g3-frac-q6',
          prompt: 'What is 2/4 the same as?',
          answer: 1,
          choices: [1, 2, 3, 4],
          explanation: '2/4 = 1/2. Both mean half of something.',
        },
        {
          id: 'g3-frac-q7',
          prompt: 'What is 1/3 of 15?',
          answer: 5,
          choices: [3, 5, 6, 8],
          explanation: '1/3 of 15 = 15 ÷ 3 = 5.',
        },
      ],
    },
  ],
};

export const grade3Topics: TopicEntry[] = [
  {
    id: 'g3-multiplication',
    name: 'Multiplication Intro',
    description: 'Learn equal groups, arrays, and basic multiplication facts.',
    order: 1,
    grade: 3,
    topic: multiplicationIntro,
  },
  {
    id: 'g3-fractions',
    name: 'Fractions Intro',
    description: 'Explore halves, quarters, and thirds.',
    order: 2,
    grade: 3,
    topic: fractionsIntro,
  },
];
