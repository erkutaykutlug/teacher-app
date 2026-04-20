import type { Topic } from '../types/curriculum';
import type { TopicEntry } from './topicRegistry';

const longMultiplication: Topic = {
  id: 'g4-long-multiplication',
  name: 'Long Multiplication',
  lessons: [
    {
      id: 'g4-mult-2digit',
      title: 'Multiplying 2-Digit Numbers',
      route: 'normal' as const,
      conceptText:
        'To multiply a 2-digit number by a 1-digit number, break it into tens and ones. For 23 × 4: multiply 3 × 4 = 12, then 20 × 4 = 80. Add them: 80 + 12 = 92.',
      examples: [
        { expression: '12 × 3', result: 36, visualHint: '(10×3) + (2×3) = 30 + 6 = 36' },
        { expression: '21 × 4', result: 84, visualHint: '(20×4) + (1×4) = 80 + 4 = 84' },
        { expression: '34 × 2', result: 68, visualHint: '(30×2) + (4×2) = 60 + 8 = 68' },
      ],
      questions: [
        {
          id: 'g4-mult-q1',
          prompt: 'What is 13 × 3?',
          answer: 39,
          choices: [33, 36, 39, 42],
          explanation: '13 × 3: (10×3) + (3×3) = 30 + 9 = 39.',
        },
        {
          id: 'g4-mult-q2',
          prompt: 'What is 22 × 4?',
          answer: 88,
          choices: [80, 84, 88, 92],
          explanation: '22 × 4: (20×4) + (2×4) = 80 + 8 = 88.',
        },
        {
          id: 'g4-mult-q3',
          prompt: 'What is 31 × 3?',
          answer: 93,
          choices: [87, 90, 93, 96],
          explanation: '31 × 3: (30×3) + (1×3) = 90 + 3 = 93.',
        },
        {
          id: 'g4-mult-q4',
          prompt: 'What is 24 × 2?',
          answer: 48,
          choices: [44, 46, 48, 50],
          explanation: '24 × 2: (20×2) + (4×2) = 40 + 8 = 48.',
        },
      ],
    },
    {
      id: 'g4-mult-tables',
      title: 'Multiplication Tables (6–9)',
      route: 'both' as const,
      conceptText:
        'Knowing multiplication tables speeds up all your math. Practice the 6, 7, 8, and 9 times tables — look for patterns like 9 × n has digits that add to 9!',
      examples: [
        { expression: '7 × 6', result: 42, visualHint: 'Think: 7 × 6 = 42' },
        { expression: '9 × 8', result: 72, visualHint: '7 + 2 = 9 ✓ (9 times table trick)' },
        { expression: '8 × 6', result: 48, visualHint: '8 × 6 = 48' },
      ],
      questions: [
        {
          id: 'g4-mult-q5',
          prompt: 'What is 6 × 7?',
          answer: 42,
          choices: [36, 40, 42, 48],
          explanation: '6 × 7 = 42. This is a key fact to memorise.',
        },
        {
          id: 'g4-mult-q6',
          prompt: 'What is 9 × 6?',
          answer: 54,
          choices: [48, 52, 54, 56],
          explanation: '9 × 6 = 54. Check: 5 + 4 = 9 ✓',
        },
        {
          id: 'g4-mult-q7',
          prompt: 'What is 8 × 7?',
          answer: 56,
          choices: [48, 54, 56, 63],
          explanation: '8 × 7 = 56. Remember: 5, 6, 7, 8 → 56 = 7 × 8.',
        },
      ],
    },
  ],
};

const decimals: Topic = {
  id: 'g4-decimals',
  name: 'Decimals',
  lessons: [
    {
      id: 'g4-dec-tenths',
      title: 'Tenths',
      route: 'normal' as const,
      conceptText:
        'Decimals let us show parts of a whole more precisely. The first decimal place is tenths — 0.1 means one part out of ten. Like money: $1.50 means 1 dollar and 5 tenths.',
      examples: [
        { expression: '0.5 = 5/10', result: 0, visualHint: 'Half of 1 unit' },
        { expression: '1.3 = 1 + 3/10', result: 0, visualHint: '1 whole and 3 tenths' },
        { expression: '0.1 + 0.1', result: 0, visualHint: 'Two tenths = 0.2' },
      ],
      questions: [
        {
          id: 'g4-dec-q1',
          prompt: 'What decimal equals 7 tenths?',
          answer: 7,
          choices: [7, 17, 70, 700],
          explanation: '7 tenths = 0.7. The 7 goes in the tenths place.',
        },
        {
          id: 'g4-dec-q2',
          prompt: 'Which is bigger: 0.4 or 0.8?',
          answer: 8,
          choices: [4, 6, 7, 8],
          explanation: '0.8 is bigger. 8 tenths is more than 4 tenths.',
        },
        {
          id: 'g4-dec-q3',
          prompt: 'What is 0.3 + 0.5?',
          answer: 8,
          choices: [5, 6, 7, 8],
          explanation: '0.3 + 0.5 = 0.8. Add the tenths: 3 + 5 = 8 tenths.',
        },
        {
          id: 'g4-dec-q4',
          prompt: 'How many tenths are in 1.0?',
          answer: 10,
          choices: [1, 5, 10, 100],
          explanation: '1 whole = 10 tenths. So 1.0 = 10 tenths.',
        },
      ],
    },
    {
      id: 'g4-dec-hundredths',
      title: 'Hundredths',
      route: 'both' as const,
      conceptText:
        'The second decimal place is hundredths — 0.01 means one part out of 100. Money uses hundredths: $2.75 is 2 dollars, 7 tenths, and 5 hundredths.',
      examples: [
        { expression: '0.25 = 25/100', result: 0, visualHint: 'Quarter of a dollar' },
        { expression: '0.50 = 1/2', result: 0, visualHint: '50 cents = half a dollar' },
        { expression: '1.99', result: 0, visualHint: '1 dollar + 99 hundredths' },
      ],
      questions: [
        {
          id: 'g4-dec-q5',
          prompt: 'What is 0.1 + 0.01?',
          answer: 11,
          choices: [1, 2, 11, 20],
          explanation: '0.1 + 0.01 = 0.11. That is 11 hundredths.',
        },
        {
          id: 'g4-dec-q6',
          prompt: 'Which is bigger: 0.25 or 0.52?',
          answer: 52,
          choices: [25, 35, 45, 52],
          explanation: '0.52 is bigger. 52 hundredths > 25 hundredths.',
        },
        {
          id: 'g4-dec-q7',
          prompt: 'How many hundredths equal 0.3?',
          answer: 30,
          choices: [3, 13, 30, 300],
          explanation: '0.3 = 0.30 = 30 hundredths.',
        },
      ],
    },
  ],
};

export const grade4Topics: TopicEntry[] = [
  {
    id: 'g4-long-multiplication',
    name: 'Long Multiplication',
    description: 'Multiply 2-digit numbers and master tables 6–9.',
    order: 1,
    grade: 4,
    topic: longMultiplication,
  },
  {
    id: 'g4-decimals',
    name: 'Decimals',
    description: 'Understand tenths and hundredths using number lines and money.',
    order: 2,
    grade: 4,
    topic: decimals,
  },
];
