import type { LearnArticle } from '../types';

export const TOUCH_ARTICLES: LearnArticle[] = [
  {
    slug: 'touch-typing-for-beginners',
    title: 'Touch Typing for Beginners: Where to Start',
    description:
      'Touch typing for beginners explained: what it is, why it helps, and a simple first-week plan for learning to type without looking at the keyboard.',
    keywords: ['touch typing', 'touch typing for beginners', 'learn touch typing', 'typing lessons'],
    category: 'touch',
    featured: true,
    body: [
      {
        type: 'p',
        text: 'Touch typing means typing without looking at the keyboard. Each finger is assigned to a small group of keys, and your hands learn the locations by feel. Touch typing is a core skill for anyone who types every day, and it is easier to learn than many people expect.',
      },
      { type: 'h2', text: 'Why touch typing helps' },
      {
        type: 'p',
        text: 'When you look down at the keys, your attention moves away from the screen and your typing slows. Touch typing lets your eyes stay on the text, which reduces errors and makes long writing sessions less tiring.',
      },
      { type: 'h2', text: 'A simple first-week plan' },
      {
        type: 'ol',
        items: [
          'Days 1 to 2: learn the home row and the position of your fingers.',
          'Days 3 to 4: add the keys above and below the home row, one row at a time.',
          'Days 5 to 7: type short, familiar sentences without looking, even if you are slow.',
        ],
      },
      { type: 'h2', text: 'Cover the keys if you need to' },
      {
        type: 'p',
        text: 'A strip of tape or a sticky note over the keyboard works well for a few days. It stops you from peeking, so your hands learn the positions. Remove it once you can find the keys without thinking.',
      },
      { type: 'h2', text: 'Keep sessions short and steady' },
      {
        type: 'p',
        text: 'Practice for 10 to 15 minutes a day. Slow, correct movements build the habit faster than rushing. Read [Proper Finger Placement on a Keyboard](learn:keyboard-finger-placement) next, then the [home row guide](learn:home-row-keys-explained).',
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'Touch typing is built through daily repetition with correct finger positions. Start slowly, keep your eyes on the screen, and use a [Simple Typing test](game:simple) to check your progress each week.',
      },
    ],
    cta: {
      heading: 'Start improving your typing skills today.',
      text: 'Warm up with a short timed test and feel the difference when your hands know the keys.',
      screen: 'simple',
    },
  },
  {
    slug: 'keyboard-finger-placement',
    title: 'Proper Finger Placement on a Keyboard',
    description:
      'Learn the correct keyboard finger placement for touch typing, including which finger types each key and how the home row guides your hands.',
    keywords: ['keyboard finger placement', 'finger placement', 'touch typing', 'home row'],
    category: 'touch',
    body: [
      {
        type: 'p',
        text: 'Correct finger placement is the foundation of touch typing. When each finger has a clear job, you can reach any key with less movement and fewer mistakes.',
      },
      { type: 'h2', text: 'The home row starting position' },
      {
        type: 'p',
        text: 'Rest your fingers on the home row, which is the middle row of letters on a QWERTY keyboard. The left hand rests on A, S, D, and F. The right hand rests on J, K, L, and semicolon. The index fingers rest on F and J, which usually have a small raised bump you can feel.',
      },
      { type: 'h2', text: 'Which finger types which keys' },
      {
        type: 'ul',
        items: [
          'Left pinky: Q, A, Z, and the Shift key on the left.',
          'Left ring finger: W, S, X.',
          'Left middle finger: E, D, C.',
          'Left index finger: R, T, F, G, V, B.',
          'Right index finger: Y, U, H, J, N, M.',
          'Right middle finger: I, K, comma.',
          'Right ring finger: O, L, period.',
          'Right pinky: P, semicolon, slash, and the right Shift key.',
        ],
      },
      { type: 'h2', text: 'Use your thumbs for the space bar' },
      {
        type: 'p',
        text: 'Keep both thumbs near the space bar and use them only for that key. This prevents your hands from drifting toward the wrong part of the keyboard.',
      },
      { type: 'h2', text: 'Return to the home row after every key' },
      {
        type: 'p',
        text: 'After pressing a key, let the finger return to its home position. This small habit makes the next key easier to reach. The [touch typing beginner guide](learn:touch-typing-for-beginners) explains how to build this habit step by step.',
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'Place your fingers on the home row, assign each finger to its keys, and return after every stroke. Practice this with a [timed typing test](game:simple) to make the movements automatic.',
      },
    ],
    cta: {
      heading: 'Practice what you have learned with NEONTYPE.',
      text: 'Use the correct finger positions and see how your accuracy responds.',
      screen: 'simple',
    },
  },
  {
    slug: 'type-without-looking-at-keyboard',
    title: 'How to Type Without Looking at Your Keyboard',
    description:
      'A practical method for typing without looking at your keyboard: build finger memory, practice short drills, and avoid the habit of hunting for keys.',
    keywords: ['type without looking at keyboard', 'touch typing', 'typing practice', 'keyboard typing practice'],
    category: 'touch',
    body: [
      {
        type: 'p',
        text: 'Typing without looking at the keyboard feels difficult at first because your eyes naturally search for keys. With regular practice, your fingers begin to find the keys on their own.',
      },
      { type: 'h2', text: 'Build finger memory with drills' },
      {
        type: 'p',
        text: 'Practice short drills that use only one row of keys at a time. For example, type "asdf jkl;" repeatedly, then move on to the top row. Short drills give your hands a clear pattern to remember.',
      },
      { type: 'h2', text: 'Look at the screen, not the keys' },
      {
        type: 'p',
        text: 'Keep your eyes on the text you are copying. If you feel the urge to look down, notice it and return to the home row. Each time you resist looking, your memory gets stronger.',
      },
      { type: 'h2', text: 'Accept a slower start' },
      {
        type: 'p',
        text: 'Your speed will drop when you first stop looking at the keys. This is normal. Focus on correct finger movement, and speed will return as the positions become familiar.',
      },
      { type: 'h2', text: 'Know when you are ready' },
      {
        type: 'p',
        text: 'You are ready to move on when you can type a familiar sentence without looking and make only occasional mistakes. Read the [home row guide](learn:home-row-keys-explained) to strengthen the foundation before adding more keys.',
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'Typing without looking is built with short drills, eyes on the screen, and patience with a slower start. Try a [Simple Typing test](game:simple) once a week to see how your eyes-up typing improves.',
      },
    ],
    cta: {
      heading: 'Ready to test your typing speed?',
      text: 'Keep your eyes on the words and let your fingers find the keys.',
      screen: 'simple',
    },
  },
  {
    slug: 'home-row-keys-explained',
    title: 'Home Row Keys Explained',
    description:
      'Home row keys explained for typists: which letters make up the home row, how to find the bumps on F and J, and how the home row supports touch typing.',
    keywords: ['home row keys', 'home row typing', 'keyboard finger placement', 'touch typing'],
    category: 'touch',
    body: [
      {
        type: 'p',
        text: 'The home row is the middle row of keys on a standard keyboard. It is called the home row because your fingers rest there between keystrokes. Every other key is reached by moving a finger up or down from this row.',
      },
      { type: 'h2', text: 'Which keys make up the home row' },
      {
        type: 'p',
        text: 'On a QWERTY keyboard, the left-hand home keys are A, S, D, and F. The right-hand home keys are J, K, L, and semicolon. The index fingers are placed on F and J.',
      },
      { type: 'h2', text: 'Find your place by touch' },
      {
        type: 'p',
        text: 'Run your index fingers across the keyboard until you feel the small raised bumps on F and J. Once you find them, place the other fingers on the neighboring keys. This gives you a reference point without looking down.',
      },
      { type: 'h2', text: 'Why the home row matters' },
      {
        type: 'ul',
        items: [
          'It keeps your reach short, so your fingers travel less.',
          'It gives every finger a consistent starting point.',
          'It makes it easier to return to a known position after mistakes.',
        ],
      },
      { type: 'h2', text: 'Practice the home row first' },
      {
        type: 'p',
        text: 'Spend a few minutes each day typing only home row keys. When that feels comfortable, add the top and bottom rows. The [finger placement guide](learn:keyboard-finger-placement) shows which finger covers each key.',
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'The home row is the anchor for touch typing. Find the bumps on F and J, keep your fingers resting there, and build from that base with a [timed typing test](game:simple).',
      },
    ],
    cta: {
      heading: 'Start improving your typing skills today.',
      text: 'Begin with the home row and build up to full sentences.',
      screen: 'simple',
    },
  },
];
