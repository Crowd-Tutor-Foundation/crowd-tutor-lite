/**
 * Young Adult / General Public Franchise: "Shadows on the Sea of Tranquility"
 * Investigates the Apollo Moon Landings, the Cold War Space Race, the birth of
 * hoax theories, forensic photo/physics analysis, and empathy-first critical thinking.
 *
 * Accessible via `?demo=moon-landing` or `#/demo/moon-landing`.
 * Text + Story Bible + Custom Imagineer Widgets first; Gemini TTS (`Charon`) MP3s
 * intentionally deferred until the user reviews and approves the narrative/sequence.
 */
const AUDIO_BASE = 'https://storage.googleapis.com/crowdtutor-media/audio';

export const MOON_LANDING_DEMO = {
  schemaVersion: '2.1.0',
  locale: 'en-CA',
  targetAge: 'Young Adult / General Public (Grade 10–Adult)',
  contentRating: 'PG',
  contentWarnings: ['Cold War geopolitical tension', 'Reference to fatal Apollo 1 pad fire (1967)'],
  packageId: 'moon-landing-forensics-demo',
  version: 1,
  title: 'Shadows on the Sea of Tranquility',
  subtitle: 'Cold War Thriller · Evidence, Conspiracy & Critical Thinking',
  isDemo: true,
  storyBible: {
    seriesTitle: 'Shadows on the Sea of Tranquility',
    corePremise:
      'You are a junior photo & archive analyst investigating how humanity’s riskiest expedition became the world’s most enduring conspiracy theory—weighing real engineering limits, rival superpowers, and why smart people sometimes doubt official stories.',
    tone: 'Tense investigative Cold War thriller with empathy and epistemic humility',
    recurringCast: [
      {
        name: 'Dr. Elena Vance',
        role: 'Lead Archivist',
        motive: 'Insists every claim—official or skeptical—must answer to primary evidence and physics.',
        firstIntroducedIn: 'ep-space-race-gambit',
      },
      {
        name: 'Marcus Delgado',
        role: 'Investigative Producer',
        motive: 'Brings the sharpest skeptical questions audiences actually ask online without mocking anyone.',
        firstIntroducedIn: 'ep-sea-of-tranquility',
      },
      {
        name: 'Sergei Volkov',
        role: 'Cold War Telemetry Historian',
        motive: 'Explains why rival tracking stations in Moscow were watching every second of the race.',
        firstIntroducedIn: 'ep-sea-of-tranquility',
      },
    ],
    deferredNames: ['Bill Kaysing', 'Rocketdyne', 'Parkes Observatory', 'Bochum', 'Capricorn One'],
  },
  overviewTrailer: {
    audioUrl: `${AUDIO_BASE}/moon-trailer-gemini.mp3`,
    headline: 'Did We Actually Walk on the Moon—Or Was Doubt Inevitable?',
    hookQuestion:
      'Picture a glowing television screen inside a darkened living room at the height of a global superpower standoff. A grainy silhouette drops off a ladder onto grey dust while hundreds of millions hold their breath. Decades later, millions still ask a blunt question: could a fragile 1960s machine really pull that off—or did something else happen in the shadows?',
    teaserBeats: [
      'Step inside a cramped archive desk and trace how real engineering limits made failure look almost certain.',
      'Investigate the rival superpower listening across the globe—and the 1970s spark that lit the hoax movement.',
      'Run the Photo & Lighting Forensics Lab, sort fact from myth, and build empathy for why doubt still thrives today.',
    ],
    keyTakeaways: [
      'Compare USSR and US Space Race readiness alongside real 1960s scientific limits.',
      'Trace why Moon Landing conspiracy theories emerged and who popularized them.',
      'Test viral photo claims with physics, independent telemetry, and empathetic critical thinking.',
    ],
    estimatedMinutes: 25,
    cliffhanger: 'Pull up a chair at the archive desk. File 01 opens in the darkest chapter of a global race.',
  },
  successCriteria: {
    requiredMediumCount: 4,
    requiredHardCount: 0,
    requireAllConcepts: true,
    summary:
      'Complete all 4 investigative files: finish the Space Race timeline, pass the Photo Forensics Lab, triage the claims archive, and write an empathetic rise-above peer reflection.',
  },
  remedialActivities: [],
  concepts: [
    {
      id: 'ep-space-race-gambit',
      title: 'File 1: Two Superpowers, One Fragile Goal',
      role: 'core',
      introAudioUrl: `${AUDIO_BASE}/intro-moon-ep1-gemini.mp3`,
      summary: 'How the Cold War drove both sides past real 1960s engineering limits.',
    },
    {
      id: 'ep-sea-of-tranquility',
      title: 'File 2: The Impossible Broadcast (1969)',
      role: 'core',
      introAudioUrl: `${AUDIO_BASE}/intro-moon-ep2-gemini.mp3`,
      summary: 'Independent tracking stations, retroreflectors, and why the rival superpower stayed silent.',
    },
    {
      id: 'ep-birth-of-a-doubt',
      title: 'File 3: The Man Who Lit the Fuse (1970–1979)',
      role: 'core',
      introAudioUrl: `${AUDIO_BASE}/intro-moon-ep3-gemini.mp3`,
      summary: 'How Watergate, Vietnam, and Bill Kaysing’s 1976 booklet turned public distrust into a movement.',
    },
    {
      id: 'ep-forensics-and-empathy',
      title: 'File 4: Shadows, Stars & Why Doubt Survives',
      role: 'core',
      introAudioUrl: `${AUDIO_BASE}/intro-moon-ep4-gemini.mp3`,
      summary: 'Hands-on photo forensics, fact-vs-myth sorting, and empathetic critical thinking.',
    },
  ],
  activities: [
    // --- EPISODE 1: Cold War Space Race & Real 1960s Limits ---
    {
      id: 'moon-ep1-cold-open',
      conceptId: 'ep-space-race-gambit',
      phase: 'meaningful',
      type: 'info',
      isMonologue: true,
      title: 'Welcome to the Archive Desk',
      audioUrl: `${AUDIO_BASE}/moon-ep1-cold-open-gemini.mp3`,
      narrationText:
        'A fluorescent lamp hums over a steel desk stacked with dusty binders and glowing film strips. Across from you sits Lead Archivist Dr. Elena Vance. Before we touch a single conspiracy theory, she slides across an older folder: the high-stakes race between two rival superpowers in the late 1950s and 1960s. Your job is not to laugh at doubters—your job is to examine the actual evidence, the real limits of the era, and what made the landing look almost impossible.',
      callouts: [
        'Rule #1 at the Archive Desk: Test every claim—official or skeptical—with evidence and physics.',
        'Slow-fade context first: we will understand the Cold War stakes before unpacking viral hoax claims.',
      ],
    },
    {
      id: 'moon-ep1-timeline',
      conceptId: 'ep-space-race-gambit',
      phase: 'multisensory',
      type: 'timeline_scrubber',
      title: 'Space Race Readiness: USSR vs. USA',
      audioUrl: `${AUDIO_BASE}/moon-ep1-timeline-gemini.mp3`,
      prompt: 'Scrub through the Cold War timeline to see who led the early race—and find the turning point when the U.S. faced its darkest setback before 1969.',
      targetEventId: 'ev-apollo1',
      events: [
        {
          id: 'ev-sputnik',
          year: '1957',
          label: 'Sputnik 1 (USSR)',
          summary: 'The Soviet Union surprises the world by launching the first artificial satellite into orbit.',
        },
        {
          id: 'ev-gagarin',
          year: '1961',
          label: 'Yuri Gagarin (USSR)',
          summary: 'First human in space—the Soviets lead on rockets, capsules, and early orbital milestones.',
        },
        {
          id: 'ev-luna9',
          year: '1966',
          label: 'Luna 9 (USSR)',
          summary: 'First soft landing of an uncrewed probe on the Moon, proving lunar dust could support weight.',
        },
        {
          id: 'ev-apollo1',
          year: '1967',
          label: 'Apollo 1 Fire (USA)',
          summary: 'A fatal pad fire kills three astronauts, forcing NASA to redesign the spacecraft from the ground up.',
        },
        {
          id: 'ev-apollo11',
          year: '1969',
          label: 'Apollo 11 Landing (USA)',
          summary: 'Backed by ~400,000 workers and roughly 4% of the U.S. federal budget, humans walk on the Moon.',
        },
      ],
    },
    {
      id: 'moon-ep1-limits-quiz',
      conceptId: 'ep-space-race-gambit',
      phase: 'active',
      type: 'quiz',
      title: 'Real Limits of 1960s Science',
      questionAudioUrl: `${AUDIO_BASE}/moon-ep1-limits-quiz-gemini.mp3`,
      feedbackAudioByOptionId: {
        a: `${AUDIO_BASE}/fb-moon-ep1-limits-a-gemini.mp3`,
        b: `${AUDIO_BASE}/fb-moon-ep1-limits-b-gemini.mp3`,
        c: `${AUDIO_BASE}/fb-moon-ep1-limits-c-gemini.mp3`,
      },
      elaborativeCue:
        'Think of two truths at once: Apollo’s flight computer had less memory than a modern pocket calculator (~72 KB of ROM), YET 1960s Hollywood film studios ALSO lacked any computer graphics or vacuum stage capable of faking slow-motion dust falling in a giant room.',
      hideCueOnRecall: true,
      recallFormat: 'delayed_cue_mcq',
      sequenceSteps: [
        'USSR grabs early lead with Sputnik (1957) and Gagarin (1961)',
        'USA commits massive national budget & ~400,000 workers',
        'Apollo 1 tragedy (1967) forces critical safety redesign',
        'Apollo 8 orbits the Moon (1968), verifying navigation before landing',
      ],
      prompt: 'When skeptics say "1960s technology was too primitive to reach the Moon," what key limitation cuts the OTHER way too?',
      options: [
        {
          id: 'a',
          label: '1960s film and video tech could NOT fake hours of slow-motion vacuum dust or live deep-space radio broadcasts.',
        },
        {
          id: 'b',
          label: 'The Soviet Union secretly lent NASA its completed lunar lander in 1968.',
        },
        {
          id: 'c',
          label: 'Astronauts already had modern smartphones running backup navigation on board.',
        },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Sharp analysis! Film historians and VFX engineers point out that faking 1969 lunar vacuum physics, continuous TV feeds, and parallel solar lighting would actually have been HARDER with 1969 Hollywood gear than building the real rocket.',
        b: 'The USSR and USA were fierce Cold War rivals—Moscow was racing with its own secret N1 Moon rocket, which suffered four launch failures.',
        c: 'Apollo’s guidance computer had only ~72 KB of read-only memory; survival depended on brilliant math, analog backups, and thousands of engineers on the ground.',
      },
    },

    // --- EPISODE 2: 1969 & Independent Superpower Telemetry ---
    {
      id: 'moon-ep2-soviet-silence',
      conceptId: 'ep-sea-of-tranquility',
      phase: 'meaningful',
      type: 'choice',
      title: 'The Witness Who Never Called "Fake"',
      questionAudioUrl: `${AUDIO_BASE}/moon-ep2-soviet-silence-gemini.mp3`,
      feedbackAudioByOptionId: {
        a: `${AUDIO_BASE}/fb-moon-ep2-soviet-a-gemini.mp3`,
        b: `${AUDIO_BASE}/fb-moon-ep2-soviet-b-gemini.mp3`,
        c: `${AUDIO_BASE}/fb-moon-ep2-soviet-c-gemini.mp3`,
      },
      narrationText:
        'Producer Marcus Delgado leans over the desk. "Wait—if NASA wanted to beat Moscow at all costs, wouldn’t faking it be the ultimate shortcut?" Dr. Vance invites Cold War telemetry historian Sergei Volkov onto the call. Sergei pulls out a radar map from 1969: the Soviet Union’s own deep-space antennas tracked Apollo 11 straight from Earth toward the Moon and listened directly to its radio signals bouncing off the lunar surface.',
      prompt: 'Why do historians treat the Soviet Union’s silence in 1969 as one of the strongest pieces of evidence that Apollo 11 actually happened?',
      options: [
        {
          id: 'a',
          label: 'Moscow had every motive and radar tool to expose a fake—yet publicly confirmed the landing instead.',
        },
        {
          id: 'b',
          label: 'The Soviet Union had no radios capable of listening to space transmissions.',
        },
        {
          id: 'c',
          label: 'NASA paid the Soviet government in secret to keep quiet about a movie set.',
        },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Exactly. In the middle of the Cold War, exposing a U.S. hoax would have been the propaganda coup of the century—and independent observatories in Australia, Germany, and the UK tracked the exact same signal path.',
        b: 'In fact, Soviet deep-space tracking networks had been guiding their own lunar probes for years and actively eavesdropped on Apollo radio traffic.',
        c: 'No credible archival record exists of any superpower pact to cover up a fake; both nations were competing desperately for global prestige.',
      },
    },
    {
      id: 'moon-ep2-applied-verification',
      conceptId: 'ep-sea-of-tranquility',
      phase: 'applied',
      type: 'scaffold_tree',
      title: 'Check the Independent Evidence',
      audioUrl: `${AUDIO_BASE}/moon-ep2-applied-gemini.mp3`,
      narrationText:
        'Marcus pushes back with a fair reporter’s question: "Okay, I can’t just take NASA’s word for it. If someone handed me this file today, what evidence exists OUTSIDE NASA’s own filing cabinets?"',
      prompt: 'As the archive analyst, choose the strongest independent check that someone outside NASA can still verify today.',
      simulationMeta: {
        role: 'Lead Fact-Checker · Investigative Desk',
        stakes: 'Show Marcus why verification does not rely on blindly trusting one agency.',
        stageCount: 2,
        iterationPrompt: 'If an option relies only on NASA’s word, rethink which evidence independent scientists can test themselves.',
      },
      rootQuestion: {
        id: 'rq-moon-independent-check',
        prompt: 'Which piece of evidence can scientists outside NASA independently test and verify—even decades after 1969?',
        options: [
          {
            id: 'opt-a',
            label: 'Laser retroreflectors left on the Moon that bounce beams back to observatories worldwide, plus rocks shared with rival nations.',
          },
          {
            id: 'opt-b',
            label: 'An official press release signed by NASA leadership declaring the mission succeeded.',
          },
          {
            id: 'opt-c',
            label: 'A single blurry screenshot posted without source metadata on social media.',
          },
        ],
        correctOptionId: 'opt-a',
        feedbackByOptionId: {
          'opt-a': 'Nailed it! Observatories around the world still bounce lasers off Apollo mirrors to measure the Moon’s distance, and lunar rock samples were examined by independent geologists globally—including Soviet scientists.',
          'opt-b': 'A self-issued press release isn’t independent proof—critical thinkers always look for corroboration outside the source making the claim.',
          'opt-c': 'Unsourced screenshots can be cropped, compressed, or altered—primary verifiable data matters far more.',
        },
        subQuestionsByOptionId: {
          'opt-b': {
            id: 'sq-moon-self-attest',
            prompt: 'Why is a press release from the organization itself weak evidence on its own?',
            options: [
              {
                id: 'sq-b-1',
                label: 'Independent verification requires evidence controlled or measurable by outsiders who have no reason to lie for you.',
              },
              {
                id: 'sq-b-2',
                label: 'Because NASA never printed press releases during the 1960s.',
              },
            ],
            correctOptionId: 'sq-b-1',
            feedbackByOptionId: {
              'sq-b-1': 'Exactly—good critical thinking separates self-claims from independent, repeatable checks.',
              'sq-b-2': 'NASA issued hundreds of press releases; the issue is independence, not whether they existed.',
            },
          },
          'opt-c': {
            id: 'sq-moon-screenshot',
            prompt: 'What is the biggest weakness of judging a historical event from a single unsourced screenshot?',
            options: [
              {
                id: 'sq-c-1',
                label: 'Context, camera settings, and source lineage are stripped away, making errors or edits impossible to spot.',
              },
              {
                id: 'sq-c-2',
                label: 'Screenshots prove everything automatically because pixels cannot be edited.',
              },
            ],
            correctOptionId: 'sq-c-1',
            feedbackByOptionId: {
              'sq-c-1': 'Right! Always trace an image back to the original high-res archive and its surrounding context.',
              'sq-c-2': 'Images are routinely cropped, compressed, or altered online—primary provenance matters.',
            },
          },
        },
      },
    },

    // --- EPISODE 3: Birth of the Hoax Theory (1970–1979) ---
    {
      id: 'moon-ep3-kaysing-origin',
      conceptId: 'ep-birth-of-a-doubt',
      phase: 'meaningful',
      type: 'choice',
      title: 'The 1976 Spark: Why Doubt Made Sense',
      questionAudioUrl: `${AUDIO_BASE}/moon-ep3-kaysing-gemini.mp3`,
      feedbackAudioByOptionId: {
        a: `${AUDIO_BASE}/fb-moon-ep3-kaysing-a-gemini.mp3`,
        b: `${AUDIO_BASE}/fb-moon-ep3-kaysing-b-gemini.mp3`,
        c: `${AUDIO_BASE}/fb-moon-ep3-kaysing-c-gemini.mp3`,
      },
      narrationText:
        'Now jump forward to the mid-1970s. The Apollo landings had quietly ended, and the public mood had soured sharply. Americans had just lived through the Pentagon Papers, the Vietnam War, and the Watergate scandal. In 1976, a former Rocketdyne technical writer named Bill Kaysing self-published a thin pamphlet called "We Never Went to the Moon." Two years later, the hit thriller movie "Capricorn One" imagined a faked Mars landing on a TV stage—pouring fuel straight onto the ember.',
      prompt: 'What combination of factors made Bill Kaysing’s 1976 theory suddenly catch fire with everyday readers?',
      options: [
        {
          id: 'a',
          label: 'Deep 1970s distrust of government (Watergate, Vietnam) plus pop-culture framing like Capricorn One.',
        },
        {
          id: 'b',
          label: 'Newly released 1976 confessions signed by Neil Armstrong and Buzz Aldrin.',
        },
        {
          id: 'c',
          label: 'A sudden worldwide ban on astronomy telescopes in 1975.',
        },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Yes—and this is where empathy matters! After Watergate and Vietnam, citizens had real, documented reasons to question official announcements. Kaysing’s pamphlet tapped straight into a very human instinct: "If they misled us about war and politics, what else?"',
        b: 'No astronaut ever signed a confession saying the landing was faked; in fact, Armstrong and Aldrin stayed consistent for life.',
        c: 'No telescope ban existed; the surge in doubt was cultural and political, not caused by missing science.',
      },
    },

    // --- EPISODE 4: Forensics Lab, Fact-vs-Myth Sorter & Empathy Peer Debate ---
    {
      id: 'moon-ep4-photo-lab',
      conceptId: 'ep-forensics-and-empathy',
      phase: 'multisensory',
      type: 'moon_forensics',
      title: 'Archive Forensics Lab: Test 3 Viral Claims',
      audioUrl: `${AUDIO_BASE}/moon-ep4-photo-lab-gemini.mp3`,
      prompt: 'Investigate the three most shared Apollo photo doubts—waving flag, missing stars, and angled shadows—using real physics and optics.',
    },
    {
      id: 'moon-ep4-fact-legend',
      conceptId: 'ep-forensics-and-empathy',
      phase: 'active',
      type: 'fact_legend',
      title: 'Triage the Moon Archive: Fact, Disputed, or Legend?',
      audioUrl: `${AUDIO_BASE}/moon-ep4-fact-legend-gemini.mp3`,
      prompt: 'Sort each claim from Marcus’s notebook based on the strength of primary evidence.',
      items: [
        {
          id: 'fl-1',
          claim: 'Roughly 400,000 engineers, scientists, and factory workers contributed to the Apollo program.',
          status: 'confirmed',
          explanation: 'Verified by archival payrolls, contractor records, and oral histories across North America.',
        },
        {
          id: 'fl-2',
          claim: 'NASA’s Van Allen radiation belts instantly killed any human spacecraft trying to pass through them.',
          status: 'local_legend_unverified',
          explanation: 'Refuted by dosimetry readings—Apollo flew quickly through the thinnest outer edges with aluminium shielding, keeping doses well below dangerous limits.',
        },
        {
          id: 'fl-3',
          claim: 'Whether a specific blurry 1969 film frame shows a stray dust speck, lens flare, or faint background object.',
          status: 'disputed',
          explanation: 'Small optical artifacts on degraded copies can genuinely invite debate until checked against the original high-res film scan.',
        },
      ],
    },
    {
      id: 'moon-ep4-peer-empathy',
      conceptId: 'ep-forensics-and-empathy',
      phase: 'peer',
      type: 'peer_commons',
      title: 'Talk It Over: Why Do Smart People Still Doubt?',
      questionAudioUrl: `${AUDIO_BASE}/moon-ep4-peer-empathy-gemini.mp3`,
      prompt:
        'Knowing the evidence supports the Moon Landings—AND knowing why distrust grew in the 1970s—how would you talk to a curious friend who has watched hoax videos online, without mocking them?',
      rubric: [
        'Show empathy for why skepticism feels reasonable',
        'Offer one verifiable, non-NASA evidence check',
        'Build on a peer’s perspective in Stage 3',
      ],
      placeholder: 'I would start by listening to what caught their eye, then...',
      minInitialChars: 45,
      minSynthesisChars: 55,
      themeClusters: [
        {
          id: 'institutional_distrust',
          label: 'Real History of Distrust',
          keywords: ['watergate', 'vietnam', 'government', 'trust', 'distrust', 'lied', 'mislead', 'skeptic', 'skeptical'],
        },
        {
          id: 'empathy_listening',
          label: 'Empathy & Curiosity First',
          keywords: ['listen', 'empathy', 'respect', 'mock', 'curious', 'feel', 'understand', 'kind', 'question'],
        },
        {
          id: 'independent_evidence',
          label: 'Independent Evidence & Physics',
          keywords: ['laser', 'mirror', 'retroreflector', 'soviet', 'russia', 'rock', 'physics', 'camera', 'shadow', 'star', 'flag'],
        },
        {
          id: 'scale_awe',
          label: 'Human Scale & Wonder',
          keywords: ['400,000', 'impossible', 'amazing', 'hard to believe', 'awesome', 'scale', 'secret', 'keep'],
        },
      ],
      peerResponses: [
        {
          id: 'peer-maya-m',
          name: 'Dr. Elena Vance',
          role: 'Lead Archivist',
          themes: ['independent_evidence', 'scale_awe'],
          text: 'I always ask: if you can’t trust NASA, who DO you trust? Showing someone that rival Soviet antennas tracked Apollo—and that 400,000 workers couldn’t keep a silent fake for fifty years—lets them test the claim themselves.',
        },
        {
          id: 'peer-marcus-m',
          name: 'Marcus Delgado',
          role: 'Investigative Producer',
          themes: ['institutional_distrust', 'empathy_listening'],
          text: 'Mocking people backfires instantly. If you remember Watergate and real cover-ups, healthy skepticism makes total sense. Starting with respect keeps the door open long enough to look at the photos together.',
        },
        {
          id: 'peer-priya-m',
          name: 'Priya S.',
          role: 'Media Literacy Student',
          themes: ['empathy_listening', 'independent_evidence'],
          text: 'I try the phone-camera test right next to them: snap a bright friend at night and watch the stars vanish. Discovering the physics with your own hands feels way better than being lectured.',
        },
        {
          id: 'peer-sergei-m',
          name: 'Sergei Volkov',
          role: 'Telemetry Historian',
          themes: ['scale_awe', 'institutional_distrust'],
          text: 'Part of why doubt survives is pure awe—it really DOES look almost impossible on a tiny 1969 computer. Respecting how wild the achievement was helps explain why people hesitate to believe it.',
        },
      ],
    },
  ],
};
