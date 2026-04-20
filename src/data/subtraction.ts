import type { Topic } from '../types/curriculum';

const subtraction: Topic = {
  id: 'subtraction',
  name: 'Subtraction',
  lessons: [
    // ─── NORMAL TRACK ────────────────────────────────────────────────────────

    {
      id: 'sub-small',
      title: 'Subtracting Small Numbers',
      route: 'normal',
      conceptText:
        'Subtraction means taking away from a group to see how many are left. If you have 5 apples and eat 2, you cross out 2 and count what remains — that is subtraction!',
      examples: [
        {
          expression: '5 - 2',
          result: 3,
          visualHint: '🍎🍎🍎🍎🍎 (cross out 2)',
        },
        {
          expression: '4 - 1',
          result: 3,
          visualHint: '🐣🐣🐣🐣 (cross out 1)',
        },
        {
          expression: '3 - 3',
          result: 0,
          visualHint: '🌟🌟🌟 (cross out all 3)',
        },
      ],
      questions: [
        {
          id: 'ss-q1',
          prompt: 'What is 5 - 1?',
          answer: 4,
          choices: [3, 4, 5, 6],
          explanation:
            'Start with 5 and take away 1. Count what is left: 4.',
        },
        {
          id: 'ss-q2',
          prompt: 'What is 4 - 2?',
          answer: 2,
          choices: [1, 2, 3, 6],
          explanation:
            'Start with 4 and cross out 2. You have 2 left.',
        },
        {
          id: 'ss-q3',
          prompt: 'What is 3 - 1?',
          answer: 2,
          choices: [1, 2, 3, 4],
          explanation:
            'Start at 3 and count back 1: 2. The answer is 2.',
        },
        {
          id: 'ss-q4',
          prompt: 'You have 5 cookies and give away 3. How many do you have left?',
          answer: 2,
          choices: [1, 2, 3, 8],
          explanation:
            '5 - 3 = 2. Start with 5 cookies, take away 3, and 2 are left.',
        },
      ],
    },

    {
      id: 'sub-zero',
      title: 'Subtracting Zero',
      route: 'normal',
      conceptText:
        'When you take away zero, nothing leaves the group and the number stays exactly the same. Subtracting zero is like nobody going home from the party — everyone is still there!',
      examples: [
        {
          expression: '6 - 0',
          result: 6,
          visualHint: '🎈🎈🎈🎈🎈🎈 (nobody leaves)',
        },
        {
          expression: '0 - 0',
          result: 0,
          visualHint: '(nothing to start, nothing taken away)',
        },
        {
          expression: '9 - 0',
          result: 9,
          visualHint: '🌈🌈🌈🌈🌈🌈🌈🌈🌈 (all 9 stay)',
        },
      ],
      questions: [
        {
          id: 'sz-q1',
          prompt: 'What is 7 - 0?',
          answer: 7,
          choices: [0, 6, 7, 8],
          explanation:
            'Taking away zero changes nothing. 7 - 0 = 7.',
        },
        {
          id: 'sz-q2',
          prompt: 'What is 0 - 0?',
          answer: 0,
          choices: [0, 1, 2, 10],
          explanation:
            'There is nothing to start with and nothing is taken away. 0 - 0 = 0.',
        },
        {
          id: 'sz-q3',
          prompt: 'There are 8 birds on a fence. Zero fly away. How many are left?',
          answer: 8,
          choices: [0, 7, 8, 9],
          explanation:
            'Zero birds flew away, so all 8 are still on the fence. 8 - 0 = 8.',
        },
        {
          id: 'sz-q4',
          prompt: 'What is 5 - 0?',
          answer: 5,
          choices: [0, 4, 5, 10],
          explanation:
            'Subtracting zero never changes the number. 5 - 0 = 5.',
        },
      ],
    },

    {
      id: 'sub-difference',
      title: 'Understanding Difference',
      route: 'normal',
      conceptText:
        'The difference between two numbers is how far apart they are. To find the difference between 8 and 5, count the steps from 5 up to 8 — you take 3 steps, so the difference is 3.',
      examples: [
        {
          expression: '8 - 5 = 3',
          result: 3,
          visualHint: '|5|--3 steps-->|8|',
        },
        {
          expression: '10 - 6 = 4',
          result: 4,
          visualHint: '🔵🔵🔵🔵🔵🔵🔵🔵🔵🔵 vs 🔴🔴🔴🔴🔴🔴 — 4 more blues',
        },
        {
          expression: '7 - 4 = 3',
          result: 3,
          visualHint: '🐝🐝🐝🐝🐝🐝🐝 vs 🌻🌻🌻🌻 — 3 more bees',
        },
      ],
      questions: [
        {
          id: 'sd-q1',
          prompt: 'What is the difference between 9 and 6?',
          answer: 3,
          choices: [2, 3, 4, 15],
          explanation:
            '9 - 6 = 3. Count from 6 to 9: 7, 8, 9 — that is 3 steps.',
        },
        {
          id: 'sd-q2',
          prompt: 'Lily has 10 crayons and Max has 7. How many more does Lily have?',
          answer: 3,
          choices: [2, 3, 7, 17],
          explanation:
            '10 - 7 = 3. Lily has 3 more crayons than Max.',
        },
        {
          id: 'sd-q3',
          prompt: 'What is the difference between 5 and 5?',
          answer: 0,
          choices: [0, 1, 5, 10],
          explanation:
            'When two numbers are equal, the difference is 0. 5 - 5 = 0.',
        },
        {
          id: 'sd-q4',
          prompt: 'There are 8 red fish and 3 blue fish. How many fewer blue fish are there?',
          answer: 5,
          choices: [3, 4, 5, 11],
          explanation:
            '8 - 3 = 5. There are 5 fewer blue fish than red fish.',
        },
      ],
    },

    {
      id: 'sub-bigger',
      title: 'Subtracting Bigger Numbers',
      route: 'both',
      conceptText:
        'We can subtract two-digit numbers in two steps — first subtract the ones, then subtract the tens. For 47 - 23: do 7 - 3 = 4 ones, then 40 - 20 = 20, giving 24.',
      examples: [
        {
          expression: '36 - 14',
          result: 22,
          visualHint: 'Ones: 6-4=2, Tens: 30-10=20 → 22',
        },
        {
          expression: '59 - 27',
          result: 32,
          visualHint: 'Ones: 9-7=2, Tens: 50-20=30 → 32',
        },
        {
          expression: '78 - 35',
          result: 43,
          visualHint: 'Ones: 8-5=3, Tens: 70-30=40 → 43',
        },
      ],
      questions: [
        {
          id: 'sb-q1',
          prompt: 'What is 46 - 23?',
          answer: 23,
          choices: [13, 23, 33, 69],
          explanation:
            'Ones: 6 - 3 = 3. Tens: 40 - 20 = 20. Together: 20 + 3 = 23.',
        },
        {
          id: 'sb-q2',
          prompt: 'What is 68 - 45?',
          answer: 23,
          choices: [13, 23, 27, 113],
          explanation:
            'Ones: 8 - 5 = 3. Tens: 60 - 40 = 20. Together: 20 + 3 = 23.',
        },
        {
          id: 'sb-q3',
          prompt: 'What is 87 - 54?',
          answer: 33,
          choices: [23, 33, 37, 43],
          explanation:
            'Ones: 7 - 4 = 3. Tens: 80 - 50 = 30. Together: 30 + 3 = 33.',
        },
        {
          id: 'sb-q4',
          prompt: 'A bag had 95 grapes. You ate 32. How many are left?',
          answer: 63,
          choices: [53, 60, 63, 73],
          explanation:
            'Ones: 5 - 2 = 3. Tens: 90 - 30 = 60. Together: 60 + 3 = 63.',
        },
      ],
    },

    {
      id: 'sub-borrow',
      title: 'Regrouping (Borrowing)',
      route: 'both',
      conceptText:
        'Sometimes the ones digit you are subtracting is too big — like 32 - 14 where 4 is more than 2. We borrow a ten from the tens place, turning it into 10 extra ones, so 2 becomes 12 and we can do 12 - 4 = 8.',
      examples: [
        {
          expression: '32 - 14',
          result: 18,
          visualHint: 'Borrow 1 ten: 12-4=8 ones, then 2-1=1 ten → 18',
        },
        {
          expression: '51 - 27',
          result: 24,
          visualHint: 'Borrow 1 ten: 11-7=4 ones, then 4-2=2 tens → 24',
        },
        {
          expression: '73 - 46',
          result: 27,
          visualHint: 'Borrow 1 ten: 13-6=7 ones, then 6-4=2 tens → 27',
        },
      ],
      questions: [
        {
          id: 'sbr-q1',
          prompt: 'What is 41 - 15?',
          answer: 26,
          choices: [24, 26, 34, 36],
          explanation:
            'Borrow a ten: 11 - 5 = 6 ones, then 3 tens - 1 ten = 2 tens. Answer: 26.',
        },
        {
          id: 'sbr-q2',
          prompt: 'What is 63 - 28?',
          answer: 35,
          choices: [25, 35, 41, 45],
          explanation:
            'Borrow a ten: 13 - 8 = 5 ones, then 5 tens - 2 tens = 3 tens. Answer: 35.',
        },
        {
          id: 'sbr-q3',
          prompt: 'What is 52 - 37?',
          answer: 15,
          choices: [15, 19, 21, 25],
          explanation:
            'Borrow a ten: 12 - 7 = 5 ones, then 4 tens - 3 tens = 1 ten. Answer: 15.',
        },
        {
          id: 'sbr-q4',
          prompt: 'There were 84 children at the park. 56 went home. How many stayed?',
          answer: 28,
          choices: [18, 28, 32, 38],
          explanation:
            'Borrow a ten: 14 - 6 = 8 ones, then 7 tens - 5 tens = 2 tens. Answer: 28.',
        },
      ],
    },

    // ─── ACCELERATED TRACK ───────────────────────────────────────────────────

    {
      id: 'sub-to-20',
      title: 'Subtraction to 20',
      route: 'accelerated',
      conceptText:
        'You can build lightning-fast subtraction skills for all facts up to 20. A great trick is to use the related addition fact — if you know 7 + 8 = 15, then you instantly know 15 - 8 = 7!',
      examples: [
        {
          expression: '15 - 7',
          result: 8,
          visualHint: 'Think: 7 + ? = 15 → answer is 8',
        },
        {
          expression: '18 - 9',
          result: 9,
          visualHint: '9 + 9 = 18, so 18 - 9 = 9',
        },
        {
          expression: '14 - 6',
          result: 8,
          visualHint: '6 + 8 = 14, so 14 - 6 = 8',
        },
      ],
      questions: [
        {
          id: 's20-q1',
          prompt: 'What is 16 - 7?',
          answer: 9,
          choices: [7, 8, 9, 11],
          explanation:
            'Think: 7 + 9 = 16, so 16 - 7 = 9. Using the addition partner is a fast strategy!',
        },
        {
          id: 's20-q2',
          prompt: 'What is 13 - 5?',
          answer: 8,
          choices: [6, 7, 8, 18],
          explanation:
            '5 + 8 = 13, so 13 - 5 = 8. You can also count on from 5 to 13 — that is 8 steps.',
        },
        {
          id: 's20-q3',
          prompt: 'What is 20 - 12?',
          answer: 8,
          choices: [7, 8, 9, 12],
          explanation:
            '12 + 8 = 20, so 20 - 12 = 8.',
        },
        {
          id: 's20-q4',
          prompt: 'What is 17 - 9?',
          answer: 8,
          choices: [6, 7, 8, 11],
          explanation:
            '9 + 8 = 17, so 17 - 9 = 8. You can also count back 9 steps from 17.',
        },
      ],
    },

    {
      id: 'sub-two-digit',
      title: 'Two-Digit Subtraction',
      route: 'accelerated',
      conceptText:
        'Now we practice two-digit subtraction both with and without regrouping. Always check the ones column first — if the digit you are subtracting is bigger than the top digit, you need to borrow a ten before you subtract.',
      examples: [
        {
          expression: '90 - 43',
          result: 47,
          visualHint: 'Borrow: 10-3=7 ones, then 8-4=4 tens → 47',
        },
        {
          expression: '75 - 38',
          result: 37,
          visualHint: 'Borrow: 15-8=7 ones, then 6-3=3 tens → 37',
        },
        {
          expression: '64 - 28',
          result: 36,
          visualHint: 'Borrow: 14-8=6 ones, then 5-2=3 tens → 36',
        },
      ],
      questions: [
        {
          id: 's2d-q1',
          prompt: 'What is 82 - 37?',
          answer: 45,
          choices: [35, 45, 55, 65],
          explanation:
            'Borrow a ten: 12 - 7 = 5 ones, then 7 tens - 3 tens = 4 tens. Answer: 45.',
        },
        {
          id: 's2d-q2',
          prompt: 'What is 60 - 24?',
          answer: 36,
          choices: [26, 34, 36, 46],
          explanation:
            'Borrow a ten: 10 - 4 = 6 ones, then 5 tens - 2 tens = 3 tens. Answer: 36.',
        },
        {
          id: 's2d-q3',
          prompt: 'What is 91 - 55?',
          answer: 36,
          choices: [34, 36, 44, 46],
          explanation:
            'Borrow a ten: 11 - 5 = 6 ones, then 8 tens - 5 tens = 3 tens. Answer: 36.',
        },
        {
          id: 's2d-q4',
          prompt: 'What is 76 - 49?',
          answer: 27,
          choices: [17, 27, 33, 37],
          explanation:
            'Borrow a ten: 16 - 9 = 7 ones, then 6 tens - 4 tens = 2 tens. Answer: 27.',
        },
      ],
    },

    {
      id: 'sub-word',
      title: 'Subtraction Word Problems',
      route: 'accelerated',
      conceptText:
        'A word problem tells a story with numbers. Look for clue words like "how many are left", "how many fewer", and "how many more" — these all point to subtraction. Drawing a bar model helps you see exactly which numbers to subtract.',
      examples: [
        {
          expression: '74 - 38 = 36',
          result: 36,
          visualHint: '[74 total] — [38 eaten] = [36 left]',
        },
        {
          expression: '100 - 63 = 37',
          result: 37,
          visualHint: '[100] — [63 sold] = [37 remaining]',
        },
        {
          expression: '55 - 29 = 26',
          result: 26,
          visualHint: '[55 pennies] — [29 spent] = [26 saved]',
        },
      ],
      questions: [
        {
          id: 'sw-q1',
          prompt: 'A box had 80 crayons. 47 were used. How many are left?',
          answer: 33,
          choices: [23, 33, 43, 127],
          explanation:
            '80 - 47 = 33. Borrow a ten: 10 - 7 = 3 ones, then 7 tens - 4 tens = 3 tens. Answer: 33.',
        },
        {
          id: 'sw-q2',
          prompt: 'Emma scored 91 points and Leo scored 64. How many more points did Emma score?',
          answer: 27,
          choices: [17, 27, 37, 155],
          explanation:
            '"How many more" means we find the difference. 91 - 64 = 27.',
        },
        {
          id: 'sw-q3',
          prompt: 'A farmer had 73 eggs. She sold 38 at the market. How many does she have now?',
          answer: 35,
          choices: [25, 35, 45, 111],
          explanation:
            '73 - 38 = 35. Borrow a ten: 13 - 8 = 5 ones, then 6 tens - 3 tens = 3 tens. Answer: 35.',
        },
        {
          id: 'sw-q4',
          prompt: 'There are 100 seats in the hall. 67 are taken. How many seats are empty?',
          answer: 33,
          choices: [23, 33, 37, 43],
          explanation:
            '100 - 67 = 33. Borrow: 10 - 7 = 3 ones, then 9 tens - 6 tens = 3 tens. Answer: 33.',
        },
      ],
    },
  ],
};

export default subtraction;
