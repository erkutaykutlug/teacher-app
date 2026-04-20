import type { Topic } from '../types/curriculum';
import addition from './addition';
import placeValue from './placeValue';
import subtraction from './subtraction';
import volumeIntro from './volumeIntro';

export interface TopicEntry {
  id: string;
  name: string;
  description: string;
  order: number;
  grade: number;
  topic?: Topic;
}

const topicRegistry: TopicEntry[] = [
  {
    id: 'place-value',
    name: 'Place Value',
    description: 'Understand tens, ones, and hundreds.',
    order: 1,
    grade: 2,
    topic: placeValue,
  },
  {
    id: 'addition',
    name: 'Addition',
    description: 'Add numbers from small to two-digit.',
    order: 2,
    grade: 2,
    topic: addition,
  },
  {
    id: 'addition-to-100',
    name: 'Addition to 100',
    description: 'Add two-digit numbers with and without carrying.',
    order: 3,
    grade: 2,
  },
  {
    id: 'subtraction',
    name: 'Subtraction',
    description: 'Subtract numbers from small to two-digit.',
    order: 4,
    grade: 2,
    topic: subtraction,
  },
  {
    id: 'subtraction-to-100',
    name: 'Subtraction to 100',
    description: 'Subtract two-digit numbers with and without regrouping.',
    order: 5,
    grade: 2,
  },
  {
    id: 'measurement-length',
    name: 'Measuring Length',
    description: 'Measure objects using centimetres and inches.',
    order: 6,
    grade: 2,
  },
  {
    id: 'measurement-time',
    name: 'Telling Time',
    description: 'Read clocks to the nearest 5 minutes.',
    order: 7,
    grade: 2,
  },
  {
    id: 'measurement-money',
    name: 'Money',
    description: 'Count coins and make change.',
    order: 8,
    grade: 2,
  },
  {
    id: 'geometry-shapes',
    name: 'Shapes',
    description: 'Explore 2D and 3D shapes and their properties.',
    order: 9,
    grade: 2,
  },
  {
    id: 'fractions-intro',
    name: 'Fractions',
    description: 'Understand halves, thirds, and fourths.',
    order: 10,
    grade: 2,
  },
  {
    id: 'data-graphs',
    name: 'Graphs & Data',
    description: 'Read and make tally charts and bar graphs.',
    order: 11,
    grade: 2,
  },
  {
    id: 'multiplication-intro',
    name: 'Multiplication',
    description: 'Explore equal groups and arrays.',
    order: 12,
    grade: 2,
  },
  {
    id: 'multiplication-facts',
    name: 'Multiplication Facts',
    description: 'Fluency with 2s, 5s, 10s, and 3s. ⚡ Accelerated',
    order: 13,
    grade: 2,
  },
  {
    id: 'division-intro',
    name: 'Division',
    description: 'Sharing equally and repeated subtraction. ⚡ Accelerated',
    order: 14,
    grade: 2,
  },
  {
    id: 'volume-intro',
    name: 'Measuring Volume',
    description: 'Count unit cubes and use V = l × w × h. ⚡ Preview (Gr. 3–4)',
    order: 15,
    grade: 2,
    topic: volumeIntro,
  },
];

export default topicRegistry;
