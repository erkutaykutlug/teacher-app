import type { Topic } from '../types/curriculum';
import type { TopicEntry } from './topicRegistry';

const countingToTwenty: Topic = {
  id: 'g1-counting-to-20',
  name: 'Counting to 20',
  lessons: [
    {
      id: 'g1-count-1-10',
      title: 'Numbers 1 to 10',
      route: 'normal' as const,
      conceptText:
        'Let us count from 1 to 10! Each number is one more than the one before it. Use your fingers to help you count.',
      examples: [
        { expression: '1, 2, 3', result: 3, visualHint: '🍎 🍎 🍎' },
        { expression: '4, 5, 6', result: 6, visualHint: '🐣 🐣 🐣 🐣 🐣 🐣' },
        { expression: '7, 8, 9, 10', result: 10, visualHint: '⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐' },
      ],
      questions: [
        {
          id: 'g1-count-q1',
          prompt: 'What number comes after 5?',
          answer: 6,
          choices: [4, 5, 6, 7],
          explanation: 'After 5 comes 6. Count: 1, 2, 3, 4, 5, 6!',
        },
        {
          id: 'g1-count-q2',
          prompt: 'What number comes after 8?',
          answer: 9,
          choices: [7, 8, 9, 10],
          explanation: 'After 8 comes 9. Count on: 8, 9!',
        },
        {
          id: 'g1-count-q3',
          prompt: 'How many stars? ⭐⭐⭐⭐⭐',
          answer: 5,
          choices: [3, 4, 5, 6],
          explanation: 'Count each star: 1, 2, 3, 4, 5. There are 5 stars!',
        },
        {
          id: 'g1-count-q4',
          prompt: 'What number comes before 4?',
          answer: 3,
          choices: [2, 3, 4, 5],
          explanation: 'Before 4 comes 3. The order is 1, 2, 3, 4.',
        },
      ],
    },
    {
      id: 'g1-count-11-20',
      title: 'Numbers 11 to 20',
      route: 'normal' as const,
      conceptText:
        'After 10 comes the "teen" numbers! 11 is ten and one more, 12 is ten and two more, all the way to 20 which is two tens.',
      examples: [
        { expression: '11 = 10 + 1', result: 11, visualHint: '🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 + 🟨' },
        { expression: '15 = 10 + 5', result: 15, visualHint: '🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 + 🟨🟨🟨🟨🟨' },
        { expression: '20 = 10 + 10', result: 20, visualHint: '🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 + 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦' },
      ],
      questions: [
        {
          id: 'g1-count-q5',
          prompt: 'What number comes after 15?',
          answer: 16,
          choices: [14, 15, 16, 17],
          explanation: 'After 15 comes 16. Count: 13, 14, 15, 16!',
        },
        {
          id: 'g1-count-q6',
          prompt: 'What number comes after 19?',
          answer: 20,
          choices: [18, 19, 20, 21],
          explanation: 'After 19 comes 20. 20 is two tens!',
        },
        {
          id: 'g1-count-q7',
          prompt: '13 = 10 + ?',
          answer: 3,
          choices: [1, 2, 3, 4],
          explanation: '13 is ten and 3 more. So 13 = 10 + 3.',
        },
        {
          id: 'g1-count-q8',
          prompt: 'Which number is bigger: 14 or 17?',
          answer: 17,
          choices: [14, 15, 16, 17],
          explanation: '17 is bigger. On the number line, 17 comes after 14.',
        },
      ],
    },
  ],
};

const numberSense: Topic = {
  id: 'g1-number-sense',
  name: 'Number Sense',
  lessons: [
    {
      id: 'g1-ns-compare',
      title: 'Comparing Numbers',
      route: 'normal' as const,
      conceptText:
        'We can compare numbers to find out which is bigger or smaller. A bigger number means more of something!',
      examples: [
        { expression: '3 < 7', result: 7, visualHint: '🐸🐸🐸 vs 🐸🐸🐸🐸🐸🐸🐸' },
        { expression: '9 > 4', result: 9, visualHint: '9 dots vs 4 dots' },
        { expression: '5 = 5', result: 5, visualHint: '🌟🌟🌟🌟🌟 = 🌟🌟🌟🌟🌟' },
      ],
      questions: [
        {
          id: 'g1-ns-q1',
          prompt: 'Which number is bigger: 6 or 9?',
          answer: 9,
          choices: [4, 6, 7, 9],
          explanation: '9 is bigger than 6. Count to 9 — it comes after 6!',
        },
        {
          id: 'g1-ns-q2',
          prompt: 'Which number is smaller: 8 or 3?',
          answer: 3,
          choices: [1, 2, 3, 5],
          explanation: '3 is smaller than 8. 3 comes before 8 when we count.',
        },
        {
          id: 'g1-ns-q3',
          prompt: 'How many more does 10 have than 7?',
          answer: 3,
          choices: [1, 2, 3, 4],
          explanation: '10 − 7 = 3. Count up from 7: 8, 9, 10 — that is 3 more.',
        },
        {
          id: 'g1-ns-q4',
          prompt: 'What is 1 more than 12?',
          answer: 13,
          choices: [11, 12, 13, 14],
          explanation: '1 more than 12 is 13. Count one forward: 12, 13!',
        },
      ],
    },
    {
      id: 'g1-ns-order',
      title: 'Ordering Numbers',
      route: 'both' as const,
      conceptText:
        'We can put numbers in order from smallest to biggest. A number line helps — numbers get bigger as you go right!',
      examples: [
        { expression: '2, 5, 8', result: 8, visualHint: 'Smallest → Biggest on number line' },
        { expression: '1, 4, 10, 15', result: 15, visualHint: '1 → 4 → 10 → 15' },
      ],
      questions: [
        {
          id: 'g1-ns-q5',
          prompt: 'Which is the biggest: 5, 2, 8, 1?',
          answer: 8,
          choices: [2, 5, 7, 8],
          explanation: '8 is the biggest. Put them in order: 1, 2, 5, 8.',
        },
        {
          id: 'g1-ns-q6',
          prompt: 'Which is the smallest: 9, 3, 7, 6?',
          answer: 3,
          choices: [3, 6, 7, 9],
          explanation: '3 is the smallest. It comes first in order: 3, 6, 7, 9.',
        },
        {
          id: 'g1-ns-q7',
          prompt: 'What comes between 14 and 16?',
          answer: 15,
          choices: [13, 14, 15, 17],
          explanation: '15 comes between 14 and 16. Count: 14, 15, 16!',
        },
      ],
    },
  ],
};

export const grade1Topics: TopicEntry[] = [
  {
    id: 'g1-counting-to-20',
    name: 'Counting to 20',
    description: 'Count numbers from 1 to 20 using fingers and pictures.',
    order: 1,
    grade: 1,
    topic: countingToTwenty,
  },
  {
    id: 'g1-number-sense',
    name: 'Number Sense',
    description: 'Compare and order numbers up to 20.',
    order: 2,
    grade: 1,
    topic: numberSense,
  },
];
