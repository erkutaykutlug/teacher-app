import type { Topic } from '../types/curriculum';
import type { TopicEntry } from './topicRegistry';

const ratiosProportions: Topic = {
  id: 'g6-ratios',
  name: 'Ratios & Proportions',
  lessons: [
    {
      id: 'g6-ratio-intro',
      title: 'Introduction to Ratios',
      route: 'normal' as const,
      conceptText:
        'A ratio compares two quantities. If there are 3 red balls and 5 blue balls, the ratio of red to blue is 3:5. Ratios can be written as 3:5, 3/5, or "3 to 5".',
      examples: [
        { expression: '4 boys : 6 girls = 2:3', result: 3, visualHint: 'Simplify by dividing both by 2' },
        { expression: '10 apples : 4 oranges = 5:2', result: 2, visualHint: 'Divide both by 2' },
        { expression: 'Ratio 1:3 → 2 parts:? = 6', result: 6, visualHint: '1:3 → 2:6' },
      ],
      questions: [
        {
          id: 'g6-ratio-q1',
          prompt: 'A recipe uses 2 cups of flour and 3 cups of sugar. What is the ratio of flour to sugar?',
          answer: 2,
          choices: [1, 2, 3, 5],
          explanation: 'The ratio of flour to sugar is 2:3. The flour part is 2.',
        },
        {
          id: 'g6-ratio-q2',
          prompt: 'Simplify the ratio 6:9. What is the first number?',
          answer: 2,
          choices: [1, 2, 3, 6],
          explanation: 'Divide both by 3: 6÷3 = 2, 9÷3 = 3. Simplified ratio: 2:3.',
        },
        {
          id: 'g6-ratio-q3',
          prompt: 'If the ratio of cats to dogs is 1:4 and there are 3 cats, how many dogs are there?',
          answer: 12,
          choices: [4, 7, 12, 16],
          explanation: '1:4 → multiply by 3 → 3:12. So there are 12 dogs.',
        },
        {
          id: 'g6-ratio-q4',
          prompt: 'Simplify 8:12. What is the second number after simplifying?',
          answer: 3,
          choices: [2, 3, 4, 6],
          explanation: 'Divide both by 4: 8÷4 = 2, 12÷4 = 3. Simplified: 2:3.',
        },
      ],
    },
    {
      id: 'g6-ratio-proportion',
      title: 'Proportions',
      route: 'both' as const,
      conceptText:
        'A proportion says that two ratios are equal. 1/2 = 3/6 is a proportion. You can solve for a missing value by cross-multiplying: if 2/3 = x/9, then 2×9 = 3x → x = 6.',
      examples: [
        { expression: '2/5 = 6/?', result: 15, visualHint: '2×? = 5×6 → ? = 15' },
        { expression: '3/4 = ?/12', result: 9, visualHint: '3×12 = 4×? → ? = 9' },
        { expression: '1/3 = 4/?', result: 12, visualHint: '1×? = 3×4 → ? = 12' },
      ],
      questions: [
        {
          id: 'g6-ratio-q5',
          prompt: 'If 2/3 = x/9, what is x?',
          answer: 6,
          choices: [3, 5, 6, 9],
          explanation: '2×9 = 3×x → 18 = 3x → x = 6.',
        },
        {
          id: 'g6-ratio-q6',
          prompt: 'If 3/5 = 12/x, what is x?',
          answer: 20,
          choices: [15, 18, 20, 25],
          explanation: '3×x = 5×12 → 3x = 60 → x = 20.',
        },
        {
          id: 'g6-ratio-q7',
          prompt: 'A car travels 150 km in 3 hours. How far in 5 hours at the same speed?',
          answer: 250,
          choices: [200, 225, 250, 300],
          explanation: '150/3 = 50 km/h. In 5 hours: 50 × 5 = 250 km.',
        },
      ],
    },
  ],
};

const integers: Topic = {
  id: 'g6-integers',
  name: 'Integers',
  lessons: [
    {
      id: 'g6-int-intro',
      title: 'Positive and Negative Numbers',
      route: 'normal' as const,
      conceptText:
        'Integers include positive numbers, negative numbers, and zero. Negative numbers are below zero — like temperature below freezing. On a number line, negative numbers are to the left of zero.',
      examples: [
        { expression: '-3 + 5', result: 2, visualHint: 'Start at -3, move 5 right → land on 2' },
        { expression: '4 + (-6)', result: -2, visualHint: 'Start at 4, move 6 left → land on -2' },
        { expression: '-2 - 3', result: -5, visualHint: 'Start at -2, move 3 left → -5' },
      ],
      questions: [
        {
          id: 'g6-int-q1',
          prompt: 'What is -3 + 7?',
          answer: 4,
          choices: [-4, 0, 4, 10],
          explanation: 'Start at -3, move 7 to the right: -3 → 0 → 4. Answer: 4.',
        },
        {
          id: 'g6-int-q2',
          prompt: 'What is 5 + (-8)?',
          answer: -3,
          choices: [-13, -3, 3, 13],
          explanation: '5 + (-8) = 5 - 8 = -3.',
        },
        {
          id: 'g6-int-q3',
          prompt: 'Which is bigger: -4 or -1?',
          answer: -1,
          choices: [-4, -2, -1, 0],
          explanation: '-1 is bigger. On a number line, -1 is to the right of -4.',
        },
        {
          id: 'g6-int-q4',
          prompt: 'What is -6 + 6?',
          answer: 0,
          choices: [-12, -6, 0, 6],
          explanation: '-6 + 6 = 0. Opposites cancel out.',
        },
      ],
    },
    {
      id: 'g6-int-multiply',
      title: 'Multiplying Integers',
      route: 'both' as const,
      conceptText:
        'Rules for multiplying integers: positive × positive = positive, negative × negative = positive, positive × negative = negative. Remember: same signs → positive result.',
      examples: [
        { expression: '(-3) × 4', result: -12, visualHint: 'Different signs → negative: -12' },
        { expression: '(-5) × (-2)', result: 10, visualHint: 'Same signs → positive: 10' },
        { expression: '6 × (-3)', result: -18, visualHint: 'Different signs → negative: -18' },
      ],
      questions: [
        {
          id: 'g6-int-q5',
          prompt: 'What is (-4) × 3?',
          answer: -12,
          choices: [-12, -7, 7, 12],
          explanation: 'Negative × positive = negative. 4 × 3 = 12, so (-4) × 3 = -12.',
        },
        {
          id: 'g6-int-q6',
          prompt: 'What is (-5) × (-3)?',
          answer: 15,
          choices: [-15, -8, 8, 15],
          explanation: 'Negative × negative = positive. 5 × 3 = 15.',
        },
        {
          id: 'g6-int-q7',
          prompt: 'What is (-2) × (-2) × (-2)?',
          answer: -8,
          choices: [-8, -6, 6, 8],
          explanation: '(-2)×(-2) = 4, then 4×(-2) = -8.',
        },
      ],
    },
  ],
};

export const grade6Topics: TopicEntry[] = [
  {
    id: 'g6-ratios',
    name: 'Ratios & Proportions',
    description: 'Compare quantities and solve proportional relationships.',
    order: 1,
    grade: 6,
    topic: ratiosProportions,
  },
  {
    id: 'g6-integers',
    name: 'Integers',
    description: 'Work with positive and negative numbers on the number line.',
    order: 2,
    grade: 6,
    topic: integers,
  },
];
