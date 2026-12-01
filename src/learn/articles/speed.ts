import type { LearnArticle } from '../types';

export const SPEED_ARTICLES: LearnArticle[] = [
  {
    slug: 'how-to-type-faster',
    title: 'How to Type Faster: Complete Beginner\'s Guide',
    description:
      'A practical beginner\'s guide to typing faster. Learn the habits, drills, and practice routine that improve typing speed without sacrificing accuracy.',
    keywords: ['how to type faster', 'improve typing speed', 'typing speed', 'beginner typing'],
    category: 'speed',
    featured: true,
    body: [
      {
        type: 'p',
        text: 'Typing faster is less about pushing your fingers harder and more about removing hesitation. Most people slow down because they look for each key, stop to correct small errors, or type words they have not practiced. This guide walks through the steps that help most beginners.',
      },
      { type: 'h2', text: 'Start with accuracy, then add speed' },
      {
        type: 'p',
        text: 'Speed comes from muscle memory, and muscle memory only forms when you repeat the correct movement. If you type fast but sloppy, you practice mistakes. Aim for clean words first. Speed will rise on its own as the movements become automatic.',
      },
      { type: 'h2', text: 'Practice with short, daily sessions' },
      {
        type: 'p',
        text: 'Ten focused minutes a day usually beats one long session each week. Use a routine like this:',
      },
      {
        type: 'ol',
        items: [
          'Warm up with 1 minute on the home row keys.',
          'Type a short passage at a comfortable pace for 5 minutes.',
          'Finish with a timed test and write down your result.',
        ],
      },
      { type: 'h2', text: 'Expand your vocabulary of letter pairs' },
      {
        type: 'p',
        text: 'Common letter pairs such as "th", "er", "in", and "st" appear in many English words. Practicing these combinations builds rhythm. Try the [English typing practice](learn:free-english-typing-practice) exercises to work with real sentences.',
      },
      { type: 'h2', text: 'Measure your progress honestly' },
      {
        type: 'p',
        text: 'Track both speed and accuracy. A rising speed with falling accuracy means you are rushing. A stable accuracy with rising speed means your technique is improving. The [WPM guide](learn:what-is-wpm) explains how to read those numbers.',
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'Learning to type faster is a steady process: accuracy first, short daily practice, and regular measurement. Try a [Simple Typing test](game:simple) now to get your first baseline.',
      },
    ],
    cta: {
      heading: 'Ready to test your typing speed?',
      text: 'Run a timed Simple Typing test and see your current WPM and accuracy.',
      screen: 'simple',
    },
  },
  {
    slug: 'what-is-wpm',
    title: 'What Is WPM in Typing?',
    description:
      'WPM means words per minute. Learn how typing WPM is calculated, why the standard is five characters per word, and how to read your results.',
    keywords: ['WPM meaning', 'words per minute', 'what is WPM', 'typing WPM'],
    category: 'speed',
    body: [
      {
        type: 'p',
        text: 'WPM stands for words per minute. It is the most common way to describe typing speed. In typing tests, WPM tells you how many words you can type correctly in one minute.',
      },
      { type: 'h2', text: 'How WPM is calculated' },
      {
        type: 'p',
        text: 'Typing tests use a standard word length of five characters, including spaces and punctuation. The basic formula is:',
      },
      {
        type: 'ul',
        items: [
          'Count the correctly typed characters.',
          'Divide that number by 5 to get "words".',
          'Divide by the number of minutes you typed.',
        ],
      },
      {
        type: 'p',
        text: 'For example, 300 correct characters in one minute equals 60 WPM. NEONTYPE uses this method for its Simple Typing and Space Shooter results.',
      },
      { type: 'h2', text: 'Gross WPM and net WPM' },
      {
        type: 'p',
        text: 'Gross WPM counts every key you pressed, including mistakes. Net WPM subtracts errors. Net WPM is the more useful number because it shows how much correct text you produced.',
      },
      { type: 'h2', text: 'Why WPM alone is not enough' },
      {
        type: 'p',
        text: 'A high WPM with many errors is not a good result if your text needs correcting. Always read WPM together with [accuracy](learn:improve-typing-accuracy), and compare results from the same kind of test. For context on what to aim for, see [What Is a Good Typing Speed?](learn:what-is-a-good-typing-speed).',
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'WPM is a simple, standard measure of typing speed. Use it to track your own progress over time rather than to judge yourself against others. You can check your number in a [Simple Typing test](game:simple).',
      },
    ],
    cta: {
      heading: 'Practice what you have learned with NEONTYPE.',
      text: 'Take a timed test and watch your WPM update live as you type.',
      screen: 'simple',
    },
  },
  {
    slug: 'what-is-a-good-typing-speed',
    title: 'What Is a Good Typing Speed?',
    description:
      'There is no single correct typing speed. Learn what a good typing speed means for everyday work, how to set a realistic goal, and how to measure your own progress.',
    keywords: ['typing speed', 'good typing speed', 'typing speed test', 'words per minute'],
    category: 'speed',
    body: [
      {
        type: 'p',
        text: 'People often ask what a good typing speed is. The honest answer is that it depends on what you type, how long you type, and how accurate you need to be. Instead of comparing yourself with a single number, set a goal based on your own needs.',
      },
      { type: 'h2', text: 'Consider your purpose' },
      {
        type: 'ul',
        items: [
          'Everyday messages and browsing: comfortable speed matters more than peak speed.',
          'Office and writing work: steady speed with high accuracy saves time on corrections.',
          'Data entry or transcription: consistent accuracy is usually the main requirement.',
        ],
      },
      { type: 'h2', text: 'Use your own history as the benchmark' },
      {
        type: 'p',
        text: 'Take the same type of test several times over a week. Your average is a better starting point than any single result. Then aim to improve by a small, realistic amount each month.',
      },
      { type: 'h2', text: 'Keep accuracy in the picture' },
      {
        type: 'p',
        text: 'A fast result with many mistakes is not a strong result. Look at both speed and accuracy, and read the [typing speed vs accuracy guide](learn:typing-speed-vs-accuracy) for more on balancing them.',
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'A good typing speed is one that meets your goals with accurate text. Measure yourself regularly with a [timed typing test](game:simple) and focus on steady improvement.',
      },
    ],
    cta: {
      heading: 'Start improving your typing skills today.',
      text: 'Set a baseline with a short timed test, then try again next week.',
      screen: 'simple',
    },
  },
  {
    slug: 'how-to-calculate-typing-speed',
    title: 'How to Calculate Typing Speed',
    description:
      'Step-by-step instructions for calculating your typing speed in words per minute, with worked examples and a simple way to check your results.',
    keywords: ['typing speed calculator', 'calculate WPM', 'typing speed formula', 'words per minute'],
    category: 'speed',
    body: [
      {
        type: 'p',
        text: 'You do not need a special tool to calculate your typing speed. With a timer, a passage of text, and a few minutes of arithmetic, you can measure your own WPM accurately.',
      },
      { type: 'h2', text: 'Step 1: Time a fixed passage' },
      {
        type: 'p',
        text: 'Choose a passage you have not seen before and time yourself. One or two minutes gives a useful result. Stop the timer exactly when you finish typing.',
      },
      { type: 'h2', text: 'Step 2: Count correct characters' },
      {
        type: 'p',
        text: 'Count every character you typed correctly, including spaces. Do not count characters you had to delete, and do not count characters that remain wrong.',
      },
      { type: 'h2', text: 'Step 3: Apply the formula' },
      {
        type: 'ul',
        items: [
          'Divide the correct characters by 5.',
          'Divide that result by the minutes you typed.',
          'Round the answer to a whole number.',
        ],
      },
      {
        type: 'p',
        text: 'Example: 450 correct characters in 1.5 minutes gives 450 / 5 = 90 words, then 90 / 1.5 = 60 WPM.',
      },
      { type: 'h2', text: 'Check your result' },
      {
        type: 'p',
        text: 'Repeat the same passage later. If the result is similar, your measurement method is consistent. For a faster check, use the [Simple Typing test](game:simple), which calculates WPM and accuracy for you. Learn more about the measure in [What Is WPM in Typing?](learn:what-is-wpm).',
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'Calculating your typing speed takes a few steps: time a passage, count correct characters, divide by five, then divide by minutes. Repeating the measurement is the best way to see real progress.',
      },
    ],
    cta: {
      heading: 'Ready to test your typing speed?',
      text: 'Let NEONTYPE do the math while you focus on typing.',
      screen: 'simple',
    },
  },
  {
    slug: 'typing-speed-vs-accuracy',
    title: 'Typing Speed vs Typing Accuracy: Which Matters More?',
    description:
      'Typing speed and typing accuracy both matter. Learn how they affect each other, how to balance them, and which one to practice first.',
    keywords: ['typing speed vs accuracy', 'typing accuracy', 'typing speed', 'typing mistakes'],
    category: 'speed',
    body: [
      {
        type: 'p',
        text: 'Speed and accuracy are the two main measures of typing skill. They are linked: each mistake usually costs time, either to correct it or to stop and check the text. Understanding that link helps you decide what to practice.',
      },
      { type: 'h2', text: 'How the two affect each other' },
      {
        type: 'p',
        text: 'When you type quickly and make errors, you spend time fixing them. When you type carefully, you may be slower at first but waste less time. The best result is usually the one with the most correct text per minute.',
      },
      { type: 'h2', text: 'A simple rule for practice' },
      {
        type: 'ol',
        items: [
          'Begin each session by typing slowly enough to be accurate.',
          'Increase speed only when your accuracy stays steady.',
          'If accuracy drops, return to a slower pace for a few rounds.',
        ],
      },
      { type: 'h2', text: 'Reading your results' },
      {
        type: 'p',
        text: 'A high WPM with low accuracy suggests you are rushing. High accuracy with a low WPM suggests your technique is solid and speed is the next step. Both patterns are useful information, and the [accuracy guide](learn:improve-typing-accuracy) offers specific exercises.',
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'Accuracy comes first, and speed follows as your movements become automatic. Use a [timed test](game:simple) to see both numbers side by side and track how they change.',
      },
    ],
    cta: {
      heading: 'Practice balancing speed and accuracy.',
      text: 'Try a timed test and watch both your WPM and accuracy update as you type.',
      screen: 'simple',
    },
  },
];
