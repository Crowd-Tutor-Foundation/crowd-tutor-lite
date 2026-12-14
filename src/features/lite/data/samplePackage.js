import { PACKAGE_SCHEMA_VERSION } from '../schema/mmmaapPackage.js';

/**
 * Canonical MMMAAP demo lesson showcasing all 6 pedagogical modes from
 * docs/mmmaap_framework.md:
 *   M1 Multisensory -> M2 Motivational -> M3 Meaningful (Etymology & Lineage)
 *   -> A1 Active (Two-Phase Encoding + Speed Drill) -> A2 Applied (Mastery Ladder)
 *   -> P1 Peer (Transactive Build-On & Rubric)
 */
export const DEMO_MMMAAP_PACKAGE = {
  schemaVersion: PACKAGE_SCHEMA_VERSION,
  packageId: 'demo-neuroplasticity-mmmaap',
  version: 2,
  title: 'Memory, Etymology & the Science of Active Recall',
  subtitle: 'Canonical MMMAAP Demo (No Backend Required)',
  isDemo: true,
  dropboxUrl: null,
  telemetryRecipients: [],
  concepts: [
    {
      id: 'c-plasticity',
      title: 'Neuroplasticity & Retrieval',
      summary: 'Synapses physically remodel when learners actively retrieve ideas rather than passively re-read them.',
      prerequisites: [],
      sourceSlideNumbers: [1, 2, 3],
    },
    {
      id: 'c-spacing',
      title: 'Spaced Practice & Forgetting Curve',
      summary: 'Distributing retrieval right before forgetting flattens decay and accelerates durable fluency.',
      prerequisites: ['c-plasticity'],
      sourceSlideNumbers: [4, 5],
    },
  ],
  activities: [
    {
      id: 'm1-multisensory',
      conceptId: 'c-plasticity',
      phase: 'multisensory',
      title: 'M1 · Dual-Coding: The Forest Trail Model',
      prompt:
        'Imagine two ways to learn a forest trail: staring at a laminated map (passive re-reading) versus actually walking the trail from memory (active retrieval). Each walk clears brush, widens the path, and reduces the effort needed next time.',
      type: 'info',
      callouts: [
        'Spatial Cue: Re-reading = looking at the map (fluency illusion).',
        'Motor/Action Cue: Self-quizzing = walking the trail (physical synaptic remodeling).',
        'Structural Link: More spaced walks → faster, lower-effort recall under exam stress.',
      ],
    },
    {
      id: 'm2-motivational',
      conceptId: 'c-plasticity',
      phase: 'motivational',
      title: 'M2 · The Paradox of Studying Harder',
      prompt:
        'In a classic experiment, students who read a passage 4 times felt MORE confident than students who read it once and took 3 quick self-tests—yet the self-testers crushed the delayed exam a week later. Why does our gut instinct get studying backwards?',
      type: 'choice',
      options: [
        { id: 'o1', label: 'Smooth re-reading creates a false sense of mastery ("fluency illusion").' },
        { id: 'o2', label: 'Exams intentionally hide words that were highlighted.' },
        { id: 'o3', label: 'Brain memory only activates when studying happens past midnight.' },
      ],
    },
    {
      id: 'm3-meaningful',
      conceptId: 'c-plasticity',
      phase: 'meaningful',
      title: 'M3 · Etymology, History & Discovery Lineage',
      prompt:
        'Before drilling facts, root the concept in where the word and discovery actually came from. These historical hooks act as durable retrieval anchors.',
      type: 'meaningful',
      etymology:
        '“Neuroplasticity” joins Greek neuron (“sinew, fiber, nerve”) + plastikos (“capable of being molded or shaped”) — literally “a moldable nerve network.” “Mnemonic” comes from Mnemosyne, the Greek personification of memory.',
      discoveryLineage:
        'In 1885, Hermann Ebbinghaus memorized nonsense syllables alone in his room to map the first empirical “Forgetting Curve.” Decades later, psychologists Henry Roediger & Jeffrey Karpicke (2006) showed that testing wasn’t just a thermometer measuring memory—it was the furnace forging it.',
      analogicalBridge:
        'Just like physiotherapy rebuilds a hip joint through progressive reps and rest, spacing retrieval rebuilds a concept right as it starts to fade—turning fragile familiarity into lasting fluency.',
    },
    {
      id: 'a1-active',
      conceptId: 'c-spacing',
      phase: 'active',
      title: 'A1 · Two-Phase Cognitive Engine',
      prompt:
        'Phase 1 builds the mental model slowly; Phase 2 turns it into fast, automatic recall with diagnostic misconception feedback.',
      type: 'active_dual_phase',
      phase1: {
        mnemonicKey: 'R-E-S: Read once → Explain in your own words → Space your self-tests.',
        bridge:
          'Link Ebbinghaus (1885) + moldable trails (plastikos): every time you retrieve right before forgetting, you widen the neural path.',
        selfExplainPrompt:
          'In 1–2 sentences, explain in your own words why struggling slightly during a self-quiz helps more than effortlessly re-reading a slide.',
        placeholder: 'Example: Struggling forces my brain to reconstruct the pathway instead of relying on surface recognition...',
        gateLabel: 'I’ve Encoded This Mental Model → Start Rapid Recall',
      },
      phase2: {
        items: [
          {
            id: 'sd-1',
            question: 'What does the Greek root “plastikos” in neuroplasticity literally signify?',
            options: [
              { id: 'a', label: 'Rigid and fixed permanently after childhood' },
              { id: 'b', label: 'Capable of being molded or reshaped' },
              { id: 'c', label: 'Made of artificial synthetic polymers' },
            ],
            correctOptionId: 'b',
            feedbackByOptionId: {
              a: 'Misconception: Adult brains remain adaptable—fixedness is the opposite of plastikos.',
              b: 'Correct! Plastikos means moldable, matching how synapses strengthen through retrieval.',
              c: 'Watch the false cognate: modern “plastic” borrowed the Greek word for moldable, not chemical polymers.',
            },
          },
          {
            id: 'sd-2',
            question: 'Who mapped the first empirical “Forgetting Curve” in 1885?',
            options: [
              { id: 'a', label: 'Hermann Ebbinghaus' },
              { id: 'b', label: 'Isaac Newton' },
              { id: 'c', label: 'Ernő Rubik' },
            ],
            correctOptionId: 'a',
            feedbackByOptionId: {
              a: 'Correct! Ebbinghaus pioneered experimental memory measurement using nonsense syllables.',
              b: 'Misconception: Newton worked on optics, motion, and calculus—not experimental memory curves.',
              c: 'Incorrect: Ernő Rubik invented the 3D spatial puzzle cube in 1974.',
            },
          },
          {
            id: 'sd-3',
            question: 'Why does re-reading feel productive even when delayed recall is weak?',
            options: [
              { id: 'a', label: 'Fluency illusion: surface recognition mimics deep retrieval mastery' },
              { id: 'b', label: 'Re-reading erases short-term working memory capacity' },
              { id: 'c', label: 'Visual reading bypasses the brain entirely' },
            ],
            correctOptionId: 'a',
            feedbackByOptionId: {
              a: 'Correct! Seeing familiar words feels easy now, hiding the gap until exam retrieval.',
              b: 'Misconception: Re-reading does not erase memory—it simply fails to exercise reconstruction pathways.',
              c: 'Incorrect: Visual reading engages language/occipital networks; it just lacks retrieval effort.',
            },
          },
        ],
      },
    },
    {
      id: 'a2-applied',
      conceptId: 'c-spacing',
      phase: 'applied',
      title: 'A2 · Applied Mastery Ladder',
      prompt:
        'Start at the Medium practitioner benchmark. If you want scaffolding, drop into the 3 Easy micro-steps anytime; once ready, unlock the Hard multi-constraint capstone.',
      type: 'applied_ladder',
      easy: {
        title: 'Easy Scaffolding · 3 Decomposed Micro-Steps',
        steps: [
          {
            label: '1. Focal Anchor',
            prompt: 'Spot the failure mode: Which study habit creates confidence without recall?',
            hint: 'Think of the activity that feels smoothest and requires zero memory search.',
          },
          {
            label: '2. Boundary Condition',
            prompt: 'How many total minutes are available, and when is the assessment?',
            hint: 'Spaced practice needs intervals between attempts—even 24 hours makes a big difference.',
          },
          {
            label: '3. Connect the Bridge',
            prompt: 'Replace one re-reading block with a closed-book self-quiz + diagnostic check.',
            hint: 'Follow the R-E-S mnemonic: Read once → Explain → Space tests.',
          },
        ],
      },
      medium: {
        title: 'Medium Benchmark · Authentic Study Redesign',
        scenario:
          'A first-year biology student spends 4 straight hours highlighting lecture PDFs the night before a midterm and consistently scores 62%. You have 3 days before the next quiz (90 minutes total budget). Which redesign applies both meaningful roots and rapid retrieval?',
        options: [
          {
            id: 'm1',
            label: 'Day 1 (30m): Map term etymologies & explain aloud. Day 2 (30m): Closed-book speed drill + fix misconceptions. Day 3 (30m): Interleaved mock quiz.',
          },
          {
            id: 'm2',
            label: 'Combine all 90 minutes into one focused highlighting session the morning of the quiz.',
          },
          {
            id: 'm3',
            label: 'Skip etymology and memorize isolated flashcards once on Day 1 with no review.',
          },
        ],
        correctOptionId: 'm1',
        optimalFeedback:
          'Strong redesign: Day 1 builds semantic/etymological hooks (M3 + Phase 1), while Days 2–3 convert them into durable automaticity via spaced retrieval (Phase 2).',
        suboptimalFeedback:
          'Not optimal: Massed highlighting creates a fluency illusion, and one-shot isolated flashcards decay rapidly along Ebbinghaus’s forgetting curve.',
      },
      hard: {
        title: 'Hard Capstone · Multi-Constraint Crisis Synthesis',
        scenario:
          'You are mentoring 250 students in an introductory course with 50% less TA support, no extra lecture hours, and a diverse mix of prior knowledge. Draft a 2–3 sentence intervention blueprint balancing narrative meaning (M3) with rapid retrieval (A1).',
        placeholder: 'Propose your scalable intervention design...',
        rubric: [
          'Includes etymological or historical narrative grounding before drilling.',
          'Uses spaced, low-stakes retrieval with misconception feedback.',
          'Scales across 250 students without requiring 1-on-1 TA grading.',
        ],
      },
    },
    {
      id: 'p1-peer',
      conceptId: 'c-plasticity',
      phase: 'peer',
      title: 'P1 · Peer Commons & Invitation Leaf',
      prompt:
        'Deepen your mastery by preparing a short “build-on” explanation a classmate could use—applying the Protégé Effect. (Stored strictly on your device in Lite mode.)',
      type: 'peer_commons',
      rubric: [
        'Uses a clear everyday analogy or etymological root.',
        'Identifies one common misconception to watch out for.',
        'Suggests one concrete retrieval practice step.',
      ],
      placeholder:
        'Draft a 2–3 sentence Invitation Leaf tip for a classmate preparing for this week’s quiz...',
    },
  ],
};
