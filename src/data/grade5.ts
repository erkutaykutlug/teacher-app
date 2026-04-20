import type { Topic } from '../types/curriculum';
import type { TopicEntry } from './topicRegistry';

const fractionOperations: Topic = {
  id: 'g5-fraction-operations',
  name: 'Fraction Operations',
  lessons: [
    {
      id: 'g5-frac-add-subtract',
      title: 'Adding and Subtracting Fractions',
      route: 'normal' as const,
      conceptText:
        'To add or subtract fractions with the same denominator, just add or subtract the numerators. 2/5 + 1/5 = 3/5. Think of it as 2 slices + 1 slice of the same-size pizza.',
      examples: [
        { expression: '1/4 + 2/4', result: 3, visualHint: '1 + 2 = 3, keep denominator 4 → 3/4' },
        { expression: '5/6 - 2/6', result: 3, visualHint: '5 - 2 = 3, keep denominator 6 → 3/6 = 1/2' },
        { expression: '3/8 + 4/8', result: 7, visualHint: '3 + 4 = 7 → 7/8' },
      ],
      questions: [
        {
          id: 'g5-frac-q1',
          prompt: 'What is 1/5 + 3/5?',
          answer: 4,
          choices: [2, 3, 4, 5],
          explanation: 'Add numerators: 1 + 3 = 4. Keep denominator 5. Answer: 4/5.',
        },
        {
          id: 'g5-frac-q2',
          prompt: 'What is 7/8 - 3/8?',
          answer: 4,
          choices: [2, 3, 4, 5],
          explanation: 'Subtract numerators: 7 - 3 = 4. Keep denominator 8. Answer: 4/8 = 1/2.',
        },
        {
          id: 'g5-frac-q3',
          prompt: 'What is 2/6 + 3/6?',
          answer: 5,
          choices: [3, 4, 5, 6],
          explanation: '2 + 3 = 5. Keep denominator 6. Answer: 5/6.',
        },
        {
          id: 'g5-frac-q4',
          prompt: 'What is 4/7 + 2/7?',
          answer: 6,
          choices: [4, 5, 6, 7],
          explanation: '4 + 2 = 6. Keep denominator 7. Answer: 6/7.',
        },
      ],
    },
    {
      id: 'g5-frac-multiply',
      title: 'Multiplying Fractions',
      route: 'both' as const,
      conceptText:
        'To multiply fractions, multiply the numerators together and the denominators together. 2/3 × 3/4: multiply tops (2×3=6) and bottoms (3×4=12) → 6/12 = 1/2.',
      examples: [
        { expression: '1/2 × 1/2', result: 1, visualHint: '1×1=1, 2×2=4 → 1/4' },
        { expression: '2/3 × 3/5', result: 6, visualHint: '2×3=6, 3×5=15 → 6/15 = 2/5' },
        { expression: '3/4 × 2/3', result: 6, visualHint: '3×2=6, 4×3=12 → 6/12 = 1/2' },
      ],
      questions: [
        {
          id: 'g5-frac-q5',
          prompt: 'What is 1/3 × 1/4? (answer as numerator only, denominator = 12)',
          answer: 1,
          choices: [1, 2, 3, 4],
          explanation: '1×1 = 1 and 3×4 = 12. So 1/3 × 1/4 = 1/12.',
        },
        {
          id: 'g5-frac-q6',
          prompt: 'What is 2/5 × 5/6? (answer as numerator only, denominator = 30)',
          answer: 10,
          choices: [8, 9, 10, 12],
          explanation: '2×5 = 10 and 5×6 = 30. So 2/5 × 5/6 = 10/30 = 1/3.',
        },
        {
          id: 'g5-frac-q7',
          prompt: 'What is 3/4 × 4? (whole number)',
          answer: 3,
          choices: [1, 2, 3, 4],
          explanation: '3/4 × 4 = 12/4 = 3.',
        },
      ],
    },
  ],
};

const areaVolume: Topic = {
  id: 'g5-area-volume',
  name: 'Area & Volume',
  lessons: [
    {
      id: 'g5-av-area',
      title: 'Area of Rectangles',
      route: 'normal' as const,
      conceptText:
        'Area is the amount of space inside a flat shape. For a rectangle, Area = length × width. A 4 cm × 3 cm rectangle has area = 4 × 3 = 12 square centimetres.',
      examples: [
        { expression: 'A = 5 × 3', result: 15, visualHint: '5 cm wide, 3 cm tall → 15 cm²' },
        { expression: 'A = 8 × 2', result: 16, visualHint: '8 × 2 = 16 square units' },
        { expression: 'A = 6 × 6', result: 36, visualHint: 'Square: 6 × 6 = 36 cm²' },
      ],
      questions: [
        {
          id: 'g5-av-q1',
          prompt: 'A rectangle is 7 cm long and 4 cm wide. What is its area?',
          answer: 28,
          choices: [22, 24, 28, 32],
          explanation: 'Area = 7 × 4 = 28 cm².',
        },
        {
          id: 'g5-av-q2',
          prompt: 'A square has sides of 5 cm. What is its area?',
          answer: 25,
          choices: [10, 20, 25, 30],
          explanation: 'Area = 5 × 5 = 25 cm².',
        },
        {
          id: 'g5-av-q3',
          prompt: 'A rectangle has area 48 cm². One side is 6 cm. What is the other side?',
          answer: 8,
          choices: [6, 7, 8, 9],
          explanation: '48 ÷ 6 = 8. The other side is 8 cm.',
        },
        {
          id: 'g5-av-q4',
          prompt: 'A rectangle is 9 cm long and 3 cm wide. What is its area?',
          answer: 27,
          choices: [18, 24, 27, 36],
          explanation: 'Area = 9 × 3 = 27 cm².',
        },
      ],
    },
    {
      id: 'g5-av-volume',
      title: 'Volume of Rectangular Prisms',
      route: 'both' as const,
      conceptText:
        'Volume measures how much space a 3D shape takes up. For a rectangular prism, V = length × width × height. A box 3 × 2 × 4 has volume = 24 cubic units.',
      examples: [
        { expression: 'V = 2 × 3 × 4', result: 24, visualHint: '24 unit cubes fit inside' },
        { expression: 'V = 5 × 5 × 2', result: 50, visualHint: '5 × 5 base, 2 layers = 50 cubes' },
        { expression: 'V = 3 × 3 × 3', result: 27, visualHint: 'A cube: 27 unit cubes' },
      ],
      questions: [
        {
          id: 'g5-av-q5',
          prompt: 'What is the volume of a box that is 4 × 3 × 2?',
          answer: 24,
          choices: [18, 20, 24, 28],
          explanation: 'V = 4 × 3 × 2 = 24 cubic units.',
        },
        {
          id: 'g5-av-q6',
          prompt: 'What is the volume of a cube with sides of 4 cm?',
          answer: 64,
          choices: [16, 32, 48, 64],
          explanation: 'V = 4 × 4 × 4 = 64 cm³.',
        },
        {
          id: 'g5-av-q7',
          prompt: 'A box has volume 60 cm³. Its base is 5 × 4 cm. What is the height?',
          answer: 3,
          choices: [2, 3, 4, 5],
          explanation: '60 ÷ (5 × 4) = 60 ÷ 20 = 3. The height is 3 cm.',
        },
      ],
    },
  ],
};

export const grade5Topics: TopicEntry[] = [
  {
    id: 'g5-fraction-operations',
    name: 'Fraction Operations',
    description: 'Add, subtract, and multiply fractions step by step.',
    order: 1,
    grade: 5,
    topic: fractionOperations,
  },
  {
    id: 'g5-area-volume',
    name: 'Area & Volume',
    description: 'Calculate area of rectangles and volume of prisms.',
    order: 2,
    grade: 5,
    topic: areaVolume,
  },
];
