import type { Topic } from '../types/curriculum';
import type { TopicEntry } from './topicRegistry';

const linearEquations: Topic = {
  id: 'g7-linear-equations',
  name: 'Linear Equations',
  lessons: [
    {
      id: 'g7-eq-one-step',
      title: 'One-Step Equations',
      route: 'normal' as const,
      conceptText:
        'An equation shows that two expressions are equal. To solve x + 5 = 12, do the inverse operation: subtract 5 from both sides → x = 7. Always do the same thing to both sides.',
      examples: [
        { expression: 'x + 4 = 9 → x = 5', result: 5, visualHint: 'Subtract 4 from both sides' },
        { expression: 'x - 3 = 8 → x = 11', result: 11, visualHint: 'Add 3 to both sides' },
        { expression: '3x = 15 → x = 5', result: 5, visualHint: 'Divide both sides by 3' },
      ],
      questions: [
        {
          id: 'g7-eq-q1',
          prompt: 'Solve: x + 6 = 14. What is x?',
          answer: 8,
          choices: [6, 7, 8, 20],
          explanation: 'Subtract 6 from both sides: x = 14 - 6 = 8.',
        },
        {
          id: 'g7-eq-q2',
          prompt: 'Solve: x - 5 = 9. What is x?',
          answer: 14,
          choices: [4, 9, 14, 45],
          explanation: 'Add 5 to both sides: x = 9 + 5 = 14.',
        },
        {
          id: 'g7-eq-q3',
          prompt: 'Solve: 4x = 28. What is x?',
          answer: 7,
          choices: [4, 7, 24, 32],
          explanation: 'Divide both sides by 4: x = 28 ÷ 4 = 7.',
        },
        {
          id: 'g7-eq-q4',
          prompt: 'Solve: x/3 = 6. What is x?',
          answer: 18,
          choices: [2, 3, 9, 18],
          explanation: 'Multiply both sides by 3: x = 6 × 3 = 18.',
        },
      ],
    },
    {
      id: 'g7-eq-two-step',
      title: 'Two-Step Equations',
      route: 'both' as const,
      conceptText:
        'Two-step equations need two inverse operations. For 2x + 3 = 11: first subtract 3 from both sides (2x = 8), then divide by 2 (x = 4). Work in reverse order of operations.',
      examples: [
        { expression: '2x + 1 = 9 → x = 4', result: 4, visualHint: 'Step 1: 2x = 8; Step 2: x = 4' },
        { expression: '3x - 4 = 14 → x = 6', result: 6, visualHint: 'Step 1: 3x = 18; Step 2: x = 6' },
        { expression: 'x/2 + 5 = 9 → x = 8', result: 8, visualHint: 'Step 1: x/2 = 4; Step 2: x = 8' },
      ],
      questions: [
        {
          id: 'g7-eq-q5',
          prompt: 'Solve: 3x + 2 = 17. What is x?',
          answer: 5,
          choices: [3, 5, 6, 15],
          explanation: 'Step 1: 3x = 15. Step 2: x = 5.',
        },
        {
          id: 'g7-eq-q6',
          prompt: 'Solve: 4x - 6 = 18. What is x?',
          answer: 6,
          choices: [3, 6, 12, 24],
          explanation: 'Step 1: 4x = 24. Step 2: x = 6.',
        },
        {
          id: 'g7-eq-q7',
          prompt: 'Solve: x/5 + 3 = 7. What is x?',
          answer: 20,
          choices: [4, 10, 20, 35],
          explanation: 'Step 1: x/5 = 4. Step 2: x = 20.',
        },
      ],
    },
  ],
};

const percent: Topic = {
  id: 'g7-percent',
  name: 'Percent',
  lessons: [
    {
      id: 'g7-pct-basics',
      title: 'Understanding Percent',
      route: 'normal' as const,
      conceptText:
        'Percent means "per hundred." 25% = 25/100 = 0.25. To find a percent of a number, multiply by the decimal equivalent. 30% of 80 = 0.30 × 80 = 24.',
      examples: [
        { expression: '50% of 60', result: 30, visualHint: '0.50 × 60 = 30' },
        { expression: '25% of 40', result: 10, visualHint: '0.25 × 40 = 10' },
        { expression: '10% of 90', result: 9, visualHint: '0.10 × 90 = 9' },
      ],
      questions: [
        {
          id: 'g7-pct-q1',
          prompt: 'What is 20% of 50?',
          answer: 10,
          choices: [5, 10, 20, 25],
          explanation: '20% of 50 = 0.20 × 50 = 10.',
        },
        {
          id: 'g7-pct-q2',
          prompt: 'What is 15% of 80?',
          answer: 12,
          choices: [8, 10, 12, 15],
          explanation: '15% of 80 = 0.15 × 80 = 12.',
        },
        {
          id: 'g7-pct-q3',
          prompt: 'A shirt costs $40 and is 25% off. How much is the discount?',
          answer: 10,
          choices: [8, 10, 15, 20],
          explanation: '25% of $40 = 0.25 × 40 = $10 discount.',
        },
        {
          id: 'g7-pct-q4',
          prompt: 'What is 40% of 200?',
          answer: 80,
          choices: [40, 60, 80, 100],
          explanation: '40% of 200 = 0.40 × 200 = 80.',
        },
      ],
    },
    {
      id: 'g7-pct-change',
      title: 'Percent Increase and Decrease',
      route: 'both' as const,
      conceptText:
        'Percent change = (change ÷ original) × 100. If a price rises from $50 to $60, the increase is $10. Percent increase = (10 ÷ 50) × 100 = 20%.',
      examples: [
        { expression: '40 to 50: 25% increase', result: 25, visualHint: '(10/40)×100 = 25%' },
        { expression: '80 to 60: 25% decrease', result: 25, visualHint: '(20/80)×100 = 25%' },
        { expression: '100 to 130: 30% increase', result: 30, visualHint: '(30/100)×100 = 30%' },
      ],
      questions: [
        {
          id: 'g7-pct-q5',
          prompt: 'A price increases from $20 to $25. What is the percent increase?',
          answer: 25,
          choices: [10, 20, 25, 50],
          explanation: 'Change = $5. Percent = (5/20) × 100 = 25%.',
        },
        {
          id: 'g7-pct-q6',
          prompt: 'A population drops from 200 to 150. What is the percent decrease?',
          answer: 25,
          choices: [20, 25, 30, 50],
          explanation: 'Change = 50. Percent = (50/200) × 100 = 25%.',
        },
        {
          id: 'g7-pct-q7',
          prompt: 'Sales rise from 400 to 500 units. What is the percent increase?',
          answer: 25,
          choices: [10, 20, 25, 100],
          explanation: 'Change = 100. Percent = (100/400) × 100 = 25%.',
        },
      ],
    },
  ],
};

export const grade7Topics: TopicEntry[] = [
  {
    id: 'g7-linear-equations',
    name: 'Linear Equations',
    description: 'Solve one-step and two-step equations using inverse operations.',
    order: 1,
    grade: 7,
    topic: linearEquations,
  },
  {
    id: 'g7-percent',
    name: 'Percent',
    description: 'Calculate percentages, discounts, and percent change.',
    order: 2,
    grade: 7,
    topic: percent,
  },
];
