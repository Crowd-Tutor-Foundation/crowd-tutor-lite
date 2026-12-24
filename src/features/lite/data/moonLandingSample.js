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

// --- CONCEPT ARCHITECT EXPANSION: 4 Micro-Concepts (JIT), Full 6-Mode Coverage & 4-Level Axiom Trees ---
const MOON_MICRO_CONCEPTS = [
  {
    id: 'micro-apollo-agc',
      introAudioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/intro-moon-micro-apollo-agc-gemini.mp3',
    nodeKind: 'micro',
    title: 'The 72 KB Apollo Computer',
    summary: 'How hand-woven rope memory and ground mainframes guided Apollo despite tiny onboard RAM.',
    enterBridge: 'Quick context pause — zoom inside Apollo’s 72 KB guidance computer before comparing 1960s limits.',
    returnBridge: 'Context unlocked! Back to the 1960s limits check.',
    activities: [
      {
        id: 'micro-apollo-agc-info',
        conceptId: 'micro-apollo-agc',
        phase: 'meaningful',
        type: 'info',
        title: 'Dossier: Tiny Computer, Huge Mission Control',
        narrationText:
          'Apollo’s onboard Guidance Computer had roughly 72 KB of read-only memory woven by hand through magnetic cores—smaller than a single smartphone photo. It worked because it only solved narrow, critical navigation math while giant room-sized computers in Houston crunched the heavy trajectory numbers.',
        sources: [{ title: 'NASA Apollo Guidance Computer', url: 'https://www.nasa.gov/' }],
      },
    ],
  },
  {
    id: 'micro-retroreflectors',
      introAudioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/intro-moon-micro-retroreflectors-gemini.mp3',
    nodeKind: 'micro',
    title: 'Lunar Laser Mirrors',
    summary: 'Physical mirror arrays placed on the Moon that observatories worldwide still bounce lasers off today.',
    enterBridge: 'Quick context pause — see what Apollo crews physically bolted onto the lunar dust.',
    returnBridge: 'Context unlocked! Back to checking independent evidence.',
    activities: [
      {
        id: 'micro-retroreflectors-info',
        conceptId: 'micro-retroreflectors',
        phase: 'meaningful',
        type: 'info',
        title: 'Dossier: Mirrors Anyone With a Laser Can Test',
        narrationText:
          'Astronauts placed quartz corner-cube mirrors called retroreflectors at Apollo landing sites. Astronomers in multiple countries still fire laser pulses at those exact spots and time the ~2.5-second round trip to measure the Moon drifting away by ~3.8 cm per year.',
        sources: [{ title: 'NASA Lunar Laser Ranging', url: 'https://science.nasa.gov/moon/' }],
      },
    ],
  },
  {
    id: 'micro-watergate-trust',
      introAudioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/intro-moon-micro-watergate-trust-gemini.mp3',
    nodeKind: 'micro',
    title: '1970s Institutional Distrust',
    summary: 'Why Watergate, the Pentagon Papers, and Vietnam primed the public to suspect official narratives.',
    enterBridge: 'Quick context pause — check the 1970s political climate before meeting Bill Kaysing.',
    returnBridge: 'Context unlocked! Back to the 1976 spark.',
    activities: [
      {
        id: 'micro-watergate-trust-info',
        conceptId: 'micro-watergate-trust',
        phase: 'meaningful',
        type: 'info',
        title: 'Dossier: When Official Stories Broke',
        narrationText:
          'In 1971 the Pentagon Papers revealed hidden war records, and by 1974 Watergate forced a U.S. president to resign. Public trust in government fell sharply—creating fertile soil for theories claiming NASA could also have staged a triumph.',
        sources: [{ title: 'Smithsonian Air & Space Museum', url: 'https://airandspace.si.edu/' }],
      },
    ],
  },
  {
    id: 'micro-camera-exposure',
      introAudioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/intro-moon-micro-camera-exposure-gemini.mp3',
    nodeKind: 'micro',
    title: 'Why Daylight Hides Stars',
    summary: 'Basic camera exposure physics explaining pitch-black skies with no visible stars in Apollo photos.',
    enterBridge: 'Quick context pause — look through a 1969 Hasselblad lens before entering the Forensics Lab.',
    returnBridge: 'Context unlocked! Back to the Photo Forensics Lab.',
    activities: [
      {
        id: 'micro-camera-exposure-info',
        conceptId: 'micro-camera-exposure',
        phase: 'meaningful',
        type: 'info',
        title: 'Dossier: Bright Foreground, Dark Background',
        narrationText:
          'Even on the Moon, astronauts walked in blinding lunar morning sunlight. To avoid turning bright white spacesuits into washed-out blobs, camera shutters stayed fast—capturing sunlit dust cleanly while letting faint starlight vanish into black.',
        sources: [{ title: 'Royal Museums Greenwich', url: 'https://www.rmg.co.uk/' }],
      },
    ],
  },
];

MOON_LANDING_DEMO.concepts.push(...MOON_MICRO_CONCEPTS);

// Attach JIT micro-concepts cleanly onto the exact core activities that need them
const MOON_JIT_LINKS = {
  'moon-ep1-limits-quiz': ['micro-apollo-agc'],
  'moon-ep2-applied-verification': ['micro-retroreflectors'],
  'moon-ep3-kaysing-origin': ['micro-watergate-trust'],
  'moon-ep4-photo-lab': ['micro-camera-exposure'],
};
for (const act of MOON_LANDING_DEMO.activities) {
  if (MOON_JIT_LINKS[act.id]) act.jitMicroIds = MOON_JIT_LINKS[act.id];
}

// Fill remaining MMMAAP modes so EVERY core concept covers all 6 modes (meaningful, motivational, multisensory, active, applied, peer)
const MOON_EXPANSION_ACTIVITIES = [
  // Ep 1 missing: motivational, applied, peer
  {
    id: 'moon-ep1-motivational',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/moon-fb-moon-ep1-motivational-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/moon-fb-moon-ep1-motivational-b-gemini.mp3',
        'c': 'https://storage.googleapis.com/crowdtutor-media/audio/moon-fb-moon-ep1-motivational-c-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/moon-moon-ep1-motivational-gemini.mp3',
    conceptId: 'ep-space-race-gambit',
    phase: 'motivational',
    type: 'choice',
    title: 'Why Risk Billions on a 1960s Moon Shot?',
    prompt: 'In 1961, after the Soviets put the first human in space, why did the U.S. bet roughly 4% of its federal budget on reaching the Moon?',
    options: [
      { id: 'a', label: 'Global prestige and proving technological leadership during the Cold War.' },
      { id: 'b', label: 'To mine cheap gold on the lunar surface within two years.' },
      { id: 'c', label: 'Because Earth had already run out of farmland by 1962.' },
    ],
    correctOptionId: 'a',
    feedbackByOptionId: {
      a: 'Right—both superpowers treated space as a peaceful proxy proving whose science, industry, and system led the future.',
      b: 'Lunar mining was not economically viable in the 1960s; the driver was geopolitical credibility.',
      c: 'Food supply was not the driver—Cold War deterrence and prestige pushed the sprint.',
    },
    sources: [{ title: 'NASA History Division', url: 'https://www.nasa.gov/history/' }],
  },
  {
    id: 'moon-ep1-applied',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/moon-fb-moon-ep1-applied-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/moon-fb-moon-ep1-applied-b-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/moon-moon-ep1-applied-gemini.mp3',
    conceptId: 'ep-space-race-gambit',
    phase: 'applied',
    type: 'choice',
    title: 'Mission Triage: Fix Safety or Hit Deadline?',
    prompt: 'After the 1967 Apollo 1 pad fire, leadership faces immense pressure to meet 1969. What is the defensible engineering decision?',
    options: [
      { id: 'a', label: 'Pause launches to redesign hatches, wiring, and oxygen mix—even if the schedule slips.' },
      { id: 'b', label: 'Launch the exact same capsule sooner before reporters notice.' },
    ],
    correctOptionId: 'a',
    feedbackByOptionId: {
      a: 'Correct—NASA spent ~18 months redesigning the cabin, which directly enabled safe landings later.',
      b: 'Ignoring known oxygen-fire hazards would almost certainly cause another catastrophe.',
    },
    sources: [{ title: 'NASA Apollo 1 Review', url: 'https://www.nasa.gov/' }],
  },
  {
    id: 'moon-ep1-peer',
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/moon-moon-ep1-peer-gemini.mp3',
    conceptId: 'ep-space-race-gambit',
    phase: 'peer',
    type: 'peer_commons',
    title: 'Talk It Over: Courage or Reckless Race?',
    prompt: 'Was racing to the Moon in just eight years with 1960s computers inspiring human ambition—or dangerously reckless?',
    rubric: ['Name one real risk/limit', 'Explain one lasting benefit', 'Reference a peer in Stage 3'],
    minInitialChars: 35,
    minSynthesisChars: 45,
    themeClusters: [
      { id: 'risk_safety', label: 'Real Safety Risks', keywords: ['risk', 'fire', 'apollo 1', 'danger', 'computer', 'reckless'] },
      { id: 'ambition_science', label: 'Science & Inspiration', keywords: ['inspire', 'science', 'breakthrough', 'dream', 'progress', 'technology'] },
      { id: 'budget_cost', label: 'Cost & Priorities', keywords: ['budget', 'money', 'cost', 'poverty', 'earth', 'tax'] },
      { id: 'cold_war', label: 'Cold War Stakes', keywords: ['cold war', 'soviet', 'russia', 'peaceful', 'race', 'prestige'] },
    ],
    peerResponses: [
      { id: 'mp1-a', name: 'Dr. Elena Vance', role: 'Archivist', themes: ['ambition_science', 'cold_war'], text: 'Channeling superpower rivalry into science instead of weapons was a remarkable achievement that accelerated computing and medicine.' },
      { id: 'mp1-b', name: 'Marcus Delgado', role: 'Producer', themes: ['risk_safety', 'budget_cost'], text: 'Spending 4% of the federal budget while pushing crews onto tiny computers carried steep human and financial costs we shouldn’t romanticize.' },
      { id: 'mp1-c', name: 'Sergei Volkov', role: 'Historian', themes: ['cold_war', 'risk_safety'], text: 'Both nations rushed hard—Soviet crews faced tragedies too. Competition sped breakthroughs up, yet also invited fatal shortcuts.' },
      { id: 'mp1-d', name: 'Nadia K.', role: 'Student', themes: ['budget_cost', 'ambition_science'], text: 'Even critics admit the cameras, materials, and satellite weather tools born from Apollo still pay off for people on Earth today.' },
    ],
  },
  // Ep 2 missing: motivational, multisensory, active, peer
  {
    id: 'moon-ep2-motivational',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/moon-fb-moon-ep2-motivational-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/moon-fb-moon-ep2-motivational-b-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/moon-moon-ep2-motivational-gemini.mp3',
    conceptId: 'ep-sea-of-tranquility',
    phase: 'motivational',
    type: 'choice',
    title: 'How Do You Keep 400,000 People Silent?',
    prompt: 'If Apollo 11 had been faked on a stage, what would be the hardest human problem to solve?',
    options: [
      { id: 'a', label: 'Preventing any whistleblower among ~400,000 workers and rival Soviet analysts from leaking proof for 50+ years.' },
      { id: 'b', label: 'Finding a tall enough ladder in Hollywood.' },
    ],
    correctOptionId: 'a',
    feedbackByOptionId: {
      a: 'Spot on—even tiny political secrets leak in months; a massive multi-decade hoax across rival nations defies real human history.',
      b: 'Hardware props are easy; keeping hundreds of thousands of engineers and foreign enemies quiet is the impossible part.',
    },
    sources: [{ title: 'Royal Museums Greenwich', url: 'https://www.rmg.co.uk/' }],
  },
  {
    id: 'moon-ep2-multisensory',
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/moon-moon-ep2-multisensory-gemini.mp3',
    conceptId: 'ep-sea-of-tranquility',
    phase: 'multisensory',
    type: 'info',
    title: 'Tracking Stations Around the Planet',
    narrationText:
      'In July 1969, Apollo’s signal didn’t flow solely into Houston. Massive dish antennas in Parkes (Australia), Madrid, Goldstone, Jodrell Bank (UK), and Bochum (West Germany) locked onto the moving spacecraft above the horizon as Earth rotated.',
    sources: [{ title: 'Parkes Observatory History', url: 'https://www.csiro.au/' }],
  },
  {
    id: 'moon-ep2-active',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/moon-fb-moon-ep2-active-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/moon-fb-moon-ep2-active-b-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/moon-moon-ep2-active-gemini.mp3',
    conceptId: 'ep-sea-of-tranquility',
    phase: 'active',
    type: 'quiz',
    title: 'Remember: Independent Verification Signals',
    elaborativeCue: 'Think "3 R’s": Radio dishes worldwide, Rocks shared globally, Retroreflectors bouncing lasers today.',
    hideCueOnRecall: true,
    prompt: 'Which tool from the 3 R’s can an observatory STILL actively test tonight with a laser beam?',
    options: [
      { id: 'a', label: 'Retroreflector mirrors left at Apollo landing sites.' },
      { id: 'b', label: 'The original 1969 live TV tape reel.' },
    ],
    correctOptionId: 'a',
    feedbackByOptionId: {
      a: 'Correct—laser ranging stations bounce pulses off Apollo mirrors regularly.',
      b: 'Video tapes record the past, whereas mirrors let scientists take brand-new measurements today.',
    },
    sources: [{ title: 'NASA Lunar Science', url: 'https://science.nasa.gov/moon/' }],
  },
  {
    id: 'moon-ep2-peer',
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/moon-moon-ep2-peer-gemini.mp3',
    conceptId: 'ep-sea-of-tranquility',
    phase: 'peer',
    type: 'peer_commons',
    title: 'Talk It Over: Who Counts as a Trustworthy Witness?',
    prompt: 'If a friend says "I won’t believe NASA alone," what makes a witness or measurement genuinely independent?',
    rubric: ['Give one criterion for independence', 'Cite a 1969 example', 'Connect to a peer view'],
    minInitialChars: 35,
    minSynthesisChars: 45,
    themeClusters: [
      { id: 'motive', label: 'Opposing Motive (Rivals)', keywords: ['rival', 'soviet', 'moscow', 'motive', 'enemy', 'russia'] },
      { id: 'repeatable', label: 'Repeatable Test', keywords: ['laser', 'repeat', 'measure', 'mirror', 'test', 'again'] },
      { id: 'multiple_sources', label: 'Multiple Global Dishes', keywords: ['australia', 'parkes', 'germany', 'bochum', 'uk', 'multiple'] },
    ],
    peerResponses: [
      { id: 'mp2-a', name: 'Sergei Volkov', role: 'Historian', themes: ['motive'], text: 'A rival who gains everything by exposing you—yet confirms you succeeded—carries far more weight than your own press release.' },
      { id: 'mp2-b', name: 'Dr. Elena Vance', role: 'Archivist', themes: ['repeatable'], text: 'The gold standard is repeatability: anyone with the right laser and telescope can measure the retroreflectors tonight.' },
      { id: 'mp2-c', name: 'Priya S.', role: 'Student', themes: ['multiple_sources'], text: 'When separate stations on different continents measure the same angle and Doppler shift, faking one feed stops working.' },
      { id: 'mp2-d', name: 'Marcus Delgado', role: 'Producer', themes: ['motive', 'multiple_sources'], text: 'Independent foreign observatories plus physical rocks checked in multiple labs answer the "NASA only" objection fairly.' },
    ],
  },
  // Ep 3 missing: motivational, multisensory, active, applied, peer
  {
    id: 'moon-ep3-motivational',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/moon-fb-moon-ep3-motivational-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/moon-fb-moon-ep3-motivational-b-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/moon-moon-ep3-motivational-gemini.mp3',
    conceptId: 'ep-birth-of-a-doubt',
    phase: 'motivational',
    type: 'choice',
    title: 'Why Did Doubt Grow *After* Apollo Ended?',
    prompt: 'Why did Moon hoax polls stay tiny in 1969, then climb years later in the 1970s and 1990s?',
    options: [
      { id: 'a', label: 'Fewer living witnesses, rising institutional distrust, movies, and viral TV specials filled the gap.' },
      { id: 'b', label: 'New physics in 1976 proved rockets cannot leave Earth.' },
    ],
    correctOptionId: 'a',
    feedbackByOptionId: {
      a: 'Exact—cultural memory fades while distrust and dramatic storytelling multiply.',
      b: 'Spacecraft and satellites kept launching smoothly throughout the 1970s and every decade since.',
    },
    sources: [{ title: 'Smithsonian Air & Space', url: 'https://airandspace.si.edu/' }],
  },
  {
    id: 'moon-ep3-multisensory',
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/moon-moon-ep3-multisensory-gemini.mp3',
    conceptId: 'ep-birth-of-a-doubt',
    phase: 'multisensory',
    type: 'info',
    title: 'How One Booklet Became a Viral Myth',
    narrationText:
      'Trace the media ripple: a self-published 1976 booklet (Bill Kaysing) → a 1978 Hollywood thriller (Capricorn One) → a 2001 primetime TV special → endless short clips online. Each retelling stripped away caveats and amplified mystery.',
    sources: [{ title: 'NASA History Office', url: 'https://www.nasa.gov/history/' }],
  },
  {
    id: 'moon-ep3-active',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/moon-fb-moon-ep3-active-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/moon-fb-moon-ep3-active-b-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/moon-moon-ep3-active-gemini.mp3',
    conceptId: 'ep-birth-of-a-doubt',
    phase: 'active',
    type: 'quiz',
    title: 'Remember: Trace the Hoax Origin',
    elaborativeCue: 'Think "W → K → C": Watergate distrust → Kaysing’s 1976 booklet → Capricorn One (1978) movie.',
    hideCueOnRecall: true,
    sequenceSteps: [
      'Pentagon Papers & Watergate erode trust in official claims (1971–1974)',
      'Bill Kaysing self-publishes "We Never Went to the Moon" (1976)',
      'Hollywood thriller "Capricorn One" popularizes a faked-landing visual (1978)',
      'TV specials and social algorithms amplify short clips decades later',
    ],
    prompt: 'Which 1976 author is widely credited with launching the modern Moon Landing hoax movement?',
    options: [
      { id: 'a', label: 'Bill Kaysing, a former Rocketdyne technical writer.' },
      { id: 'b', label: 'Buzz Aldrin, during a lunar press tour.' },
    ],
    correctOptionId: 'a',
    feedbackByOptionId: {
      a: 'Right—Kaysing had worked as a technical writer years earlier, though not as a propulsion engineer on Apollo’s Saturn V.',
      b: 'Aldrin consistently affirmed the landings and defended the mission record.',
    },
    sources: [{ title: 'Smithsonian Air & Space', url: 'https://airandspace.si.edu/' }],
  },
  {
    id: 'moon-ep3-applied',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/moon-fb-moon-ep3-applied-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/moon-fb-moon-ep3-applied-b-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/moon-moon-ep3-applied-gemini.mp3',
    conceptId: 'ep-birth-of-a-doubt',
    phase: 'applied',
    type: 'choice',
    title: 'Media Literacy Check: Credentials vs. Claims',
    prompt: 'A viral video says "An ex-insider proves it was fake!" What is the smartest FIRST question to ask?',
    options: [
      { id: 'a', label: 'What exact role did they hold, what primary evidence do they cite, and can independent experts replicate it?' },
      { id: 'b', label: 'How many likes and scary music cues does the video have?' },
    ],
    correctOptionId: 'a',
    feedbackByOptionId: {
      a: 'Sharp verification—check specific role, date of employment, primary data, and independent corroboration.',
      b: 'Engagement metrics and dramatic editing measure attention, never factual accuracy.',
    },
    sources: [{ title: 'Library of Congress', url: 'https://www.loc.gov/' }],
  },
  {
    id: 'moon-ep3-peer',
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/moon-moon-ep3-peer-gemini.mp3',
    conceptId: 'ep-birth-of-a-doubt',
    phase: 'peer',
    type: 'peer_commons',
    title: 'Talk It Over: Healthy Skepticism vs. Cynicism',
    prompt: 'Where is the line between healthy skepticism (asking good questions) and cynicism (dismissing all evidence)?',
    rubric: ['Define healthy skepticism', 'Contrast it with cynicism', 'Build on a peer view'],
    minInitialChars: 35,
    minSynthesisChars: 45,
    themeClusters: [
      { id: 'falsifiable', label: 'Open to Evidence', keywords: ['evidence', 'change', 'mind', 'open', 'test', 'proof'] },
      { id: 'distrust', label: 'Distrust After Cover-Ups', keywords: ['watergate', 'lied', 'trust', 'distrust', 'government', 'power'] },
      { id: 'moving_goalposts', label: 'Moving Goalposts', keywords: ['goalpost', 'dismiss', 'never', 'nothing', 'always', 'cynic'] },
    ],
    peerResponses: [
      { id: 'mp3-a', name: 'Dr. Elena Vance', role: 'Archivist', themes: ['falsifiable'], text: 'Healthy skeptics can name what evidence would change their mind. Cynics keep moving the goalposts no matter what appears.' },
      { id: 'mp3-b', name: 'Marcus Delgado', role: 'Producer', themes: ['distrust'], text: 'Past scandals earned a bit of questioning—so asking for receipts is actually good citizenship.' },
      { id: 'mp3-c', name: 'Priya S.', role: 'Student', themes: ['moving_goalposts'], text: 'If someone says every photo, rock, and rival radar track is secretly fake too, the theory stops being testable.' },
      { id: 'mp3-d', name: 'Sergei Volkov', role: 'Historian', themes: ['falsifiable', 'distrust'], text: 'Real historians stay skeptical by comparing *multiple* flawed sources rather than trusting or rejecting everything blindly.' },
    ],
  },
  // Ep 4 missing: meaningful, motivational, applied
  {
    id: 'moon-ep4-meaningful',
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/moon-moon-ep4-meaningful-gemini.mp3',
    conceptId: 'ep-forensics-and-empathy',
    phase: 'meaningful',
    type: 'info',
    title: 'Reading Photos Like a Scientist, Not a Movie Critic',
    narrationText:
      'Most viral Moon doubts start with everyday intuition—flags wave in wind, night skies show stars, shadows run parallel. Our brains expect Earth’s rules, so vacuum lighting and camera physics feel "wrong" at first glance.',
    sources: [{ title: 'Apollo Lunar Surface Journal', url: 'https://www.nasa.gov/history/alsj/' }],
  },
  {
    id: 'moon-ep4-motivational',
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/moon-moon-ep4-motivational-gemini.mp3',
    conceptId: 'ep-forensics-and-empathy',
    phase: 'motivational',
    type: 'choice',
    title: 'Why Do Our Eyes Get Fooled?',
    prompt: 'Why does a real photograph taken on the Moon sometimes look "fake" to human eyes on Earth?',
    options: [
      { id: 'a', label: 'No air haze, harsh single-source sunlight, and fast daytime camera exposures break our Earth intuition.' },
      { id: 'b', label: 'Because cameras stop obeying optics in space.' },
    ],
    correctOptionId: 'a',
    feedbackByOptionId: {
      a: 'Yes! On Earth, atmosphere scatters light and softens shadows; lunar vacuum looks stark and unfamiliar.',
      b: 'Optics work identically in space—our everyday expectations are simply trained by Earth’s atmosphere.',
    },
    sources: [{ title: 'Royal Museums Greenwich', url: 'https://www.rmg.co.uk/' }],
  },
  {
    id: 'moon-ep4-applied',
    conceptId: 'ep-forensics-and-empathy',
    phase: 'applied',
    type: 'choice',
    title: 'Verify a Brand-New Viral Space Clip',
    prompt: 'Tomorrow a TikTok clip claims a new lunar rover photo is CGI because the sky has no stars. What is your fastest check?',
    options: [
      { id: 'a', label: 'Check the sunlit surface exposure and trace the image back to the original high-res mission archive.' },
      { id: 'b', label: 'Immediately share it as proof of a cover-up.' },
    ],
    correctOptionId: 'a',
    feedbackByOptionId: {
      a: 'Awesome—exposure physics + original archive lineage settle the claim in seconds.',
      b: 'Sharing unverified claims amplifies noise; always trace back to the primary source first.',
    },
    sources: [{ title: 'NASA Image & Video Library', url: 'https://images.nasa.gov/' }],
  },
];

MOON_LANDING_DEMO.activities.push(...MOON_EXPANSION_ACTIVITIES);

// Upgrade `moon-ep4-fact-legend` items with 4-level progressive axiom-branching reasoning trees & inline grounded sources
const flAct = MOON_LANDING_DEMO.activities.find((a) => a.id === 'moon-ep4-fact-legend');
if (flAct && Array.isArray(flAct.items)) {
  const trees = {
    'fl-1': {
      sources: [{ title: 'NASA Apollo Fact Sheet', url: 'https://www.nasa.gov/history/' }],
      reasoningTree: {
        prompt: 'Level 1: Did ~400,000 people really work on Apollo, or just a tiny secret lab?',
        options: [
          {
            id: 'f1-tiny',
            label: 'It feels more likely a tiny secret room ran the whole mission.',
            feedback: 'Good instinct to test scale—building Saturn V rockets, spacesuits, and global dishes required factories across dozens of states.',
            sources: [{ title: 'Smithsonian NASM', url: 'https://airandspace.si.edu/' }],
            next: {
              prompt: 'Level 2: What paper trail would a nationwide project leave behind?',
              options: [
                {
                  id: 'f1-paper',
                  label: 'Payrolls, university contracts, factory tooling, and museum artifacts.',
                  feedback: 'Exactly—thousands of independent companies and universities hold verifiable archival contracts.',
                  next: {
                    prompt: 'Level 3: How does that massive workforce affect a hoax hypothesis?',
                    options: [
                      {
                        id: 'f1-leak',
                        label: 'Keeping ~400,000 people silent for 50+ years with zero physical whistleblowers is historically implausible.',
                        resolves: true,
                        axiom: 'Axiom: Extraordinary conspiracies scale inversely with secrecy—the larger the workforce and archival footprint, the harder total silence becomes.',
                        sources: [{ title: 'NASA History Division', url: 'https://www.nasa.gov/history/' }],
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            id: 'f1-confirm',
            label: 'Verified Fact — payrolls, contractor archives, and hardware span ~400,000 workers.',
            resolves: true,
            axiom: 'Axiom: Cross-referenced payrolls, contractor records, and physical hardware confirm human scale independently of press releases.',
            sources: [{ title: 'NASA History Division', url: 'https://www.nasa.gov/history/' }],
          },
        ],
      },
    },
    'fl-2': {
      sources: [{ title: 'NASA Van Allen Probes', url: 'https://science.nasa.gov/' }],
      reasoningTree: {
        prompt: 'Level 1: Were the Van Allen radiation belts an instant death wall?',
        options: [
          {
            id: 'f2-wall',
            label: 'It sounds lethal—radiation sounds impossible to survive.',
            feedback: 'Radiation IS dangerous over long stays! So let’s ask how long Apollo spent inside those belts.',
            next: {
              prompt: 'Level 2: How did Apollo flight planners handle the belts?',
              options: [
                {
                  id: 'f2-fast',
                  label: 'They flew fast (~1 hour) through the thinnest outer edges with aluminium shielding.',
                  feedback: 'Correct—speed and trajectory cut exposure dramatically.',
                  sources: [{ title: 'NASA Dosimetry Summary', url: 'https://science.nasa.gov/' }],
                  next: {
                    prompt: 'Level 3: What did astronauts’ onboard radiation badges actually measure?',
                    options: [
                      {
                        id: 'f2-dose',
                        label: 'A small dose comparable to a routine medical CT scan—well below lethal thresholds.',
                        resolves: true,
                        axiom: 'Axiom: Radiation harm equals dose rate × exposure time × shielding—blanket claims of "instant death" ignore the numbers.',
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            id: 'f2-legend',
            label: 'Unverified Legend — fast transit through thinner edges kept exposure low.',
            resolves: true,
            axiom: 'Axiom: Always replace scary qualitative labels ("deadly wall") with quantitative dosage, duration, and shielding measurements.',
          },
        ],
      },
    },
    'fl-3': {
      sources: [{ title: 'Apollo Lunar Surface Journal', url: 'https://www.nasa.gov/history/alsj/' }],
      reasoningTree: {
        prompt: 'Level 1: What should we conclude from one blurry, low-resolution 1969 film frame?',
        options: [
          {
            id: 'f3-jump',
            label: 'Declare immediately that it proves a stage prop or hidden object.',
            feedback: 'Pause—heavy compression, dust specks, and copy generation loss frequently mimic strange shapes.',
            next: {
              prompt: 'Level 2: What is the strongest next forensic step?',
              options: [
                {
                  id: 'f3-orig',
                  label: 'Inspect the original high-resolution master scan and adjacent video frames.',
                  resolves: true,
                  axiom: 'Axiom: Disputed artifacts demand primary high-resolution inspection before inferring extraordinary causes.',
                  sources: [{ title: 'NASA Images Archive', url: 'https://images.nasa.gov/' }],
                },
              ],
            },
          },
          {
            id: 'f3-disp',
            label: 'Disputed until checked against the original high-res film scan.',
            resolves: true,
            axiom: 'Axiom: Humble uncertainty ("disputed pending primary scan") beats premature certainty on either side.',
          },
        ],
      },
    },
  };
  flAct.items = flAct.items.map((it) => (trees[it.id] ? { ...it, ...trees[it.id] } : it));
}
