/**
 * Generalizable Dialectical Behavior Therapy (DBT) Skills Practice Course.
 * Zero-PII, audio-first, non-judgmental everyday practice across:
 *   1. Why Acceptance + Change? (micro origin vignette)
 *   2. Mindfulness (Wise Mind)
 *   3. Distress Tolerance (STOP, TIPP & Urge Surfing)
 *   4. Emotion Regulation (Check the Facts & Opposite Action)
 *   5. Interpersonal Effectiveness (DEAR MAN)
 */

export const DBT_SKILLS_DEMO = {
  schemaVersion: '2.1.0',
  locale: 'en-CA',
  targetAge: 'Young adult & adult learners (16+)',
  contentRating: 'PG',
  contentWarnings: [
    'Situations involving emotional overwhelm, conflict, and urge management (skills-based, educational)',
  ],
  packageId: 'dbt-skills-practice-demo',
  version: 1,
  title: 'DBT Skills Practice: Acceptance & Change in Everyday Moments',
  overviewTrailer: {
    headline: 'Survive the hardest 5 minutes without making tomorrow harder.',
    hookQuestion:
      'What do you do when your chest is tight, an urge hits hard, and pure willpower feels useless?',
    teaserBeats: [
      'Why pairing radical acceptance with practical skills changed mental-health care.',
      'Practice Wise Mind, STOP, TIPP, Check the Facts, and DEAR MAN in real-life moments.',
      'Zero login, zero judgment, and gentle step-down support whenever a scenario feels tough.',
    ],
  },
  concepts: [
    {
      id: 'micro-dbt-dialectic',
      title: 'Why Acceptance + Change?',
      tier: 'micro',
      summary: 'How pairing validation with practical skills breaks the shame-and-avoidance cycle.',
      prerequisites: [],
    },
    {
      id: 'dbt-mindfulness',
      title: 'Mindfulness: Finding Wise Mind',
      tier: 'core',
      summary: 'Noticing Emotion Mind vs. Reasonable Mind in high-stress moments.',
      prerequisites: ['micro-dbt-dialectic'],
    },
    {
      id: 'dbt-distress-tolerance',
      title: 'Distress Tolerance: STOP, TIPP & Urge Surfing',
      tier: 'core',
      summary: 'Lowering body alarm fast and riding out urges without making things worse.',
      prerequisites: ['dbt-mindfulness'],
    },
    {
      id: 'dbt-emotion-regulation',
      title: 'Emotion Regulation: Check the Facts',
      tier: 'core',
      summary: 'Separating observed facts from shame spirals and choosing Opposite Action.',
      prerequisites: ['dbt-mindfulness'],
    },
    {
      id: 'dbt-interpersonal',
      title: 'Interpersonal Effectiveness: DEAR MAN',
      tier: 'core',
      summary: 'Asking for what you need clearly while keeping self-respect intact.',
      prerequisites: ['dbt-distress-tolerance', 'dbt-emotion-regulation'],
    },
  ],
  activities: [
    // 1. MICRO ORIGIN VIGNETTE
    {
      id: 'dbt-origin-m1',
      conceptId: 'micro-dbt-dialectic',
      phase: 'meaningful',
      type: 'choice',
      epistemicStatus: 'confirmed',
      title: 'When "Just Think Differently" Fails',
      coldOpen:
        'In the late 1970s, a clinical researcher who had survived severe emotional crises herself noticed a painful pattern: telling overwhelmed people to "just change their thoughts" often made them feel blamed and invalidated.',
      storyAndEvidence:
        'Dr. Marsha Linehan realized people needed two seemingly opposite truths held together (a dialectic): "You are doing the best you can right now" AND "You can learn new skills to survive and build a life worth living."',
      prompt: 'Why did pairing acceptance with change work where pure "just fix your thinking" failed?',
      options: [
        {
          id: 'a',
          label: 'People can only practice new skills when they feel understood rather than blamed.',
        },
        {
          id: 'b',
          label: 'Acceptance means giving up on change completely.',
        },
        {
          id: 'c',
          label: 'Skills only work after all painful emotions disappear.',
        },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Exactly. Validation lowers defensiveness so you actually have the bandwidth to try a skill.',
        b: 'Not quite—acceptance means acknowledging reality as it is right now *so* you can take your next effective step.',
        c: 'Actually, DBT skills are built specifically for moments when painful emotions are still loud.',
      },
    },
    {
      id: 'dbt-origin-a1',
      conceptId: 'micro-dbt-dialectic',
      phase: 'active',
      type: 'quiz',
      epistemicStatus: 'confirmed',
      title: 'Holding Both Truths',
      prompt: 'Which statement best captures a "dialectical" stance during a hard week?',
      options: [
        {
          id: 'a',
          label: '"This week is genuinely hard, AND I can still take one small step to protect tomorrow."',
        },
        {
          id: 'b',
          label: '"If I feel overwhelmed, I must be failing."',
        },
        {
          id: 'c',
          label: '"Everything is fine—I just need to ignore how I feel."',
        },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Confirmed. Holding pain and capability side-by-side is the core of DBT.',
        b: 'Feeling overwhelmed is a human alarm signal, not a moral failure. Try the "AND" statement.',
        c: 'Ignoring feelings usually makes them louder later. DBT pairs honest noticing with action.',
      },
    },

    // 2. MINDFULNESS: WISE MIND
    {
      id: 'dbt-mindfulness-m1',
      conceptId: 'dbt-mindfulness',
      phase: 'meaningful',
      type: 'choice',
      epistemicStatus: 'confirmed',
      title: 'Waiting-Room Alarm',
      coldOpen:
        'You have been waiting 45 minutes at a busy office. Your chest is tight, your jaw is clenched, and a voice in your head says: "They are ignoring me on purpose—walk out right now."',
      prompt: 'Which state of mind is driving the urge to storm out?',
      options: [
        {
          id: 'a',
          label: 'Emotion Mind — hot urgency and hurt are steering the wheel.',
        },
        {
          id: 'b',
          label: 'Reasonable Mind — cool, detached logic without any feeling.',
        },
        {
          id: 'c',
          label: 'Wise Mind — balanced awareness of both your feelings and your goal.',
        },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Right. Wanting to walk out makes sense when you feel disrespected, and naming it as Emotion Mind gives you a 3-second pause.',
        b: 'Reasonable Mind would focus purely on appointment schedules and policies—here, hurt and anger are in charge.',
        c: 'Wise Mind notices the anger *and* remembers why you came today before deciding what to do.',
      },
    },
    {
      id: 'dbt-mindfulness-a1',
      conceptId: 'dbt-mindfulness',
      phase: 'active',
      type: 'rapid_match',
      epistemicStatus: 'confirmed',
      title: 'Match the Three States of Mind',
      prompt: 'Pair each inner voice with the DBT state of mind it reflects.',
      pairs: [
        {
          id: 'p1',
          left: '"I am furious—slam the door right now!"',
          right: 'Emotion Mind',
        },
        {
          id: 'p2',
          left: '"Statistically, delays average 38 minutes; feelings are irrelevant."',
          right: 'Reasonable Mind',
        },
        {
          id: 'p3',
          left: '"I feel exhausted and angry, AND waiting 10 more minutes protects my housing form."',
          right: 'Wise Mind',
        },
      ],
    },

    // 3. DISTRESS TOLERANCE: STOP & TIPP / URGE SURFING
    {
      id: 'dbt-distress-m1',
      conceptId: 'dbt-distress-tolerance',
      phase: 'meaningful',
      type: 'choice',
      epistemicStatus: 'confirmed',
      title: 'The 90-Second Craving Wave',
      coldOpen:
        'A sudden argument leaves your heart pounding. Walking past an old corner, a familiar urge hits: "Just numb this out for tonight. Who cares about tomorrow?"',
      prompt: 'You have 60 seconds before you act. What is the first move in the DBT STOP skill?',
      options: [
        {
          id: 'a',
          label: 'Stop — freeze for 3 seconds, do not react yet, and take one step back.',
        },
        {
          id: 'b',
          label: 'Argue with yourself for 20 minutes about why you should not feel this urge.',
        },
        {
          id: 'c',
          label: 'Make a major life decision immediately while your pulse is racing.',
        },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Yes. S-T-O-P stands for Stop, Take a step back, Observe, Proceed mindfully. Buying 3 seconds breaks automatic pilot.',
        b: 'Fighting an urge head-on while your nervous system is spiked is exhausting. Pausing your body first works better.',
        c: 'High adrenaline narrows tunnel vision—waiting just 60 seconds lets your prefrontal cortex come back online.',
      },
    },
    {
      id: 'dbt-distress-m3',
      conceptId: 'dbt-distress-tolerance',
      phase: 'multisensory',
      type: 'info',
      epistemicStatus: 'confirmed',
      title: '60-Second TIPP Body Reset',
      narrationText:
        'When your body alarm is at a 9 out of 10, words are hard. Try TIPP right now: splash cool water on your face (Temperature), do 30 seconds of brisk stairs or jumping jacks (Intense exercise), lengthen your exhale to 6 seconds (Paced breathing), and unclench your shoulders on the out-breath (Paired muscle relaxation).',
      prompt: 'Follow these four physical resets whenever your distress feels too loud for thinking:',
      callouts: [
        'T — Temperature: Cool water on your face or wrists triggers the mammalian dive reflex, slowing heart rate.',
        'I — Intense Movement: 30–60 seconds of brisk walking or wall push-ups burns off adrenaline.',
        'P — Paced Breathing: Breathe in for 4 seconds, breathe out slowly for 6 seconds.',
        'P — Paired Relaxation: Tense your shoulders on the inhale, let them drop heavy on the exhale.',
      ],
    },
    {
      id: 'dbt-distress-a2',
      conceptId: 'dbt-distress-tolerance',
      phase: 'applied',
      type: 'scaffold_tree',
      epistemicStatus: 'confirmed',
      title: 'Surviving a Spike Without Adding Harm',
      prompt: 'Your chest is tight and an urge to lash out or use is peaking. Which skill lowers the physical alarm fastest?',
      rootQuestion: {
        id: 'dbt-dt-root',
        prompt: 'Your nervous system is at 9/10 alarm. What works fastest before trying to talk things out?',
        options: [
          { id: 'a', label: 'Use TIPP (cool water + 6-second slow exhales) to drop body arousal first.' },
          { id: 'b', label: 'Send an angry text immediately so the other person knows how hurt you are.' },
        ],
        correctOptionId: 'a',
        feedbackCorrect: 'Spot on. Lowering physical arousal first keeps you from saying or doing something you have to clean up tomorrow.',
        feedbackIncorrect: 'When alarm is at 9/10, texting right away often escalates the crisis. Let’s step down to a quick body check.',
        children: {
          b: {
            id: 'dbt-dt-child',
            prompt: 'Quick reset: when your heart rate is pounding at 9/10, can your brain easily plan a calm conversation?',
            options: [
              { id: 'a', label: 'No — cool the body down first (TIPP), then decide.' },
              { id: 'b', label: 'Yes — anger makes complex decisions clearer.' },
            ],
            correctOptionId: 'a',
            feedbackCorrect: 'Exactly. Cool the body first, then return to the main decision.',
            feedbackIncorrect: 'High adrenaline actually narrows focus to fight-or-flight. Cooling the body first opens options back up.',
          },
        },
      },
    },

    // 4. EMOTION REGULATION: CHECK THE FACTS
    {
      id: 'dbt-er-m1',
      conceptId: 'dbt-emotion-regulation',
      phase: 'meaningful',
      type: 'choice',
      epistemicStatus: 'confirmed',
      title: 'Spotting the Shame Spiral',
      coldOpen:
        'You missed a morning call by 15 minutes. Immediately, a familiar thought lands: "I ruined everything. They are going to drop me—there is no point calling back."',
      prompt: 'Using DBT "Check the Facts", what is the difference between the event and the assumption?',
      options: [
        {
          id: 'a',
          label: 'Fact: I missed the call by 15 minutes. Assumption: "I ruined everything and will be dropped."',
        },
        {
          id: 'b',
          label: 'Both statements are guaranteed facts because they feel true right now.',
        },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Exactly. Feelings are real, AND assumptions are guesses—not verdicts. Calling back right now is Opposite Action to shame.',
        b: 'Shame feels 100% convincing in the moment, which is why Check the Facts separates what a camera could record from what fear predicts.',
      },
    },
    {
      id: 'dbt-er-a1',
      conceptId: 'dbt-emotion-regulation',
      phase: 'active',
      type: 'fact_legend',
      epistemicStatus: 'confirmed',
      title: 'Camera Fact vs. Mind-Reading Story',
      prompt: 'Classify each thought as a Verified Fact (what a camera/calendar records) or Unverified Story.',
      items: [
        {
          id: 'f1',
          claim: 'My caseworker has not replied to my message from two hours ago.',
          status: 'confirmed',
          explanation: 'Observable timeline fact—no mind-reading.',
        },
        {
          id: 'f2',
          claim: 'They have not replied because they think I am hopeless.',
          status: 'local_legend_unverified',
          explanation: 'Mind-reading assumption—there are many ordinary reasons for a 2-hour delay.',
        },
      ],
    },

    // 5. INTERPERSONAL EFFECTIVENESS: DEAR MAN
    {
      id: 'dbt-interpersonal-m1',
      conceptId: 'dbt-interpersonal',
      phase: 'meaningful',
      type: 'choice',
      epistemicStatus: 'confirmed',
      title: 'Asking Without Shutting Down',
      coldOpen:
        'Your landlord or intake coordinator gave you conflicting dates for a repair or form. You need a clear answer today without starting a shouting match or walking away silent.',
      prompt: 'Which opening follows DBT DEAR MAN (Describe, Express, Assert, Reinforce)?',
      options: [
        {
          id: 'a',
          label: '"I got two different dates on my forms (Describe). I feel stressed about missing the deadline (Express). Could you confirm the exact date in writing today so I can submit on time (Assert & Reinforce)?"',
        },
        {
          id: 'b',
          label: '"You people never organize anything—this place is useless!"',
        },
        {
          id: 'c',
          label: 'Say nothing, leave with the wrong date, and hope it sorts itself out.',
        },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Strong. Sticking to observable facts + one clear ask protects both your goal and your self-respect.',
        b: 'Attacking usually triggers defensiveness and stalls your request—even when your frustration is understandable.',
        c: 'Shutting down avoids conflict in the moment, but leaves you carrying the risk alone.',
      },
    },
    {
      id: 'dbt-interpersonal-p1',
      conceptId: 'dbt-interpersonal',
      phase: 'peer',
      type: 'peer_commons',
      epistemicStatus: 'confirmed',
      title: 'Your Real-Life Skill Plan',
      prompt:
        'Pick one real situation coming up this week (a tough phone call, a craving window, or a waiting room) and write the single DBT skill you want to test—and what your 30-second first step will be.',
      rubric: [
        'Name the specific moment (time/place).',
        'Name one DBT skill (Wise Mind, STOP, TIPP, Check the Facts, or DEAR MAN).',
        'Keep the first step small enough to do in under 60 seconds.',
      ],
      placeholder: 'e.g. Tomorrow morning before my phone call, I will do 6-second exhales (TIPP) and write one DEAR MAN sentence...',
    },
  ],
};
