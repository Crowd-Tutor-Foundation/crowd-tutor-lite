/**
 * Comprehensive New-Hire Crew Onboarding Mission: "First Friday Rush"
 * Built with the Concept Architect Blueprint:
 *   - 5 Core Concepts (all 6 MMMAAP modes EACH = 30 core activities)
 *   - 5 Supporting Micro-Concepts (`nodeKind: 'micro'`, attached JUST-IN-TIME via `jitMicroIds`)
 *   - 4-Level Progressive Axiom-Branching Food Safety & Allergen Triage (`fact_legend`)
 *   - Rush-Hour Station Simulator (`rush_sim`)
 *   - Equipment & Burger Assembly Sequence Recall (`sequenceSteps` + `hideCueOnRecall`)
 *   - 3-Stage NLP Upset Guest De-escalation Debate (`peer_commons`)
 *   - Inline grounded public-health URLs (Health Canada, CFIA, FDA Food Code)
 *
 * Accessible via `?demo=mcdonalds` or `/mcdonalds`.
 * Audio MP3s intentionally deferred until the user reviews and approves the shift narrative.
 */

function makePeer(id, conceptId, title, prompt, clusters, peers) {
  return {
    id,
    audioUrl: `https://storage.googleapis.com/crowdtutor-media/audio/mc-${id}-gemini.mp3`,
    conceptId,
    phase: 'peer',
    type: 'peer_commons',
    title,
    prompt,
    rubric: [
      'Take a clear crew-member stance',
      'Cite safety, accuracy, or hospitality',
      'Connect to a teammate’s perspective in Stage 3',
    ],
    placeholder: 'Share what you would do on shift...',
    minInitialChars: 35,
    minSynthesisChars: 45,
    themeClusters: clusters,
    peerResponses: peers,
  };
}

export const MCDONALDS_ONBOARDING_DEMO = {
  schemaVersion: '2.1.0',
  locale: 'en-CA',
  targetAge: 'New Hire Crew Member (16+)',
  contentRating: 'G',
  contentWarnings: [],
  packageId: 'mcdonalds-first-friday-rush',
  version: 1,
  title: 'First Friday Rush: New-Hire Crew Mission',
  subtitle: 'Full Onboarding · Food Safety, Kitchen, Drive-Thru, Hospitality & Recovery',
  isDemo: true,
  storyBible: {
    seriesTitle: 'First Friday Rush',
    corePremise:
      'It is your first Friday shift from opening prep through the peak lunch rush, an upset guest at the counter, and closeout—guided by three calm shift mentors.',
    tone: 'Fast-paced, supportive, real-world restaurant training',
    recurringCast: [
      {
        name: 'Rosa Alvarez',
        role: 'Shift Manager',
        motive: 'Protects food safety, backs up new hires, and keeps the team steady under pressure.',
        firstIntroducedIn: 'ep-mc-opening-safety',
      },
      {
        name: 'Devon Brooks',
        role: 'Lead Crew Trainer',
        motive: 'Turns kitchen timing, fry cadence, and burger assembly into smooth muscle memory.',
        firstIntroducedIn: 'ep-mc-kitchen-grill',
      },
      {
        name: 'Tessa Park',
        role: 'Drive-Thru & Counter Ace',
        motive: 'Balances warm hospitality, order read-backs, and calm guest recovery during peak rush.',
        firstIntroducedIn: 'ep-mc-fries-drinks',
      },
    ],
  },
  overviewTrailer: {
    headline: 'Survive Your First Friday Rush—Without Losing Your Cool',
    hookQuestion:
      'It is 11:45 AM on your very first Friday shift. Twelve cars are lined up outside, the fry timer is beeping, and a guest at the counter just spotted an allergy concern. Ready to step onto the floor?',
    teaserBeats: [
      'Lock down zero-compromise food safety and allergen swaps before touching a grill.',
      'Master burger build order, fry timing, and drive-thru accuracy checks.',
      'Run the Lunch Rush Simulator and practice calm L.A.S.T. guest recovery.',
    ],
    keyTakeaways: [
      'Apply safe temperatures, handwashing, and allergen cross-contact protocols.',
      'Balance speed, read-back accuracy, and warm hospitality under rush pressure.',
      'De-escalate upset guests calmly and know when to pull in your shift manager.',
    ],
    estimatedMinutes: 25,
    cliffhanger: 'Tie your apron. Rosa is waiting by the prep sink for Shift 1.',
  },
  successCriteria: {
    requiredMediumCount: 5,
    requiredHardCount: 0,
    requireAllConcepts: true,
    summary:
      'Complete all 5 shift chapters—pass Food Safety triage, sequence burger assembly, beat the Lunch Rush Simulator, and finish guest recovery coaching.',
  },
  remedialActivities: [],
  concepts: [
    // 5 Core Concepts
    {
      id: 'ep-mc-opening-safety',
      introAudioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/intro-mc-ep-mc-opening-safety-gemini.mp3',
      nodeKind: 'core',
      title: 'Shift 1: Opening Prep & Food Safety',
      summary: 'Handwashing, temperature danger zone, raw/cooked separation, and allergen protocol.',
    },
    {
      id: 'ep-mc-kitchen-grill',
      introAudioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/intro-mc-ep-mc-kitchen-grill-gemini.mp3',
      nodeKind: 'core',
      title: 'Shift 2: Kitchen Basics & Burger Assembly',
      summary: 'Grill safety, clean tongs, holding times, and exact burger build sequence.',
    },
    {
      id: 'ep-mc-fries-drinks',
      introAudioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/intro-mc-ep-mc-fries-drinks-gemini.mp3',
      nodeKind: 'core',
      title: 'Shift 3: Fries, Drinks & Drive-Thru Speed',
      summary: 'Fry basket cadence, lid/napkin checks, and crisp headset order accuracy.',
    },
    {
      id: 'ep-mc-front-counter',
      introAudioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/intro-mc-ep-mc-front-counter-gemini.mp3',
      nodeKind: 'core',
      title: 'Shift 4: Front Counter & Peak Lunch Rush',
      summary: 'Balancing line speed, read-back accuracy, and warm greetings under peak volume.',
    },
    {
      id: 'ep-mc-upset-guest',
      introAudioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/intro-mc-ep-mc-upset-guest-gemini.mp3',
      nodeKind: 'core',
      title: 'Shift 5: Upset Guest Recovery & Closeout',
      summary: 'Using L.A.S.T. empathy recovery, knowing manager escalation triggers, and safe closeout.',
    },
    // 5 Grounded JIT Micro-Concepts
    {
      id: 'micro-danger-zone',
      introAudioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/intro-mc-micro-danger-zone-gemini.mp3',
      nodeKind: 'micro',
      title: 'Temperature Danger Zone (4°C–60°C)',
      summary: 'Why bacteria double rapidly between 4°C and 60°C (40°F–140°F).',
      enterBridge: 'Quick safety pause — check the Temperature Danger Zone before answering.',
      returnBridge: 'Safety locked in! Back to opening prep.',
      activities: [
        {
          id: 'micro-danger-zone-info',
          conceptId: 'micro-danger-zone',
          phase: 'meaningful',
          type: 'info',
          title: 'Dossier: The 4°C–60°C Danger Zone',
          narrationText:
            'Between 4°C (40°F) and 60°C (140°F), harmful bacteria can multiply rapidly in perishable food. Cold items stay at or below 4°C, and hot held foods stay at or above 60°C.',
          sources: [{ title: 'Health Canada Safe Temps', url: 'https://www.canada.ca/en/health-canada/services/general-food-safety-tips/safe-internal-cooking-temperatures.html' }],
        },
      ],
    },
    {
      id: 'micro-allergen-cross-contact',
      introAudioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/intro-mc-micro-allergen-cross-contact-gemini.mp3',
      nodeKind: 'micro',
      title: 'Allergen Cross-Contact vs. Clean Swap',
      summary: 'Why wiping a knife isn’t enough for severe allergies—fresh gloves and clean tools matter.',
      enterBridge: 'Quick safety pause — review allergen cross-contact before handling the special order.',
      returnBridge: 'Got it! Back to the allergen call.',
      activities: [
        {
          id: 'micro-allergen-info',
          conceptId: 'micro-allergen-cross-contact',
          phase: 'meaningful',
          type: 'info',
          title: 'Dossier: Fresh Swap, Never Just Scrape',
          narrationText:
            'Allergens are proteins that heat and dry wiping do not destroy. Always wash hands, change gloves, use clean utensils, and notify the shift manager on severe allergy requests.',
          sources: [{ title: 'CFIA Food Allergens', url: 'https://inspection.canada.ca/' }],
        },
      ],
    },
    {
      id: 'micro-burger-order',
      introAudioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/intro-mc-micro-burger-order-gemini.mp3',
      nodeKind: 'micro',
      title: 'Standard Assembly Rhythm',
      summary: 'Why wrapping tight, accurate builds in a fixed order speeds up rush lines.',
      enterBridge: 'Quick station pause — lock in the standard build rhythm first.',
      returnBridge: 'Rhythm ready! Back to the kitchen line.',
      activities: [
        {
          id: 'micro-burger-info',
          conceptId: 'micro-burger-order',
          phase: 'meaningful',
          type: 'info',
          title: 'Dossier: Build Order Saves Seconds',
          narrationText:
            'Toasted crown down → sauce → toppings → cheese/patty → heel on top → wrap snug and slide to the landing zone. Repeating the exact same order builds muscle memory and cuts missed toppings.',
        },
      ],
    },
    {
      id: 'micro-drive-thru-timers',
      introAudioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/intro-mc-micro-drive-thru-timers-gemini.mp3',
      nodeKind: 'micro',
      title: 'Order-to-Window Accuracy Rule',
      summary: 'Why a 3-second read-back beats a 90-second remake at the pickup window.',
      enterBridge: 'Quick headset pause — see why read-backs actually make lines FASTER.',
      returnBridge: 'Headset tuned! Back to Drive-Thru.',
      activities: [
        {
          id: 'micro-dt-info',
          conceptId: 'micro-drive-thru-timers',
          phase: 'meaningful',
          type: 'info',
          title: 'Dossier: Measure Once, Hand Out Right',
          narrationText:
            'Fixing a single wrong bag at the window stalls every car behind it. Taking three seconds to confirm custom orders ("No pickles, diet soda—correct?") protects both speed and guest trust.',
        },
      ],
    },
    {
      id: 'micro-last-framework',
      introAudioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/intro-mc-micro-last-framework-gemini.mp3',
      nodeKind: 'micro',
      title: 'L.A.S.T. Guest Recovery',
      summary: 'Listen, Apologize, Solve, Thank—the calm 4-step pattern for upset guests.',
      enterBridge: 'Quick coaching pause — grab the 4-letter L.A.S.T. framework before stepping up.',
      returnBridge: 'You’ve got this! Back to the counter.',
      activities: [
        {
          id: 'micro-last-info',
          conceptId: 'micro-last-framework',
          phase: 'meaningful',
          type: 'info',
          title: 'Dossier: L.A.S.T. in 20 Seconds',
          narrationText:
            'Listen without interrupting → Apologize genuinely → Solve the issue fast (or grab your manager) → Thank the guest for letting you fix it.',
        },
      ],
    },
  ],
  activities: [
    // ================= SHIFT 1: Opening Prep & Food Safety (All 6 Modes) =================
    {
      id: 'mc-s1-meaningful',
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s1-meaningful-gemini.mp3',
      conceptId: 'ep-mc-opening-safety',
      phase: 'meaningful',
      type: 'info',
      isMonologue: true,
      title: 'Meet Rosa by the Prep Sink',
      narrationText:
        'Shift Manager Rosa Alvarez hands you a fresh apron and points to the handwashing sink before you touch a single tray. "Speed matters at noon," she smiles, "but food safety comes before every timer on the wall. Every person who walks through those doors trusts us with their meal."',
      sources: [{ title: 'Health Canada Food Safety', url: 'https://www.canada.ca/en/health-canada/services/general-food-safety-tips.html' }],
    },
    {
      id: 'mc-s1-motivational',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s1-motivational-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s1-motivational-b-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s1-motivational-gemini.mp3',
      conceptId: 'ep-mc-opening-safety',
      phase: 'motivational',
      type: 'choice',
      jitMicroIds: ['micro-danger-zone'],
      title: 'The Rush Shortcut Dilemma',
      prompt: 'A tray of raw prep sits on a warm counter near the fryer while the line gets busy. What do you do?',
      options: [
        { id: 'a', label: 'Immediately return it to cold storage (≤ 4°C) and flag Rosa—never guess with temperature.' },
        { id: 'b', label: 'Leave it out for an extra hour so you can grab patties faster.' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Right call! Keeping cold food at or below 4°C prevents bacteria from multiplying in the Danger Zone.',
        b: 'Leaving food warm invites bacterial growth; speed never overrides safety.',
      },
      sources: [{ title: 'Health Canada Safe Temps', url: 'https://www.canada.ca/en/health-canada/services/general-food-safety-tips/safe-internal-cooking-temperatures.html' }],
    },
    {
      id: 'mc-s1-multisensory',
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s1-multisensory-gemini.mp3',
      conceptId: 'ep-mc-opening-safety',
      phase: 'multisensory',
      type: 'fact_legend',
      jitMicroIds: ['micro-allergen-cross-contact'],
      title: 'Food Safety & Allergen Triage',
      prompt: 'Walk through the evidence on each food-safety belief to reach the core safety rule.',
      items: [
        {
          id: 'mc-fl-1',
          claim: 'If a burger touches sesame or nuts by mistake, simply scraping the topping off makes it safe for someone with a severe allergy.',
          status: 'local_legend_unverified',
          sources: [{ title: 'CFIA Allergen Guidance', url: 'https://inspection.canada.ca/' }],
          reasoningTree: {
            prompt: 'Level 1: Does scraping visible food remove allergen proteins?',
            options: [
              {
                id: 'a1',
                label: 'Probably yes if no crumbs are visible.',
                feedback: 'Even invisible trace proteins can trigger severe anaphylaxis.',
                next: {
                  prompt: 'Level 2: What is the ONLY safe response after cross-contact?',
                  options: [
                    {
                      id: 'a2',
                      label: 'Discard the contaminated item, wash hands, swap gloves/tools, and remake fresh.',
                      resolves: true,
                      axiom: 'Safety Axiom: Allergen proteins stay behind even when crumbs disappear—always remake fresh with clean gear.',
                    },
                  ],
                },
              },
              {
                id: 'b1',
                label: 'False — remake fresh with washed hands, new gloves, and clean utensils.',
                resolves: true,
                axiom: 'Safety Axiom: Allergen proteins cannot be scraped or cooked away.',
              },
            ],
          },
        },
        {
          id: 'mc-fl-2',
          claim: 'Washing hands with soap and warm water for at least 20 seconds breaks down germs far better than a quick rinse.',
          status: 'confirmed',
          sources: [{ title: 'Health Canada Handwashing', url: 'https://www.canada.ca/en/health-canada/services/general-food-safety-tips.html' }],
          reasoningTree: {
            prompt: 'Level 1: Why does rubbing with soap for 20 seconds matter?',
            options: [
              {
                id: 'h1',
                label: 'Soap lifts grease and microbes so running water can rinse them cleanly away.',
                resolves: true,
                axiom: 'Safety Axiom: Friction + soap + 20 seconds removes pathogens a rinse alone leaves behind.',
              },
              {
                id: 'h2',
                label: 'Water temperature alone kills all germs in 2 seconds.',
                feedback: 'Safe sink water isn’t hot enough to sterilize skin—soap and friction do the heavy lifting.',
                next: {
                  prompt: 'Level 2: Which step actually clears microbes off hands?',
                  options: [
                    {
                      id: 'h3',
                      label: 'Lathering soap thoroughly for 20+ seconds and rinsing clean.',
                      resolves: true,
                      axiom: 'Safety Axiom: Soap + time + friction beats quick hot rinses every time.',
                    },
                  ],
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'mc-s1-active',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s1-active-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s1-active-b-gemini.mp3',
        'c': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s1-active-c-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s1-active-gemini.mp3',
      conceptId: 'ep-mc-opening-safety',
      phase: 'active',
      type: 'quiz',
      title: 'Remember: Handwashing & Safe Temps',
      elaborativeCue: 'Think "4 – 60 – 20": Keep cold ≤ 4°C, keep hot ≥ 60°C, wash hands ≥ 20 seconds.',
      hideCueOnRecall: true,
      sequenceSteps: [
        'Wet hands with warm running water',
        'Apply soap and lather all surfaces (backs, wrists, nails)',
        'Scrub for at least 20 seconds',
        'Rinse thoroughly and dry with a single-use towel',
      ],
      prompt: 'Which temperature range is the Food Safety Danger Zone where bacteria multiply fastest?',
      options: [
        { id: 'a', label: '4°C to 60°C (40°F to 140°F)' },
        { id: 'b', label: '-18°C to -5°C (freezer range)' },
        { id: 'c', label: '75°C to 100°C (boiling/cooking range)' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Locked in! Keep cold food ≤ 4°C and hot food ≥ 60°C.',
        b: 'Freezer temperatures pause bacterial growth rather than speeding it up.',
        c: 'High heat destroys most foodborne pathogens rather than growing them.',
      },
      sources: [{ title: 'Health Canada Safe Temps', url: 'https://www.canada.ca/en/health-canada/services/general-food-safety-tips/safe-internal-cooking-temperatures.html' }],
    },
    {
      id: 'mc-s1-applied',
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s1-applied-gemini.mp3',
      conceptId: 'ep-mc-opening-safety',
      phase: 'applied',
      type: 'scaffold_tree',
      title: 'Special Order: Severe Allergy Alert',
      prompt: 'A guest tells the counter they have a severe allergy to a common topping during peak lunch.',
      simulationMeta: {
        role: 'Opening Crew Member',
        stakes: 'Prevent serious cross-contact while keeping communication calm and clear.',
        stageCount: 2,
        iterationPrompt: 'If your choice skips glove/tool swaps, fix the exact step and re-commit.',
      },
      rootQuestion: {
        id: 'rq-mc-allergy',
        prompt: 'What should you do the moment a guest reports a severe allergy?',
        options: [
          { id: 'opt-a', label: 'Pause, alert Rosa (Shift Manager), wash hands, change gloves, and use clean dedicated tools.' },
          { id: 'opt-b', label: 'Tell the kitchen to just scrape that ingredient off an already-made sandwich.' },
        ],
        correctOptionId: 'opt-a',
        feedbackByOptionId: {
          'opt-a': 'Textbook safety! Communicating loudly and doing a clean glove/tool swap protects the guest.',
          'opt-b': 'Never scrape—allergen residue stays behind.',
        },
        subQuestionsByOptionId: {
          'opt-b': {
            id: 'sq-mc-allergy-fix',
            prompt: 'Why is alerting the manager and swapping gloves/tools essential?',
            options: [
              { id: 'x', label: 'Invisible trace proteins can trigger dangerous reactions even after scraping.' },
              { id: 'y', label: 'Only to slow down the line on purpose.' },
            ],
            correctOptionId: 'x',
            feedbackByOptionId: {
              x: 'Exact—guest safety always outranks a few extra seconds on a timer.',
              y: 'It’s purely about preventing life-threatening allergic reactions.',
            },
          },
        },
      },
    },
    makePeer(
      'mc-s1-peer',
      'ep-mc-opening-safety',
      'Talk It Over: Speed vs. Safety on Shift',
      'If a teammate skips handwashing because the rush is slammed, how would you speak up respectfully?',
      [
        { id: 'respect', label: 'Supportive Teamwork', keywords: ['respect', 'kind', 'cover', 'help', 'back'] },
        { id: 'safety', label: 'Guest Safety First', keywords: ['safe', 'sick', 'allergy', 'germs', 'trust'] },
        { id: 'manager', label: 'Escalate If Needed', keywords: ['rosa', 'manager', 'lead', 'escalate'] },
      ],
      [
        { id: 'ms1-a', name: 'Rosa Alvarez', role: 'Shift Manager', themes: ['safety', 'respect'], text: 'Offer to cover their screen for 20 seconds while they wash—making it easy beats calling them out angrily.' },
        { id: 'ms1-b', name: 'Devon Brooks', role: 'Trainer', themes: ['respect'], text: 'Quick friendly cues like "Hey, I got your fries—grab a fast wash!" keep morale high.' },
        { id: 'ms1-c', name: 'Tessa Park', role: 'Drive-Thru Ace', themes: ['safety', 'manager'], text: 'If someone keeps skipping it after a reminder, quietly loop in Rosa so guests stay protected.' },
        { id: 'ms1-d', name: 'Jordan M.', role: 'Crew Member', themes: ['safety'], text: 'No timer is worth sending a family home sick—guests trust us every time they order.' },
      ]
    ),

    // ================= SHIFT 2: Kitchen Basics & Burger Assembly (All 6 Modes) =================
    {
      id: 'mc-s2-meaningful',
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s2-meaningful-gemini.mp3',
      conceptId: 'ep-mc-kitchen-grill',
      phase: 'meaningful',
      type: 'info',
      jitMicroIds: ['micro-burger-order'],
      title: 'Step onto the Assembly Line with Devon',
      narrationText:
        'Trainer Devon Brooks taps the warm metal landing zone. "A great kitchen isn’t frantic—it’s rhythmic," he says. Clean tongs for raw, separate utensils for cooked, steady toast-dress-wrap order, and fresh holding timers every cycle.',
    },
    {
      id: 'mc-s2-motivational',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s2-motivational-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s2-motivational-b-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s2-motivational-gemini.mp3',
      conceptId: 'ep-mc-kitchen-grill',
      phase: 'motivational',
      type: 'choice',
      title: 'Why Holding Times Exist',
      prompt: 'A tray of cooked patties just hit its expired hold timer right as a big order drops. What do you do?',
      options: [
        { id: 'a', label: 'Discard the expired batch and drop a fresh run—quality and safety stay consistent.' },
        { id: 'b', label: 'Reset the timer button and keep serving them anyway.' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Integrity matters—freshness keeps guests coming back and respects safety rules.',
        b: 'Resetting timers hides stale or unsafe food and breaks guest trust.',
      },
    },
    {
      id: 'mc-s2-multisensory',
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s2-multisensory-gemini.mp3',
      conceptId: 'ep-mc-kitchen-grill',
      phase: 'multisensory',
      type: 'info',
      title: 'Separate Zones: Raw vs. Cooked',
      narrationText:
        'Notice the colour-coded tools: never carry cooked buns or patties with utensils that touched raw meat. Keep gloved changes crisp when switching stations.',
    },
    {
      id: 'mc-s2-active',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s2-active-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s2-active-b-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s2-active-gemini.mp3',
      conceptId: 'ep-mc-kitchen-grill',
      phase: 'active',
      type: 'quiz',
      title: 'Remember: Burger Assembly Sequence',
      elaborativeCue: 'Think "Toast → Sauce → Toppings → Patty → Wrap": repeatable rhythm beats rushing.',
      hideCueOnRecall: true,
      sequenceSteps: [
        'Place toasted bun inside open wrapper',
        'Apply exact sauce dose and crisp toppings',
        'Add hot cheese/patty using clean cooked-food tongs',
        'Close bun, wrap snug, and slide to the landing zone',
      ],
      prompt: 'Why does every kitchen follow the exact same burger build order?',
      options: [
        { id: 'a', label: 'Muscle memory cuts missed toppings and speeds up peak lunch lines.' },
        { id: 'b', label: 'So new hires can never learn other stations.' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Yes! Standard steps turn peak rush into calm, repeatable teamwork.',
        b: 'Standardization actually makes cross-training *easier* across shifts.',
      },
    },
    {
      id: 'mc-s2-applied',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s2-applied-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s2-applied-b-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s2-applied-gemini.mp3',
      conceptId: 'ep-mc-kitchen-grill',
      phase: 'applied',
      type: 'choice',
      title: 'Grill Check: Custom "No Pickle" Tag',
      prompt: 'A printed sticker flashes "NO PICKLE — NO ONION". You notice pickles already sat on the bun. What is your move?',
      options: [
        { id: 'a', label: 'Swap to a fresh clean bun/build so the guest gets an exact, uncontaminated order.' },
        { id: 'b', label: 'Pick the pickles off fast and hope the guest doesn’t taste them.' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Clean build every time—pickle juice and allergy risks don’t disappear when lifted off.',
        b: 'Always rebuild fresh; flavor transfer and allergy triggers stay behind.',
      },
    },
    makePeer(
      'mc-s2-peer',
      'ep-mc-kitchen-grill',
      'Talk It Over: First-Day Kitchen Rhythm',
      'What advice would you give a nervous brand-new hire before their very first grill/assembly rush?',
      [
        { id: 'calm', label: 'Stay Calm & Steady', keywords: ['calm', 'breathe', 'steady', 'rhythm', 'panic'] },
        { id: 'ask', label: 'Ask Early', keywords: ['ask', 'help', 'call', 'team', 'communicate'] },
        { id: 'accuracy', label: 'Accuracy Builds Speed', keywords: ['accurate', 'right', 'order', 'mistake', 'remake'] },
      ],
      [
        { id: 'ms2-a', name: 'Devon Brooks', role: 'Trainer', themes: ['calm', 'accuracy'], text: 'Smooth is fast—accuracy first, speed shows up naturally by shift three.' },
        { id: 'ms2-b', name: 'Rosa Alvarez', role: 'Shift Manager', themes: ['ask'], text: 'Call out "Need backup!" early instead of waiting until six screens turn red.' },
        { id: 'ms2-c', name: 'Tessa Park', role: 'Drive-Thru Ace', themes: ['accuracy'], text: 'Reading each grill sticker twice saves three remakes later.' },
        { id: 'ms2-d', name: 'Sam T.', role: 'New Hire', themes: ['calm', 'ask'], text: 'Knowing the whole crew wants you to succeed takes half the stress away.' },
      ]
    ),

    // ================= SHIFT 3: Fries, Drinks & Drive-Thru (All 6 Modes) =================
    {
      id: 'mc-s3-meaningful',
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s3-meaningful-gemini.mp3',
      conceptId: 'ep-mc-fries-drinks',
      phase: 'meaningful',
      type: 'info',
      jitMicroIds: ['micro-drive-thru-timers'],
      title: 'Tessa’s Headset & Fry Rhythm',
      narrationText:
        'Drive-Thru Ace Tessa Park slips a headset onto your ear. "Fries go down BEFORE you wait to run out, drinks get firm lids, and a 3-second order read-back stops a 90-second remake at the window."',
    },
    {
      id: 'mc-s3-motivational',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s3-motivational-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s3-motivational-b-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s3-motivational-gemini.mp3',
      conceptId: 'ep-mc-fries-drinks',
      phase: 'motivational',
      type: 'choice',
      title: 'The Missing Napkin / Sauce Trap',
      prompt: 'Why is checking napkins, straws, and dipping sauce BEFORE handing out the bag worth two extra seconds?',
      options: [
        { id: 'a', label: 'Guests driving away with missing items lose trust and slow down the window when they loop back.' },
        { id: 'b', label: 'It makes the bag heavier so it won’t blow away.' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Exact—complete bags drive repeat trust and smoother throughput.',
        b: 'It’s all about guest delight and avoiding return headaches.',
      },
    },
    {
      id: 'mc-s3-multisensory',
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s3-multisensory-gemini.mp3',
      conceptId: 'ep-mc-fries-drinks',
      phase: 'multisensory',
      type: 'info',
      title: 'Listening Through Headset Noise',
      narrationText:
        'Listen closely for sizes, ice preferences, allergies, and sauce counts—then repeat back the tricky item once before confirming the total.',
    },
    {
      id: 'mc-s3-active',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s3-active-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s3-active-b-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s3-active-gemini.mp3',
      conceptId: 'ep-mc-fries-drinks',
      phase: 'active',
      type: 'quiz',
      title: 'Remember: Drive-Thru Best Practices',
      elaborativeCue: 'Think "Greet → Read-Back → Check Bag → Warm Send-Off".',
      hideCueOnRecall: true,
      prompt: 'Which habit prevents the MOST drive-thru remakes during peak hours?',
      options: [
        { id: 'a', label: 'A quick 3-second read-back on custom or large orders before sending the car forward.' },
        { id: 'b', label: 'Guessing the drink size without asking.' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Yes! One fast read-back beats a stalled pickup line every time.',
        b: 'Guessing guarantees frustrated guests and wasted drinks.',
      },
    },
    {
      id: 'mc-s3-applied',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s3-applied-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s3-applied-b-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s3-applied-gemini.mp3',
      conceptId: 'ep-mc-fries-drinks',
      phase: 'applied',
      type: 'choice',
      title: 'Cup Lid Safety Check',
      prompt: 'You hand a hot coffee to a driver. What is the single most important safety check before letting go?',
      options: [
        { id: 'a', label: 'Confirm the lid is snapped down completely, use a sleeve/tray if needed, and ensure the driver has a firm grip.' },
        { id: 'b', label: 'Toss it through the window fast to shave 1 second off the timer.' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Safe handoffs protect guests from burns and keep drive-thru running smoothly.',
        b: 'Never rush a hot beverage handoff.',
      },
    },
    makePeer(
      'mc-s3-peer',
      'ep-mc-fries-drinks',
      'Talk It Over: Friendly vs. Fast Headset Tone',
      'How do you sound genuinely friendly on the headset even when ten cars are waiting?',
      [
        { id: 'smile', label: 'Warm Tone & Smile', keywords: ['smile', 'voice', 'warm', 'tone', 'friendly'] },
        { id: 'clarity', label: 'Clear & Concise Words', keywords: ['clear', 'short', 'slow', 'repeat', 'accurate'] },
        { id: 'calm', label: 'Steady Under Pressure', keywords: ['calm', 'rush', 'breath', 'stress', 'steady'] },
      ],
      [
        { id: 'ms3-a', name: 'Tessa Park', role: 'Drive-Thru Ace', themes: ['smile', 'clarity'], text: 'Smiling actually changes how your voice sounds through the mic—short, cheerful sentences work wonders.' },
        { id: 'ms3-b', name: 'Devon Brooks', role: 'Trainer', themes: ['calm'], text: 'Pause for half a second before hitting the mic so you never sound rushed or breathless.' },
        { id: 'ms3-c', name: 'Rosa Alvarez', role: 'Shift Manager', themes: ['clarity'], text: 'Clear read-backs make guests feel heard AND protect your line timer.' },
        { id: 'ms3-d', name: 'Priya S.', role: 'Crew Member', themes: ['smile', 'calm'], text: 'Treating each car like the first guest of the day keeps the shift fun.' },
      ]
    ),

    // ================= SHIFT 4: Front Counter & Peak Lunch Rush (All 6 Modes) =================
    {
      id: 'mc-s4-meaningful',
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s4-meaningful-gemini.mp3',
      conceptId: 'ep-mc-front-counter',
      phase: 'meaningful',
      type: 'info',
      title: '12:05 PM: Peak Lunch Hits',
      narrationText:
        'The dining room fills in ten minutes flat. Tessa nods toward your register: "One guest at a time, clear eye contact, read back tricky orders, and pass the bag with a smile."',
    },
    {
      id: 'mc-s4-motivational',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s4-motivational-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s4-motivational-b-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s4-motivational-gemini.mp3',
      conceptId: 'ep-mc-front-counter',
      phase: 'motivational',
      type: 'choice',
      title: 'The Hidden Cost of Rushing',
      prompt: 'If pushing speed to 100% causes 1 in 4 orders to go out wrong, what actually happens to the line?',
      options: [
        { id: 'a', label: 'The line slows WAY down because remakes interrupt fresh orders and frustrate guests.' },
        { id: 'b', label: 'Everyone leaves happier because they got the wrong bag quickly.' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Right! Accuracy IS speed—zero remakes keeps the line flying.',
        b: 'Wrong bags always cost extra time and trust.',
      },
    },
    {
      id: 'mc-s4-multisensory',
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s4-multisensory-gemini.mp3',
      conceptId: 'ep-mc-front-counter',
      phase: 'multisensory',
      type: 'rush_sim',
      title: 'Mission Control: Lunch Rush Station Sim',
      prompt: 'Balance line speed, order read-back checks, and warm greetings to clear Friday Lunch Rush with green KPIs!',
    },
    {
      id: 'mc-s4-active',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s4-active-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s4-active-b-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s4-active-gemini.mp3',
      conceptId: 'ep-mc-front-counter',
      phase: 'active',
      type: 'quiz',
      title: 'Remember: Three Pillars of Peak Rush',
      elaborativeCue: 'Think "S.A.G.": Speed, Accuracy, Guest Care.',
      hideCueOnRecall: true,
      prompt: 'Which combination wins Friday Lunch Rush consistently?',
      options: [
        { id: 'a', label: 'Balanced line speed + quick order read-back + warm eye contact.' },
        { id: 'b', label: 'Max speed with zero read-backs and zero greetings.' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Nailed it—balanced rhythm wins all three KPIs.',
        b: 'Max speed with zero checks tanks both accuracy and guest satisfaction.',
      },
    },
    {
      id: 'mc-s4-applied',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s4-applied-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s4-applied-b-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s4-applied-gemini.mp3',
      conceptId: 'ep-mc-front-counter',
      phase: 'applied',
      type: 'choice',
      title: 'Mobile Order Bottleneck',
      prompt: 'A mobile pickup guest waves their phone politely while waiting beside a busy register line. Best next step?',
      options: [
        { id: 'a', label: 'Acknowledge them with a quick smile ("I’ll check that number right after this guest!") and call out completed bag numbers clearly.' },
        { id: 'b', label: 'Ignore them completely until the line disappears.' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'A 3-second acknowledgement cuts perceived wait time dramatically.',
        b: 'Feeling ignored is the #1 trigger for frustrated counter guests.',
      },
    },
    makePeer(
      'mc-s4-peer',
      'ep-mc-front-counter',
      'Talk It Over: Helping a Stressed Teammate',
      'During lunch rush, you see a teammate overwhelmed at drinks while your station has a brief 30-second gap. What do you do?',
      [
        { id: 'teamwork', label: 'Jump In & Support', keywords: ['help', 'cover', 'jump', 'team', 'assist'] },
        { id: 'comms', label: 'Communicate Clearly', keywords: ['ask', 'tell', 'say', 'communicate', 'zone'] },
        { id: 'focus', label: 'Keep Own Station Safe', keywords: ['safety', 'timer', 'own', 'balance', 'back'] },
      ],
      [
        { id: 'ms4-a', name: 'Devon Brooks', role: 'Trainer', themes: ['teamwork', 'comms'], text: 'Say "I’ll lid these two sodas for you!" so you never bump into each other.' },
        { id: 'ms4-b', name: 'Rosa Alvarez', role: 'Shift Manager', themes: ['focus', 'teamwork'], text: 'Flexing into open gaps—then popping right back to your post—is what makes great crews shine.' },
        { id: 'ms4-c', name: 'Tessa Park', role: 'Drive-Thru Ace', themes: ['comms'], text: 'Quick clear callouts prevent double-made drinks.' },
        { id: 'ms4-d', name: 'Eli R.', role: 'Crew Member', themes: ['teamwork'], text: 'Having someone step in for 30 seconds turns a stressful shift into a proud one.' },
      ]
    ),

    // ================= SHIFT 5: Upset Guest Recovery & Closeout (All 6 Modes) =================
    {
      id: 'mc-s5-meaningful',
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s5-meaningful-gemini.mp3',
      conceptId: 'ep-mc-upset-guest',
      phase: 'meaningful',
      type: 'info',
      jitMicroIds: ['micro-last-framework'],
      title: 'When Things Go Wrong at 1:10 PM',
      narrationText:
        'A tired parent steps back to the counter holding a cold sandwich. Rosa whispers beside you: "Stay calm, listen first, apologize warmly, fix it fast, and thank them. You never have to handle yelling alone—call me anytime."',
    },
    {
      id: 'mc-s5-motivational',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s5-motivational-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s5-motivational-b-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s5-motivational-gemini.mp3',
      conceptId: 'ep-mc-upset-guest',
      phase: 'motivational',
      type: 'choice',
      title: 'Why Listening Beats Defending',
      prompt: 'Why does arguing back ("Our kitchen didn’t miss that!") usually escalate an upset guest?',
      options: [
        { id: 'a', label: 'It makes the guest feel dismissed; listening and fixing turns frustration into loyalty.' },
        { id: 'b', label: 'Guests actually love debating who is at fault while hungry.' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Exactly—solve the meal first, never try to "win" an argument.',
        b: 'Hungry guests just want to feel heard and get the right meal.',
      },
    },
    {
      id: 'mc-s5-multisensory',
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s5-multisensory-gemini.mp3',
      conceptId: 'ep-mc-upset-guest',
      phase: 'multisensory',
      type: 'info',
      title: 'Closeout Safety Checklist',
      narrationText:
        'As the rush fades, finish strong: wipe and sanitize surfaces with the right cloth, lock cold storage doors tightly, verify labels/dates, and leave the station ready for the next crew.',
    },
    {
      id: 'mc-s5-active',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s5-active-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s5-active-b-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s5-active-gemini.mp3',
      conceptId: 'ep-mc-upset-guest',
      phase: 'active',
      type: 'quiz',
      title: 'Remember: Order of L.A.S.T. Recovery',
      elaborativeCue: 'Think "L-A-S-T": Listen → Apologize → Solve → Thank.',
      hideCueOnRecall: true,
      sequenceSteps: [
        'Listen calmly without interrupting',
        'Apologize genuinely for the mistake',
        'Solve fast (remake fresh, swap, or grab your manager)',
        'Thank the guest for letting you make it right',
      ],
      prompt: 'What is the VERY FIRST step when an upset guest brings back a wrong order?',
      options: [
        { id: 'a', label: 'Listen calmly without interrupting or getting defensive.' },
        { id: 'b', label: 'Blame the drive-thru screen immediately.' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Yes! Listening drops tension immediately so you can solve fast.',
        b: 'Never deflect blame—own the fix calmly.',
      },
    },
    {
      id: 'mc-s5-applied',
      feedbackAudioByOptionId: {
        'a': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s5-applied-a-gemini.mp3',
        'b': 'https://storage.googleapis.com/crowdtutor-media/audio/mc-fb-mc-s5-applied-b-gemini.mp3',
      },
      audioUrl: 'https://storage.googleapis.com/crowdtutor-media/audio/mc-mc-s5-applied-gemini.mp3',
      conceptId: 'ep-mc-upset-guest',
      phase: 'applied',
      type: 'choice',
      title: 'Know When to Escalate to Rosa',
      prompt: 'A guest starts shouting profanity and refusing to step back from the counter. What should a crew member do?',
      options: [
        { id: 'a', label: 'Stay calm, step back safely, and immediately bring over the Shift Manager (Rosa)—crew never have to absorb abuse.' },
        { id: 'b', label: 'Shout back louder until they leave.' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Spot on—your safety and dignity come first; escalating abusive behaviour is ALWAYS the right call.',
        b: 'Never escalate with yelling—call your manager right away.',
      },
    },
    makePeer(
      'mc-s5-peer',
      'ep-mc-upset-guest',
      'Talk It Over: Turning a Rough Moment Around',
      'Think of a time a store fixed your mistake kindly—how would you bring that exact energy to your shift?',
      [
        { id: 'empathy', label: 'Empathy & Warmth', keywords: ['empathy', 'listen', 'kind', 'calm', 'sorry'] },
        { id: 'ownership', label: 'Fast Ownership', keywords: ['fix', 'remake', 'fast', 'solve', 'own'] },
        { id: 'boundaries', label: 'Safe Boundaries', keywords: ['manager', 'rosa', 'safe', 'respect', 'escalate'] },
      ],
      [
        { id: 'ms5-a', name: 'Rosa Alvarez', role: 'Shift Manager', themes: ['empathy', 'boundaries'], text: 'Warmth solves 90% of issues; for the tough 10%, step back and let me take over.' },
        { id: 'ms5-b', name: 'Tessa Park', role: 'Drive-Thru Ace', themes: ['ownership'], text: 'Fixing a mistake quickly without making someone feel awkward creates regulars for life.' },
        { id: 'ms5-c', name: 'Devon Brooks', role: 'Trainer', themes: ['empathy', 'ownership'], text: 'A quick "I’m so sorry about that, let me get a fresh hot one going right now!" works magic.' },
        { id: 'ms5-d', name: 'Maya C.', role: 'Crew Member', themes: ['boundaries'], text: 'Knowing managers have your back lets you stay genuinely kind.' },
      ]
    ),
  ],
};
