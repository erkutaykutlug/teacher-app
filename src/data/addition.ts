import type { Topic } from '../types/curriculum';

const addition: Topic = {
  id: 'addition',
  name: 'Addition',
  lessons: [
    {
      id: 'addition-small',
      title: 'Adding Small Numbers',
      route: 'normal' as const,
      conceptText:
        'Addition means joining two groups together to find out how many there are in total. When you add 2 apples and 3 apples, you get 5 apples altogether!',
      examples: [
        { expression: '1 + 1', result: 2, visualHint: '🍎 + 🍎' },
        { expression: '2 + 1', result: 3, visualHint: '🍊🍊 + 🍊' },
        { expression: '2 + 2', result: 4, visualHint: '🍋🍋 + 🍋🍋' },
        { expression: '3 + 2', result: 5, visualHint: '⭐⭐⭐ + ⭐⭐' },
        { expression: '4 + 1', result: 5, visualHint: '🔵🔵🔵🔵 + 🔵' },
      ],
      questions: [
        {
          id: 'as-q1',
          prompt: 'What is 1 + 2?',
          answer: 3,
          choices: [1, 2, 3, 4],
          explanation: '1 + 2 means you start with 1 and count 2 more: 2, 3. The answer is 3.',
        },
        {
          id: 'as-q2',
          prompt: 'What is 2 + 2?',
          answer: 4,
          choices: [2, 3, 4, 5],
          explanation: '2 + 2 means two groups of 2. Count them all: 1, 2, 3, 4. The answer is 4.',
        },
        {
          id: 'as-q3',
          prompt: 'What is 3 + 1?',
          answer: 4,
          choices: [2, 3, 4, 5],
          explanation: 'Start at 3 and count 1 more: 4. The answer is 4.',
        },
        {
          id: 'as-q4',
          prompt: 'What is 4 + 1?',
          answer: 5,
          choices: [3, 4, 5, 6],
          explanation: 'Start at 4 and count 1 more: 5. The answer is 5.',
        },
        {
          id: 'as-q5',
          prompt: 'What is 3 + 2?',
          answer: 5,
          choices: [3, 4, 5, 6],
          explanation: 'Start at 3 and count 2 more: 4, 5. The answer is 5.',
        },
      ],
    },
    {
      id: 'addition-zero',
      title: 'Adding Zero',
      route: 'both' as const,
      conceptText:
        "Zero means nothing. When you add zero to any number, nothing changes — the number stays the same! Zero is the \"do nothing\" number in addition.",
      examples: [
        { expression: '5 + 0', result: 5, visualHint: '🌟🌟🌟🌟🌟 + (nothing)' },
        { expression: '0 + 3', result: 3, visualHint: '(nothing) + 🐢🐢🐢' },
        { expression: '0 + 0', result: 0, visualHint: '(nothing) + (nothing)' },
      ],
      questions: [
        {
          id: 'az-q1',
          prompt: 'What is 4 + 0?',
          answer: 4,
          choices: [0, 3, 4, 5],
          explanation: 'Adding zero changes nothing. 4 + 0 = 4.',
        },
        {
          id: 'az-q2',
          prompt: 'What is 0 + 7?',
          answer: 7,
          choices: [0, 6, 7, 8],
          explanation: 'Zero added to 7 is still 7. 0 + 7 = 7.',
        },
        {
          id: 'az-q3',
          prompt: 'What is 0 + 0?',
          answer: 0,
          choices: [0, 1, 2, 3],
          explanation: 'Nothing plus nothing is still nothing. 0 + 0 = 0.',
        },
      ],
    },
    {
      id: 'addition-to-ten',
      title: 'Adding to 10',
      route: 'both' as const,
      conceptText:
        'Now we will practice adding numbers where the answer is 10 or less. Ten is a very important number — your hands have 10 fingers! Try counting on your fingers to help.',
      examples: [
        { expression: '6 + 2', result: 8, visualHint: '🖐️🖐️ (6 fingers up, count 2 more)' },
        { expression: '4 + 4', result: 8, visualHint: '🟡🟡🟡🟡 + 🟡🟡🟡🟡' },
        { expression: '5 + 5', result: 10, visualHint: '🖐️ + 🖐️ (both hands!)' },
        { expression: '7 + 2', result: 9, visualHint: '🔴🔴🔴🔴🔴🔴🔴 + 🔴🔴' },
        { expression: '3 + 7', result: 10, visualHint: '🐸🐸🐸 + 🐸🐸🐸🐸🐸🐸🐸' },
      ],
      questions: [
        {
          id: 'at-q1',
          prompt: 'What is 5 + 3?',
          answer: 8,
          choices: [6, 7, 8, 9],
          explanation: 'Start at 5 and count 3 more: 6, 7, 8. The answer is 8.',
        },
        {
          id: 'at-q2',
          prompt: 'What is 6 + 4?',
          answer: 10,
          choices: [8, 9, 10, 11],
          explanation: '6 + 4 = 10. You can check: 6, 7, 8, 9, 10.',
        },
        {
          id: 'at-q3',
          prompt: 'What is 7 + 1?',
          answer: 8,
          choices: [6, 7, 8, 9],
          explanation: 'Start at 7 and count 1 more: 8. The answer is 8.',
        },
        {
          id: 'at-q4',
          prompt: 'What is 4 + 5?',
          answer: 9,
          choices: [7, 8, 9, 10],
          explanation: 'Start at 4 and count 5 more: 5, 6, 7, 8, 9. The answer is 9.',
        },
        {
          id: 'at-q5',
          prompt: 'What is 2 + 8?',
          answer: 10,
          choices: [8, 9, 10, 11],
          explanation: '2 + 8 = 10. That fills up all 10 fingers!',
        },
      ],
    },
    {
      id: 'addition-bigger',
      title: 'Adding Bigger Numbers',
      route: 'both' as const,
      conceptText:
        'Now we will add two-digit numbers! The trick is to add the ones place first, then add the tens place. For example, 12 + 15: add 2 + 5 = 7, then 10 + 10 = 20, so the answer is 27.',
      examples: [
        { expression: '11 + 12', result: 23 },
        { expression: '20 + 15', result: 35 },
        { expression: '31 + 14', result: 45 },
      ],
      questions: [
        {
          id: 'ab-q1',
          prompt: 'What is 10 + 10?',
          answer: 20,
          choices: [10, 15, 20, 25],
          explanation: '10 + 10 = 20. One ten plus one ten equals two tens.',
        },
        {
          id: 'ab-q2',
          prompt: 'What is 21 + 13?',
          answer: 34,
          choices: [30, 32, 34, 36],
          explanation: 'Add ones: 1 + 3 = 4. Add tens: 20 + 10 = 30. Together: 30 + 4 = 34.',
        },
        {
          id: 'ab-q3',
          prompt: 'What is 32 + 15?',
          answer: 47,
          choices: [43, 45, 47, 49],
          explanation: 'Add ones: 2 + 5 = 7. Add tens: 30 + 10 = 40. Together: 40 + 7 = 47.',
        },
      ],
    },
  ],
};

export default addition;
