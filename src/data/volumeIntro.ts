import type { Topic } from '../types/curriculum';

const volumeIntro: Topic = {
  id: 'volume-intro',
  name: 'Measuring Volume',
  lessons: [
    // ─── NORMAL TRACK ────────────────────────────────────────────────────────

    {
      id: 'vol-what-is-volume',
      title: 'What Is Volume?',
      route: 'normal',
      conceptText:
        'Volume is the amount of space a solid shape takes up — we measure it by counting how many unit cubes fit inside it. Imagine filling a box with small blocks: the number of blocks you need is the volume!',
      examples: [
        {
          expression: 'volume of 1 cube',
          result: 1,
          visualHint: '[CUBE] = 1 cubic unit',
        },
        {
          expression: 'volume of a row of 4 cubes',
          result: 4,
          visualHint: '[CUBE][CUBE][CUBE][CUBE] = 4 cubic units',
        },
        {
          expression: 'volume of a 2x2 square of cubes',
          result: 4,
          visualHint: '[CUBE][CUBE] / [CUBE][CUBE] = 4 cubic units',
        },
      ],
      questions: [
        {
          id: 'wv-q1',
          prompt: 'A shape is made of 3 unit cubes in a row. What is its volume?',
          answer: 3,
          choices: [1, 2, 3, 6],
          explanation:
            'We count each cube. There are 3 cubes, so the volume is 3 cubic units. Each cube takes up exactly 1 cubic unit of space.',
        },
        {
          id: 'wv-q2',
          prompt: 'Two cubes are stacked on top of each other. What is the volume?',
          answer: 2,
          choices: [1, 2, 3, 4],
          explanation:
            'Count the cubes: 1 on the bottom and 1 on top — that is 2 cubes total, so the volume is 2 cubic units.',
        },
        {
          id: 'wv-q3',
          prompt: 'A shape is built from 5 unit cubes. What is its volume?',
          answer: 5,
          choices: [3, 4, 5, 10],
          explanation:
            'Volume equals the number of unit cubes used to build the shape. 5 cubes means a volume of 5 cubic units.',
        },
        {
          id: 'wv-q4',
          prompt:
            'Shape A is made of 6 cubes. Shape B is made of 4 cubes. Which shape has the greater volume?',
          answer: 6,
          choices: [4, 5, 6, 10],
          explanation:
            'More cubes means more space filled. Shape A uses 6 cubes and Shape B uses 4 cubes. Since 6 > 4, Shape A has the greater volume of 6 cubic units.',
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────────

    {
      id: 'vol-count-cubes',
      title: 'Counting Unit Cubes',
      route: 'normal',
      conceptText:
        'When cubes are stacked into a box shape, some cubes hide in the middle where you cannot see them. We count every cube — including the hidden ones — to find the true volume.',
      examples: [
        {
          expression: '2 x 2 x 1 box',
          result: 4,
          visualHint: '[CUBE][CUBE] / [CUBE][CUBE] — 4 cubes in 1 layer',
        },
        {
          expression: '2 x 2 x 2 box',
          result: 8,
          visualHint: '4 cubes on bottom layer + 4 cubes on top layer = 8',
        },
        {
          expression: '3 x 2 x 1 box',
          result: 6,
          visualHint: '[CUBE][CUBE][CUBE] / [CUBE][CUBE][CUBE] — 6 cubes in 1 layer',
        },
      ],
      questions: [
        {
          id: 'cc-q1',
          prompt:
            'A box is 2 cubes long and 3 cubes wide, all in one flat layer. How many cubes are there?',
          answer: 6,
          choices: [4, 5, 6, 8],
          explanation:
            'One layer that is 2 cubes long and 3 cubes wide holds 2 x 3 = 6 cubes. Count all of them: 6 cubic units.',
        },
        {
          id: 'cc-q2',
          prompt: 'A box has 2 layers. Each layer holds exactly 4 cubes. What is the total volume?',
          answer: 8,
          choices: [4, 6, 8, 10],
          explanation:
            'Layer 1 has 4 cubes and layer 2 has 4 cubes. 4 + 4 = 8 cubic units in total.',
        },
        {
          id: 'cc-q3',
          prompt:
            'A box is 3 cubes long, 2 cubes wide, and 2 cubes tall. How many unit cubes are inside in total?',
          answer: 12,
          choices: [7, 10, 12, 18],
          explanation:
            'Each layer is 3 cubes long and 2 cubes wide: 3 x 2 = 6 cubes per layer. There are 2 layers, so 6 + 6 = 12 cubic units.',
        },
        {
          id: 'cc-q4',
          prompt:
            'Tom builds a box with 3 layers. Each layer holds 6 cubes. What is the volume?',
          answer: 18,
          choices: [9, 15, 18, 24],
          explanation:
            '3 layers x 6 cubes per layer = 18 cubes total. The volume is 18 cubic units.',
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────────

    {
      id: 'vol-layers',
      title: 'Layers of Cubes',
      route: 'normal',
      conceptText:
        'A rectangular box is made of layers that are all the same size. You can find the volume by counting how many cubes fit in one layer, then multiplying by the number of layers.',
      examples: [
        {
          expression: '6 cubes per layer x 2 layers',
          result: 12,
          visualHint: '6 per layer x 2 layers = 12 cubic units',
        },
        {
          expression: '8 cubes per layer x 3 layers',
          result: 24,
          visualHint: '8 per layer x 3 layers = 24 cubic units',
        },
        {
          expression: '5 cubes per layer x 4 layers',
          result: 20,
          visualHint: '5 per layer x 4 layers = 20 cubic units',
        },
      ],
      questions: [
        {
          id: 'lc-q1',
          prompt:
            'One layer of a box holds 6 cubes. There are 2 layers. What is the volume?',
          answer: 12,
          choices: [8, 10, 12, 16],
          explanation:
            '6 cubes in each layer x 2 layers = 12 cubic units. Multiplying the layer size by the number of layers gives you the volume.',
        },
        {
          id: 'lc-q2',
          prompt: 'One layer holds 10 cubes. There are 3 layers. What is the volume?',
          answer: 30,
          choices: [13, 20, 30, 40],
          explanation:
            '10 cubes per layer x 3 layers = 30 cubic units. Each of the 3 layers adds 10 more cubes.',
        },
        {
          id: 'lc-q3',
          prompt:
            'A box is 4 cubes wide and 2 cubes long. It has 3 layers. What is the volume?',
          answer: 24,
          choices: [9, 16, 24, 32],
          explanation:
            'First find one layer: 4 x 2 = 8 cubes. Then multiply by the number of layers: 8 x 3 = 24 cubic units.',
        },
        {
          id: 'lc-q4',
          prompt:
            'A box has 4 layers. Each layer is 3 cubes wide and 2 cubes long. What is the volume?',
          answer: 24,
          choices: [9, 20, 24, 36],
          explanation:
            'Layer size: 3 x 2 = 6 cubes. Then multiply by 4 layers: 6 x 4 = 24 cubic units.',
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────────

    {
      id: 'vol-formula',
      title: 'The Volume Formula',
      route: 'normal',
      conceptText:
        'Once you know the length, width, and height of a box, you can find its volume with one multiplication: Volume = length x width x height. This works because length x width gives you one layer, and multiplying by height counts all the layers.',
      examples: [
        {
          expression: '2 x 3 x 4',
          result: 24,
          visualHint: 'l=2, w=3, h=4 → 2x3=6 per layer, x4 layers = 24',
        },
        {
          expression: '5 x 2 x 3',
          result: 30,
          visualHint: 'l=5, w=2, h=3 → 10 per layer x 3 = 30',
        },
        {
          expression: '3 x 3 x 3',
          result: 27,
          visualHint: 'a cube! 3x3=9 per layer x 3 layers = 27',
        },
      ],
      questions: [
        {
          id: 'vf-q1',
          prompt:
            'A box is 4 units long, 2 units wide, and 3 units tall. What is its volume?',
          answer: 24,
          choices: [9, 18, 24, 32],
          explanation:
            'Volume = 4 x 2 x 3. First: 4 x 2 = 8 cubes per layer. Then: 8 x 3 layers = 24 cubic units.',
        },
        {
          id: 'vf-q2',
          prompt:
            'A fish tank is 5 units long, 3 units wide, and 2 units tall. What is its volume?',
          answer: 30,
          choices: [10, 16, 25, 30],
          explanation:
            'Volume = 5 x 3 x 2. First: 5 x 3 = 15 cubes per layer. Then: 15 x 2 layers = 30 cubic units.',
        },
        {
          id: 'vf-q3',
          prompt: 'A cube has all sides equal to 3 units. What is its volume?',
          answer: 27,
          choices: [9, 18, 27, 36],
          explanation:
            'Volume = 3 x 3 x 3. First: 3 x 3 = 9 cubes per layer. Then: 9 x 3 layers = 27 cubic units.',
        },
        {
          id: 'vf-q4',
          prompt: 'A box has length 6, width 2, and height 4. What is its volume?',
          answer: 48,
          choices: [24, 36, 48, 60],
          explanation:
            'Volume = 6 x 2 x 4. First: 6 x 2 = 12 cubes per layer. Then: 12 x 4 layers = 48 cubic units.',
        },
      ],
    },

    // ─── NAMED SHAPES ────────────────────────────────────────────────────────

    {
      id: 'vol-rectangular-prism',
      title: 'Volume of a Rectangular Prism',
      route: 'both',
      conceptText:
        'A rectangular prism is a box shape — like a brick or a cereal box. Its volume is found with the same formula: V = length × width × height. Each face is a rectangle, and every corner is a right angle.',
      examples: [
        {
          expression: 'prism: l=5, w=3, h=2',
          result: 30,
          visualHint: '5 × 3 = 15 per layer, × 2 layers = 30 cubic units',
        },
        {
          expression: 'prism: l=4, w=4, h=4',
          result: 64,
          visualHint: '4 × 4 = 16 per layer, × 4 layers = 64 cubic units (a cube!)',
        },
        {
          expression: 'prism: l=6, w=2, h=5',
          result: 60,
          visualHint: '6 × 2 = 12 per layer, × 5 layers = 60 cubic units',
        },
      ],
      questions: [
        {
          id: 'rp-q1',
          prompt: 'A rectangular prism is 4 units long, 3 units wide, and 2 units tall. What is its volume?',
          answer: 24,
          choices: [9, 18, 24, 36],
          explanation: 'V = 4 × 3 × 2. First: 4 × 3 = 12 cubes per layer. Then: 12 × 2 layers = 24 cubic units.',
        },
        {
          id: 'rp-q2',
          prompt: 'A brick measures 6 units long, 3 units wide, and 2 units tall. What is its volume?',
          answer: 36,
          choices: [11, 24, 36, 48],
          explanation: 'V = 6 × 3 × 2. First: 6 × 3 = 18 per layer. Then: 18 × 2 = 36 cubic units.',
        },
        {
          id: 'rp-q3',
          prompt: 'A rectangular prism has length 5, width 5, and height 4. What is its volume?',
          answer: 100,
          choices: [25, 50, 100, 125],
          explanation: 'V = 5 × 5 × 4. First: 5 × 5 = 25 per layer. Then: 25 × 4 = 100 cubic units.',
        },
        {
          id: 'rp-q4',
          prompt: 'A box is 8 units long, 2 units wide, and 3 units tall. What is its volume?',
          answer: 48,
          choices: [13, 24, 48, 64],
          explanation: 'V = 8 × 2 × 3. First: 8 × 2 = 16 per layer. Then: 16 × 3 = 48 cubic units.',
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────────

    {
      id: 'vol-cylinder',
      title: 'Volume of a Cylinder',
      route: 'both',
      conceptText:
        'A cylinder has two circular ends and one curved side — like a can of soup. Its volume is V = π × r² × h, where r is the radius of the circle and h is the height. We leave π as π in our answers (for example: 12π cubic units).',
      examples: [
        {
          expression: 'cylinder: r=1, h=5 → π × 1² × 5',
          result: 5,
          unit: 'π',
          visualHint: 'π × 1 × 5 = 5π cubic units',
        },
        {
          expression: 'cylinder: r=3, h=4 → π × 3² × 4',
          result: 36,
          unit: 'π',
          visualHint: 'π × 9 × 4 = 36π cubic units',
        },
        {
          expression: 'cylinder: r=5, h=2 → π × 5² × 2',
          result: 50,
          unit: 'π',
          visualHint: 'π × 25 × 2 = 50π cubic units',
        },
      ],
      questions: [
        {
          id: 'cy-q1',
          prompt: 'A cylinder has radius 2 and height 3. What is its volume? (Leave π as π)',
          answer: 12,
          unit: 'π',
          choices: [6, 12, 18, 24],
          explanation: 'V = π × 2² × 3 = π × 4 × 3 = 12π cubic units.',
        },
        {
          id: 'cy-q2',
          prompt: 'A cylinder has radius 3 and height 5. What is its volume? (Leave π as π)',
          answer: 45,
          unit: 'π',
          choices: [15, 30, 45, 90],
          explanation: 'V = π × 3² × 5 = π × 9 × 5 = 45π cubic units.',
        },
        {
          id: 'cy-q3',
          prompt: 'A can has radius 4 and height 3. What is its volume? (Leave π as π)',
          answer: 48,
          unit: 'π',
          choices: [24, 36, 48, 64],
          explanation: 'V = π × 4² × 3 = π × 16 × 3 = 48π cubic units.',
        },
        {
          id: 'cy-q4',
          prompt: 'A cylinder has radius 5 and height 4. What is its volume? (Leave π as π)',
          answer: 100,
          unit: 'π',
          choices: [20, 50, 100, 200],
          explanation: 'V = π × 5² × 4 = π × 25 × 4 = 100π cubic units.',
        },
      ],
    },

    // ─── ACCELERATED TRACK ───────────────────────────────────────────────────

    {
      id: 'vol-cubes-to-formula',
      title: 'From Cubes to Formula',
      route: 'accelerated',
      conceptText:
        'Every rectangular box can be measured by counting unit cubes in layers, and we can write that as Volume = length x width x height. The formula is just a fast name for what you already see when you look at the layers.',
      examples: [
        {
          expression: '3 x 4 x 2',
          result: 24,
          visualHint: '3 rows, 4 columns, 2 layers: (3x4)x2 = 12x2 = 24',
        },
        {
          expression: '5 x 5 x 2',
          result: 50,
          visualHint: 'square base 5x5=25, x2 layers = 50',
        },
        {
          expression: '4 x 3 x 5',
          result: 60,
          visualHint: 'l=4, w=3, h=5: 12 per layer x 5 = 60',
        },
      ],
      questions: [
        {
          id: 'ctf-q1',
          prompt:
            'A box is 3 units long, 4 units wide, and 5 units tall. What is its volume?',
          answer: 60,
          choices: [12, 35, 60, 75],
          explanation:
            'Volume = 3 x 4 x 5. First: 3 x 4 = 12 cubes per layer. Then: 12 x 5 layers = 60 cubic units.',
        },
        {
          id: 'ctf-q2',
          prompt:
            'A box holds 6 cubes per layer and has 7 layers. What is its volume?',
          answer: 42,
          choices: [13, 35, 42, 56],
          explanation:
            '6 cubes per layer x 7 layers = 42 cubic units. Multiplying layer size by number of layers always gives volume.',
        },
        {
          id: 'ctf-q3',
          prompt:
            'Box A is 2 units long, 3 units wide, and 4 units tall. Box B is 3 units long, 2 units wide, and 4 units tall. What is the volume of each box?',
          answer: 24,
          choices: [9, 12, 24, 48],
          explanation:
            'Box A: 2 x 3 x 4 = 24. Box B: 3 x 2 x 4 = 24. Both boxes have a volume of 24 cubic units! The order you multiply length and width does not change the answer — this is the commutative property of multiplication.',
        },
        {
          id: 'ctf-q4',
          prompt:
            'A box has a volume of 36 cubic units. It is 3 units tall and 4 units wide. What is its length?',
          answer: 3,
          choices: [3, 6, 9, 12],
          explanation:
            'Volume = length x 4 x 3 = 36. So length x 12 = 36. Divide: 36 / 12 = 3. The length is 3 units.',
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────────

    {
      id: 'vol-word-problems',
      title: 'Volume Word Problems',
      route: 'accelerated',
      conceptText:
        'In a volume word problem, you find the measurements hiding in the story and use Volume = length x width x height to solve it. Drawing the box and labeling its sides before you calculate makes it much easier to keep track.',
      examples: [
        {
          expression: '4 x 5 x 3',
          result: 60,
          visualHint: '[box: l=4, w=5, h=3] → 20 per layer x 3 = 60 cubic units',
        },
        {
          expression: '6 x 2 x 4',
          result: 48,
          visualHint: '[aquarium: l=6, w=2, h=4] → 12 per layer x 4 = 48 cubic units',
        },
        {
          expression: '3 x 3 x 8',
          result: 72,
          visualHint: '[tower: base 3x3=9, height 8] → 9 per layer x 8 = 72 cubic units',
        },
      ],
      questions: [
        {
          id: 'vw-q1',
          prompt:
            'A gift box is 5 units long, 4 units wide, and 3 units tall. How many unit cubes fit inside?',
          answer: 60,
          choices: [12, 45, 60, 75],
          explanation:
            'Volume = 5 x 4 x 3. First: 5 x 4 = 20 cubes per layer. Then: 20 x 3 layers = 60 cubic units.',
        },
        {
          id: 'vw-q2',
          prompt:
            'A cereal box is 4 units long, 2 units wide, and 9 units tall. What is its volume?',
          answer: 72,
          choices: [15, 36, 72, 90],
          explanation:
            'Volume = 4 x 2 x 9. First: 4 x 2 = 8 cubes per layer. Then: 8 x 9 layers = 72 cubic units.',
        },
        {
          id: 'vw-q3',
          prompt:
            'A paddling pool is 10 units long, 6 units wide, and 2 units deep. What is its volume?',
          answer: 120,
          choices: [18, 60, 100, 120],
          explanation:
            'Volume = 10 x 6 x 2. First: 10 x 6 = 60 cubes per layer. Then: 60 x 2 layers = 120 cubic units.',
        },
        {
          id: 'vw-q4',
          prompt:
            'Sandbox A measures 4 units long, 4 units wide, and 2 units deep. Sandbox B measures 3 units long, 4 units wide, and 3 units deep. Which sandbox holds more sand?',
          answer: 36,
          choices: [20, 32, 36, 48],
          explanation:
            'Sandbox A: 4 x 4 x 2 = 32 cubic units. Sandbox B: 3 x 4 x 3 = 36 cubic units. Sandbox B holds more sand. Its volume is 36 cubic units.',
        },
      ],
    },
  ],
};

export default volumeIntro;
