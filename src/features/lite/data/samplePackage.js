import { PACKAGE_SCHEMA_VERSION } from '../schema/mmmaapPackage.js';

/**
 * Built-in zero-backend demo lesson package so reviewers and students can
 * immediately preview the 6-phase MMMAAP runner without a running server.
 */
export const DEMO_MMMAAP_PACKAGE = {
  schemaVersion: PACKAGE_SCHEMA_VERSION,
  packageId: 'demo-neuroplasticity-101',
  version: 1,
  title: 'Foundations of Active Recall & Neuroplasticity',
  subtitle: 'Built-in Demo Module (No Backend Required)',
  isDemo: true,
  dropboxUrl: null,
  telemetryRecipients: [],
  concepts: [
    {
      id: 'c-encoding',
      title: 'Encoding vs. Retrieval',
      summary: 'Re-reading builds familiarity, while active retrieval strengthens neural pathways.',
      prerequisites: [],
      sourceSlideNumbers: [2, 3],
    },
    {
      id: 'c-spacing',
      title: 'Spaced Practice',
      summary: 'Distributing practice over time counters forgetting and boosts long-term retention.',
      prerequisites: ['c-encoding'],
      sourceSlideNumbers: [4, 5],
    },
  ],
  activities: [
    {
      id: 'a-1-mot',
      conceptId: 'c-encoding',
      phase: 'motivational',
      title: 'Why Study Smarter, Not Longer?',
      prompt:
        'Imagine preparing for a midterm with only 3 hours available. Most students spend that time highlighting notes—yet recall under exam pressure often fails. Which outcome matters most to you right now?',
      type: 'choice',
      options: [
        { id: 'o1', label: 'Feeling confident when facing unfamiliar exam questions' },
        { id: 'o2', label: 'Reducing study hours while remembering more long-term' },
        { id: 'o3', label: 'Connecting lecture concepts to real-world lab or career skills' },
      ],
    },
    {
      id: 'a-2-ms',
      conceptId: 'c-encoding',
      phase: 'multi_sensory',
      title: 'Visualizing the Retrieval Path',
      prompt:
        'Think of memory like a forest trail: re-reading is looking at a map of the trail, while active recall is actually walking it. Each time you retrieve an idea without peeking, the path becomes clearer and faster to follow.',
      type: 'info',
      callouts: [
        'Passive review (highlighting) = short-term familiarity.',
        'Active retrieval (self-quizzing) = durable synaptic strengthening.',
      ],
    },
    {
      id: 'a-3-mean',
      conceptId: 'c-encoding',
      phase: 'meaningful',
      title: 'Connect to Your Own Course',
      prompt:
        'In one or two sentences, name a topic from your current semester where you thought you understood the slides, only to get stuck during a quiz or assignment.',
      type: 'reflection',
      placeholder: 'Example: I recognized the Krebs cycle diagram, but could not redraw the steps from memory...',
    },
    {
      id: 'a-4-act',
      conceptId: 'c-spacing',
      phase: 'active',
      title: 'Quick Check: Best Study Strategy',
      prompt:
        'You have 60 minutes to prepare for Friday’s lecture quiz. Which plan produces the strongest retention according to spaced retrieval research?',
      type: 'quiz',
      options: [
        { id: 'q1', label: 'Read the slide deck 4 times straight through on Thursday night.' },
        { id: 'q2', label: 'Do three 20-minute self-quiz sessions spread across Tuesday, Wednesday, and Thursday.' },
        { id: 'q3', label: 'Highlight every key term in two colors during a single 60-minute block.' },
      ],
      correctOptionId: 'q2',
      hint: 'Compare passive familiarity (re-reading/highlighting) against effortful retrieval spaced over multiple days.',
      explanation:
        'Spaced retrieval sessions force your brain to reconstruct the concept each day, strengthening long-term memory traces far more effectively than massed re-reading.',
    },
    {
      id: 'a-5-assess',
      conceptId: 'c-spacing',
      phase: 'assessment',
      title: 'Confidence Calibration',
      prompt:
        'Before wrapping up, how confident are you that you could explain the difference between familiarity and retrieval mastery to a classmate?',
      type: 'scale',
      minLabel: '1 — Still unsure',
      maxLabel: '5 — Ready to teach it',
    },
    {
      id: 'a-6-plan',
      conceptId: 'c-spacing',
      phase: 'action_plan',
      title: 'Your Next 24-Hour Action Plan',
      prompt:
        'Pick one concrete habit you will try before your next class. This stays entirely on your device unless you choose to export an encrypted log.',
      type: 'reflection',
      placeholder: 'Example: After dinner tomorrow, close my laptop and write 3 key concepts from today’s lecture from memory...',
    },
  ],
};
