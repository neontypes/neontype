import type { LearnArticle } from '../types';

export const ACCURACY_PRACTICE_ARTICLES: LearnArticle[] = [
  {
    slug: 'improve-typing-accuracy',
    title: 'How to Improve Typing Accuracy',
    description:
      'How to improve typing accuracy with clear technique, slower practice, and focused exercises. Fewer typing mistakes lead to faster, cleaner work.',
    keywords: ['typing accuracy', 'improve typing accuracy', 'typing mistakes', 'typing exercises'],
    category: 'accuracy',
    body: [
      {
        type: 'p',
        text: 'Typing accuracy is the share of your keystrokes that are correct. Improving it is one of the fastest ways to get better results, because correct text does not need to be fixed later.',
      },
      { type: 'h2', text: 'Slow down before you speed up' },
      {
        type: 'p',
        text: 'Choose a pace where you rarely make mistakes. Type at that pace for several minutes, then increase slightly. Accuracy usually drops when speed rises too quickly.',
      },
      { type: 'h2', text: 'Use correct finger positions' },
      {
        type: 'p',
        text: 'Many errors come from using the wrong finger. Review the [finger placement guide](learn:keyboard-finger-placement) and make sure each key is typed with its assigned finger, even if this feels slower at first.',
      },
      { type: 'h2', text: 'Practice the hardest letters' },
      {
        type: 'p',
        text: 'Notice which keys you miss most often, then practice short sequences that include them. Repeating a few difficult words is more useful than typing long passages without focus.',
      },
      { type: 'h2', text: 'Pause, check, and continue' },
      {
        type: 'p',
        text: 'When you notice an error, correct it right away if you can. Over time, this habit reduces the number of mistakes that reach the final text. The [common typing mistakes guide](learn:common-typing-mistakes) explains the most frequent causes.',
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'Accuracy improves when you type at a controlled pace, use correct finger positions, and practice the keys you miss. Track your accuracy with a [Simple Typing test](game:simple) and compare results over time.',
      },
    ],
    cta: {
      heading: 'Practice balancing speed and accuracy.',
      text: 'Watch your accuracy percentage update live as you type a timed test.',
      screen: 'simple',
    },
  },
  {
    slug: 'common-typing-mistakes',
    title: 'Common Typing Mistakes and How to Fix Them',
    description:
      'The most common typing mistakes, why they happen, and simple fixes for transposed letters, skipped words, wrong fingers, and rushing.',
    keywords: ['typing mistakes', 'reduce typing mistakes', 'typing accuracy', 'typing errors'],
    category: 'accuracy',
    body: [
      {
        type: 'p',
        text: 'Most typing mistakes follow a few patterns. Once you recognize them, they are much easier to fix.',
      },
      { type: 'h2', text: 'Transposed letters' },
      {
        type: 'p',
        text: 'Typing "teh" instead of "the" happens when two letters swap places. This often means the typing rhythm is too fast. Slow down on common letter pairs and check the word before moving on.',
      },
      { type: 'h2', text: 'Skipped or repeated letters' },
      {
        type: 'p',
        text: 'Skipping a letter or typing one twice usually comes from uneven rhythm. Try to keep each keystroke evenly timed, instead of bursting through a word and then pausing.',
      },
      { type: 'h2', text: 'Wrong finger on a key' },
      {
        type: 'p',
        text: 'Using the wrong finger can reach a key but cause errors on nearby keys. Return to the home row after each key and use the assigned finger. See the [home row guide](learn:home-row-keys-explained) for the reference positions.',
      },
      { type: 'h2', text: 'Rushing at the end of a line' },
      {
        type: 'p',
        text: 'Many people become less accurate when they try to finish a sentence quickly. Keep the same pace for the whole passage, even near the end.',
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'Most mistakes come from rhythm, finger position, and rushing. Fix one pattern at a time and check your progress with a [timed typing test](game:simple).',
      },
    ],
    cta: {
      heading: 'Start improving your typing skills today.',
      text: 'Focus on clean keystrokes in a short test and build from there.',
      screen: 'simple',
    },
  },
  {
    slug: 'free-english-typing-practice',
    title: 'Free English Typing Practice for Beginners',
    description:
      'Free English typing practice for beginners: a simple daily routine with real words and sentences, plus tips for measuring progress.',
    keywords: ['free typing practice', 'English typing practice', 'typing practice for beginners', 'typing exercises'],
    category: 'practice',
    featured: true,
    body: [
      {
        type: 'p',
        text: 'Practice works best when it uses real English words. This guide gives you a simple daily routine you can follow for free, with no sign-up and no special equipment.',
      },
      { type: 'h2', text: 'Step 1: Start with common words' },
      {
        type: 'p',
        text: 'Begin with short, common words such as "the", "and", "work", and "time". Type each word slowly, then type a short sentence that uses them. Familiar words help you focus on the movement of your fingers.',
      },
      { type: 'h2', text: 'Step 2: Move to full sentences' },
      {
        type: 'p',
        text: 'Once short words feel comfortable, practice sentences with punctuation and capital letters. Keep your pace even and correct any errors as you go.',
      },
      { type: 'h2', text: 'Step 3: Test yourself on a timer' },
      {
        type: 'p',
        text: 'Use a [Simple Typing test](game:simple) once or twice a week. Timed tests show your WPM and accuracy, which help you decide whether to slow down or practice a new skill. For the speed measure, read [What Is WPM in Typing?](learn:what-is-wpm).',
      },
      { type: 'h2', text: 'A sample daily routine' },
      {
        type: 'ol',
        items: [
          'Warm up with 2 minutes of common words.',
          'Type 5 minutes of sentences at a comfortable pace.',
          'Finish with a short timed test and note your results.',
        ],
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'Free English typing practice is most effective when you use a short daily routine, real words, and regular measurement. For a more playful option, try the [Space Shooter](game:shooter) mode, where you type falling words to destroy them.',
      },
    ],
    cta: {
      heading: 'Ready to test your typing speed?',
      text: 'Start with a timed test and use the results to plan tomorrow\'s practice.',
      screen: 'simple',
    },
  },
];
