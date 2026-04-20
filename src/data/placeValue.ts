import type { Topic } from '../types/curriculum';

const placeValue: Topic = {
  id: 'place-value',
  name: 'Place Value',
  lessons: [
    // ─── NORMAL TRACK ────────────────────────────────────────────────────────

    {
      id: 'pv-ones-tens',
      title: 'Ones and Tens',
      route: 'normal',
      conceptText:
        'Every number is made of tens and ones — tens are bundles of 10 small cubes and ones are the single cubes left over. The number 34 has 3 tens (30) and 4 ones (4).',
      examples: [
        {
          expression: '24 = 2 tens + 4 ones',
          result: 24,
          visualHint: '[TEN][TEN] + [ONE][ONE][ONE][ONE]',
        },
        {
          expression: '31 = 3 tens + 1 one',
          result: 31,
          visualHint: '[TEN][TEN][TEN] + [ONE]',
        },
        {
          expression: '50 = 5 tens + 0 ones',
          result: 50,
          visualHint: '[TEN][TEN][TEN][TEN][TEN]',
        },
      ],
      questions: [
        {
          id: 'pvot-q1',
          prompt: 'How many tens are in 36?',
          answer: 3,
          choices: [1, 2, 3, 6],
          explanation:
            '36 has 3 tens (that is 30) and 6 ones. The tens digit is 3.',
        },
        {
          id: 'pvot-q2',
          prompt: 'How many ones are in 47?',
          answer: 7,
          choices: [4, 5, 7, 11],
          explanation:
            '47 has 4 tens and 7 ones. The ones digit is the right-hand digit, which is 7.',
        },
        {
          id: 'pvot-q3',
          prompt: 'What number has 5 tens and 2 ones?',
          answer: 52,
          choices: [25, 52, 57, 72],
          explanation:
            '5 tens = 50, plus 2 ones = 2. Together: 50 + 2 = 52.',
        },
        {
          id: 'pvot-q4',
          prompt: 'What is the value of the tens digit in 83?',
          answer: 80,
          choices: [8, 30, 38, 80],
          explanation:
            'The digit 8 is in the tens place, so its value is 8 tens = 80, not just 8.',
        },
      ],
    },

    {
      id: 'pv-reading-100',
      title: 'Reading Numbers to 100',
      route: 'normal',
      conceptText:
        'We can read and write any number up to 100 by looking at its tens and ones. The number 67 is read as "sixty-seven" — that is six tens and seven ones.',
      examples: [
        {
          expression: '45',
          result: 45,
          visualHint: '[TEN]x4 + [ONE]x5',
        },
        {
          expression: '72',
          result: 72,
          visualHint: '[TEN]x7 + [ONE][ONE]',
        },
        {
          expression: '100 = 10 tens',
          result: 100,
          visualHint: '[TEN]x10 — a full hundred!',
        },
      ],
      questions: [
        {
          id: 'pvr-q1',
          prompt: 'Which number is "fifty-three"?',
          answer: 53,
          choices: [35, 53, 55, 63],
          explanation:
            '"Fifty-three" means 5 tens and 3 ones. Write the tens digit first: 53. Watch out — 35 is "thirty-five".',
        },
        {
          id: 'pvr-q2',
          prompt: 'How do you write the number with 6 tens and 0 ones?',
          answer: 60,
          choices: [6, 16, 60, 66],
          explanation:
            '6 tens and 0 ones is 60. There are no ones, so we write a zero in the ones place.',
        },
        {
          id: 'pvr-q3',
          prompt: 'What number comes just before 100?',
          answer: 99,
          choices: [89, 98, 99, 101],
          explanation:
            'The number just before 100 is 99. It has 9 tens and 9 ones.',
        },
        {
          id: 'pvr-q4',
          prompt: 'Which number is "eighty-one"?',
          answer: 81,
          choices: [18, 71, 80, 81],
          explanation:
            '"Eighty-one" = 8 tens + 1 one = 81. Watch out — 18 is "eighteen", which is very different!',
        },
      ],
    },

    {
      id: 'pv-comparing',
      title: 'Comparing Numbers',
      route: 'normal',
      conceptText:
        'We can compare two numbers to find out which one is bigger or smaller. Always check the tens first — the number with more tens is greater. If the tens are the same, check the ones.',
      examples: [
        {
          expression: '45 > 39',
          result: 45,
          visualHint: '45 has 4 tens, 39 has only 3 tens — 45 is greater',
        },
        {
          expression: '62 < 67',
          result: 67,
          visualHint: 'Both have 6 tens, so check ones: 2 < 7',
        },
        {
          expression: '50 > 48',
          result: 50,
          visualHint: '5 tens beats 4 tens',
        },
      ],
      questions: [
        {
          id: 'pvc-q1',
          prompt: 'Which number is greater: 54 or 45?',
          answer: 54,
          choices: [45, 49, 54, 55],
          explanation:
            '54 has 5 tens and 45 has only 4 tens. More tens means a bigger number, so 54 is greater.',
        },
        {
          id: 'pvc-q2',
          prompt: 'Which number is smaller: 73 or 76?',
          answer: 73,
          choices: [37, 67, 73, 76],
          explanation:
            'Both numbers have 7 tens, so we look at the ones. 3 ones is less than 6 ones, so 73 is smaller.',
        },
        {
          id: 'pvc-q3',
          prompt: 'Which is greater: 28 or 82?',
          answer: 82,
          choices: [28, 80, 82, 88],
          explanation:
            '82 has 8 tens but 28 has only 2 tens. 8 tens is much more than 2 tens, so 82 is greater.',
        },
        {
          id: 'pvc-q4',
          prompt: 'Tom has 65 stickers. Sam has 56 stickers. Who has more? Write the bigger number.',
          answer: 65,
          choices: [56, 60, 65, 66],
          explanation:
            '65 has 6 tens and 56 has 5 tens. 6 tens is more, so Tom has more stickers — 65.',
        },
      ],
    },

    {
      id: 'pv-ordering',
      title: 'Ordering Numbers',
      route: 'normal',
      conceptText:
        'Ordering means arranging numbers in a line from smallest to biggest (or biggest to smallest). Think of a number line — smaller numbers live on the left and bigger numbers live on the right.',
      examples: [
        {
          expression: '12, 31, 25 → 12, 25, 31',
          result: 31,
          visualHint: '|12|-----|25|---------|31|',
        },
        {
          expression: '60, 48, 53 → 48, 53, 60',
          result: 60,
          visualHint: 'Tens: 4 < 5 < 6 — sort by tens first',
        },
        {
          expression: '71, 17, 70 → 17, 70, 71',
          result: 71,
          visualHint: 'Watch the digit order: 17 is not the same as 71!',
        },
      ],
      questions: [
        {
          id: 'pvo-q1',
          prompt: 'Which number comes first (smallest) when ordering 34, 43, and 30?',
          answer: 30,
          choices: [30, 34, 40, 43],
          explanation:
            '30 has 3 tens and 0 ones. 34 has 3 tens and 4 ones. 43 has 4 tens. Smallest is 30.',
        },
        {
          id: 'pvo-q2',
          prompt: 'Which number is the largest: 27, 72, or 70?',
          answer: 72,
          choices: [27, 70, 72, 77],
          explanation:
            '72 and 70 both have 7 tens, but 72 has 2 ones and 70 has 0 ones, so 72 is the largest.',
        },
        {
          id: 'pvo-q3',
          prompt: 'Put 55, 15, and 51 in order from smallest to biggest. What is the middle number?',
          answer: 51,
          choices: [15, 51, 55, 56],
          explanation:
            'Smallest to biggest: 15, 51, 55. The middle value is 51.',
        },
        {
          id: 'pvo-q4',
          prompt: 'What is the greatest 2-digit number you can make with the digits 8 and 3?',
          answer: 83,
          choices: [38, 83, 88, 93],
          explanation:
            'To make the greatest number, put the bigger digit (8) in the tens place: 83. That is much bigger than 38.',
        },
      ],
    },

    {
      id: 'pv-hundreds',
      title: 'Hundreds',
      route: 'normal',
      conceptText:
        'When you have 10 tens, you get 1 hundred — that is 100! The number 100 has a 1 in the hundreds place, a 0 in the tens place, and a 0 in the ones place.',
      examples: [
        {
          expression: '10 tens = 100',
          result: 100,
          visualHint: '[TEN]x10 = [HUNDRED]',
        },
        {
          expression: '200 = 2 hundreds',
          result: 200,
          visualHint: '[HUNDRED][HUNDRED]',
        },
        {
          expression: '350 = 3 hundreds + 5 tens',
          result: 350,
          visualHint: '[HUNDRED]x3 + [TEN]x5',
        },
      ],
      questions: [
        {
          id: 'pvh-q1',
          prompt: 'How many tens make 1 hundred?',
          answer: 10,
          choices: [1, 5, 10, 100],
          explanation:
            '10 groups of ten equal one hundred. 10 + 10 + 10 + 10 + 10 + 10 + 10 + 10 + 10 + 10 = 100.',
        },
        {
          id: 'pvh-q2',
          prompt: 'What number has 4 hundreds, 0 tens, and 0 ones?',
          answer: 400,
          choices: [4, 40, 400, 440],
          explanation:
            '4 hundreds = 400. There are no tens and no ones, so we write zeros in those places: 400.',
        },
        {
          id: 'pvh-q3',
          prompt: 'What is the value of the hundreds digit in 300?',
          answer: 300,
          choices: [3, 30, 100, 300],
          explanation:
            'The digit 3 is in the hundreds place. Its value is 3 hundreds = 300, not just 3.',
        },
        {
          id: 'pvh-q4',
          prompt: 'The baker made 200 muffins on Monday and 300 on Tuesday. How many total?',
          answer: 500,
          choices: [5, 23, 230, 500],
          explanation:
            '200 + 300 = 500. Two hundreds plus three hundreds equals five hundreds.',
        },
      ],
    },

    // ─── ACCELERATED TRACK ───────────────────────────────────────────────────

    {
      id: 'pv-value-100',
      title: 'Place Value to 100',
      route: 'accelerated',
      conceptText:
        'Every digit in a number has a place and a value — the tens digit shows how many groups of 10 you have and the ones digit shows the leftovers. We can write numbers in expanded form to show the value of each digit separately.',
      examples: [
        {
          expression: '73 = 70 + 3',
          result: 73,
          visualHint: '[TEN]x7 + [ONE]x3 — expanded form',
        },
        {
          expression: '90 + 8 = 98',
          result: 98,
          visualHint: 'Tens value: 90, Ones value: 8 — together: 98',
        },
        {
          expression: '46: tens digit value = 40, ones digit value = 6',
          result: 46,
          visualHint: 'The 4 is worth 40; the 6 is worth 6',
        },
      ],
      questions: [
        {
          id: 'pvv-q1',
          prompt: 'What is the expanded form of 85? Choose the correct sum.',
          answer: 85,
          choices: [58, 80, 85, 805],
          explanation:
            '85 = 80 + 5. The 8 in the tens place is worth 80, and the 5 in the ones place is worth 5.',
        },
        {
          id: 'pvv-q2',
          prompt: 'What is 60 + 4?',
          answer: 64,
          choices: [46, 60, 64, 640],
          explanation:
            '60 is 6 tens and 4 is 4 ones. Put them together in the right places: 64.',
        },
        {
          id: 'pvv-q3',
          prompt: 'In the number 79, what is the value of the digit 7?',
          answer: 70,
          choices: [7, 9, 70, 79],
          explanation:
            'The digit 7 is in the tens place, so its value is 7 tens = 70, not just the digit 7.',
        },
        {
          id: 'pvv-q4',
          prompt: 'Which number has a tens digit worth 50 and a ones digit worth 3?',
          answer: 53,
          choices: [35, 50, 53, 503],
          explanation:
            'Tens digit worth 50 means 5 in the tens place. Ones digit worth 3 means 3 in the ones place. Together: 53.',
        },
      ],
    },

    {
      id: 'pv-compare-order',
      title: 'Comparing and Ordering',
      route: 'accelerated',
      conceptText:
        'We compare numbers using > (greater than), < (less than), and = (equal to). When ordering more than two numbers, compare tens first, then ones — the same strategy works for as many numbers as you like.',
      examples: [
        {
          expression: '86 > 68',
          result: 86,
          visualHint: '8 tens > 6 tens, so 86 is greater',
        },
        {
          expression: '19, 91, 29 → ordered: 19, 29, 91',
          result: 91,
          visualHint: 'Tens digits: 1, 2, 9 — sort by tens first',
        },
        {
          expression: '44 = 44',
          result: 44,
          visualHint: 'Same digits in same places — they are equal!',
        },
      ],
      questions: [
        {
          id: 'pvco-q1',
          prompt: 'Order 58, 85, and 78 from greatest to smallest. What is the greatest?',
          answer: 85,
          choices: [58, 78, 82, 85],
          explanation:
            '85 has 8 tens — more than 78 (7 tens) and 58 (5 tens). So 85 is the greatest.',
        },
        {
          id: 'pvco-q2',
          prompt: 'Which number belongs on the left side of the > sign: 63 or 36?',
          answer: 63,
          choices: [36, 60, 63, 66],
          explanation:
            '63 > 36 because 6 tens is more than 3 tens. 63 goes on the greater-than (left) side.',
        },
        {
          id: 'pvco-q3',
          prompt: 'Three friends have 42, 24, and 40 trading cards. What is the middle amount?',
          answer: 40,
          choices: [24, 40, 42, 44],
          explanation:
            'Ordering smallest to greatest: 24, 40, 42. The middle value is 40.',
        },
        {
          id: 'pvco-q4',
          prompt: 'What is the smallest 2-digit number you can make with the digits 9 and 1?',
          answer: 19,
          choices: [1, 19, 91, 99],
          explanation:
            'To make the smallest number, put the smaller digit (1) in the tens place: 19. That is much less than 91.',
        },
      ],
    },

    {
      id: 'pv-hundreds-beyond',
      title: 'Hundreds and Beyond',
      route: 'accelerated',
      conceptText:
        'A three-digit number has hundreds, tens, and ones — for example, 364 means 3 hundreds, 6 tens, and 4 ones, which we can write as 300 + 60 + 4. The place a digit sits in determines its true value.',
      examples: [
        {
          expression: '247 = 200 + 40 + 7',
          result: 247,
          visualHint: '[HUNDRED]x2 + [TEN]x4 + [ONE]x7',
        },
        {
          expression: '509 = 500 + 0 + 9',
          result: 509,
          visualHint: '[HUNDRED]x5 + [ONE]x9 — no tens!',
        },
        {
          expression: '830 = 800 + 30 + 0',
          result: 830,
          visualHint: '[HUNDRED]x8 + [TEN]x3 — no ones',
        },
      ],
      questions: [
        {
          id: 'pvhb-q1',
          prompt: 'What is the value of the digit 4 in 435?',
          answer: 400,
          choices: [4, 40, 400, 435],
          explanation:
            'The digit 4 is in the hundreds place. Its value is 4 hundreds = 400.',
        },
        {
          id: 'pvhb-q2',
          prompt: 'What number equals 600 + 70 + 2?',
          answer: 672,
          choices: [267, 627, 670, 672],
          explanation:
            'Put 6 in the hundreds place, 7 in the tens place, 2 in the ones place — that gives 672.',
        },
        {
          id: 'pvhb-q3',
          prompt: 'Which number is greater: 389 or 398?',
          answer: 398,
          choices: [389, 390, 398, 400],
          explanation:
            'Both have 3 hundreds, so we look at the tens. 9 tens (90) is more than 8 tens (80), so 398 is greater.',
        },
        {
          id: 'pvhb-q4',
          prompt: 'The library has 5 hundreds, 0 tens, and 3 ones of books. How many books is that?',
          answer: 503,
          choices: [53, 350, 503, 530],
          explanation:
            '5 hundreds = 500, 0 tens = 0, 3 ones = 3. Together: 500 + 0 + 3 = 503.',
        },
      ],
    },
  ],
};

export default placeValue;
