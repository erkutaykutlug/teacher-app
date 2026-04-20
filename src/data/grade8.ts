import type { Topic } from '../types/curriculum';
import type { TopicEntry } from './topicRegistry';

const pythagorean: Topic = {
  id: 'g8-pythagorean',
  name: 'Pythagorean Theorem',
  lessons: [
    {
      id: 'g8-pyth-intro',
      title: 'The Pythagorean Theorem',
      route: 'normal' as const,
      conceptText:
        'In a right triangle, the square of the hypotenuse equals the sum of squares of the other two sides: a² + b² = c². The hypotenuse is always opposite the right angle — and it is the longest side.',
      examples: [
        { expression: '3² + 4² = c²', result: 5, visualHint: '9 + 16 = 25 → c = 5' },
        { expression: '5² + 12² = c²', result: 13, visualHint: '25 + 144 = 169 → c = 13' },
        { expression: '6² + 8² = c²', result: 10, visualHint: '36 + 64 = 100 → c = 10' },
      ],
      questions: [
        {
          id: 'g8-pyth-q1',
          prompt: 'A right triangle has legs 3 and 4. What is the hypotenuse?',
          answer: 5,
          choices: [4, 5, 6, 7],
          explanation: '3² + 4² = 9 + 16 = 25. √25 = 5.',
        },
        {
          id: 'g8-pyth-q2',
          prompt: 'A right triangle has legs 5 and 12. What is the hypotenuse?',
          answer: 13,
          choices: [11, 12, 13, 17],
          explanation: '5² + 12² = 25 + 144 = 169. √169 = 13.',
        },
        {
          id: 'g8-pyth-q3',
          prompt: 'The hypotenuse is 10 and one leg is 6. What is the other leg?',
          answer: 8,
          choices: [4, 6, 8, 9],
          explanation: 'a² = 10² - 6² = 100 - 36 = 64. √64 = 8.',
        },
        {
          id: 'g8-pyth-q4',
          prompt: 'A ladder 13 m long leans against a wall. The foot is 5 m from the wall. How high does it reach?',
          answer: 12,
          choices: [8, 10, 12, 13],
          explanation: 'h² = 13² - 5² = 169 - 25 = 144. √144 = 12 m.',
        },
      ],
    },
    {
      id: 'g8-pyth-apply',
      title: 'Applying the Pythagorean Theorem',
      route: 'both' as const,
      conceptText:
        'You can use the Pythagorean theorem to find distances, diagonals of rectangles, and heights of triangles. Always identify which side is the hypotenuse (longest side, opposite the right angle).',
      examples: [
        { expression: 'Rectangle 8 × 6: diagonal = ?', result: 10, visualHint: '8² + 6² = 64 + 36 = 100 → 10' },
        { expression: 'Square 7×7: diagonal ≈ 9.9', result: 10, visualHint: '√(49+49) = √98 ≈ 9.9' },
        { expression: 'Point (0,0) to (3,4): distance = 5', result: 5, visualHint: '√(9+16) = √25 = 5' },
      ],
      questions: [
        {
          id: 'g8-pyth-q5',
          prompt: 'A rectangle is 8 cm by 6 cm. What is the length of its diagonal?',
          answer: 10,
          choices: [8, 9, 10, 14],
          explanation: '8² + 6² = 64 + 36 = 100. √100 = 10 cm.',
        },
        {
          id: 'g8-pyth-q6',
          prompt: 'What is the distance from point (0,0) to point (0,5) to point (12,0)? (hypotenuse)',
          answer: 13,
          choices: [11, 12, 13, 17],
          explanation: '5² + 12² = 25 + 144 = 169. √169 = 13.',
        },
        {
          id: 'g8-pyth-q7',
          prompt: 'An isosceles right triangle has legs of length 5. What is the hypotenuse squared?',
          answer: 50,
          choices: [25, 40, 50, 100],
          explanation: '5² + 5² = 25 + 25 = 50. So c² = 50.',
        },
      ],
    },
  ],
};

const linearFunctions: Topic = {
  id: 'g8-linear-functions',
  name: 'Linear Functions',
  lessons: [
    {
      id: 'g8-lf-slope',
      title: 'Slope and y-Intercept',
      route: 'normal' as const,
      conceptText:
        'A linear function has the form y = mx + b, where m is the slope (steepness) and b is the y-intercept (where the line crosses the y-axis). Slope = rise/run = Δy/Δx.',
      examples: [
        { expression: 'y = 2x + 3: slope = 2, y-int = 3', result: 3, visualHint: 'For each 1 step right, go 2 up' },
        { expression: 'y = -x + 5: slope = -1, y-int = 5', result: 5, visualHint: 'Line goes downward' },
        { expression: 'slope from (0,1) to (3,7): m = 2', result: 2, visualHint: '(7-1)/(3-0) = 6/3 = 2' },
      ],
      questions: [
        {
          id: 'g8-lf-q1',
          prompt: 'In y = 3x + 7, what is the slope?',
          answer: 3,
          choices: [1, 3, 7, 10],
          explanation: 'The slope is the coefficient of x. In y = 3x + 7, slope = 3.',
        },
        {
          id: 'g8-lf-q2',
          prompt: 'In y = 3x + 7, what is the y-intercept?',
          answer: 7,
          choices: [0, 3, 7, 10],
          explanation: 'The y-intercept is b = 7 (the constant term).',
        },
        {
          id: 'g8-lf-q3',
          prompt: 'What is the slope between (2, 4) and (6, 12)?',
          answer: 2,
          choices: [1, 2, 4, 8],
          explanation: 'Slope = (12 - 4) / (6 - 2) = 8 / 4 = 2.',
        },
        {
          id: 'g8-lf-q4',
          prompt: 'If y = 4x - 1, what is y when x = 3?',
          answer: 11,
          choices: [7, 9, 11, 13],
          explanation: 'y = 4(3) - 1 = 12 - 1 = 11.',
        },
      ],
    },
    {
      id: 'g8-lf-graph',
      title: 'Graphing Linear Equations',
      route: 'both' as const,
      conceptText:
        'To graph y = mx + b: start at the y-intercept (0, b) and use the slope to find more points. A positive slope rises left-to-right; a negative slope falls. Two points determine a unique line.',
      examples: [
        { expression: 'y = x + 2: points (0,2), (1,3), (2,4)', result: 4, visualHint: 'Start at y=2, go up 1 for each x+1' },
        { expression: 'y = -2x + 6: points (0,6), (1,4), (3,0)', result: 0, visualHint: 'Starts high, falls steeply' },
        { expression: 'y = 0.5x: passes through origin', result: 0, visualHint: 'b=0 means line through (0,0)' },
      ],
      questions: [
        {
          id: 'g8-lf-q5',
          prompt: 'For y = 2x + 1, what is y when x = 4?',
          answer: 9,
          choices: [6, 7, 8, 9],
          explanation: 'y = 2(4) + 1 = 8 + 1 = 9.',
        },
        {
          id: 'g8-lf-q6',
          prompt: 'Where does the line y = 3x - 9 cross the x-axis? (y = 0)',
          answer: 3,
          choices: [1, 2, 3, 9],
          explanation: '0 = 3x - 9 → 3x = 9 → x = 3. The x-intercept is 3.',
        },
        {
          id: 'g8-lf-q7',
          prompt: 'Two lines: y = 2x + 1 and y = 2x - 3. How many times do they intersect?',
          answer: 0,
          choices: [0, 1, 2, 3],
          explanation: 'Same slope (2) but different intercepts → parallel lines → never intersect. Answer: 0.',
        },
      ],
    },
  ],
};

export const grade8Topics: TopicEntry[] = [
  {
    id: 'g8-pythagorean',
    name: 'Pythagorean Theorem',
    description: 'Apply a² + b² = c² to right triangles and real-world problems.',
    order: 1,
    grade: 8,
    topic: pythagorean,
  },
  {
    id: 'g8-linear-functions',
    name: 'Linear Functions',
    description: 'Understand slope, y-intercept, and graphing y = mx + b.',
    order: 2,
    grade: 8,
    topic: linearFunctions,
  },
];
