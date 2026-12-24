import rocketHeroLaunch from '../assets/rockets/rocket-hero-launch.jpg';
import rocketCutawayParts from '../assets/rockets/rocket-cutaway-parts.jpg';
import rocketBalloonThrust from '../assets/rockets/rocket-balloon-thrust.jpg';

const AUDIO_BASE = 'https://storage.googleapis.com/crowdtutor-media/audio';

/**
 * Grade 4 Showcase Demo: Rockets — What They Are, How They're Made & Reaching Space.
 * Accessible via `?demo=rockets` or `#/demo/rockets`.
 *
 * Text + AI illustrations + verified YouTube videos + custom Imagineer widgets first.
 * Narration MP3s intentionally deferred until the user reviews and selects a voice.
 */
export const ROCKETS_GRADE4_DEMO = {
  schemaVersion: '2.1.0',
  locale: 'en-CA',
  targetAge: 'Grade 4 (ages 9–10)',
  contentRating: 'G',
  contentWarnings: [],
  packageId: 'rockets-grade4-demo',
  version: 1,
  title: 'Blast Off! How Rockets Work',
  subtitle: 'Grade 4 Space Science · Interactive Imagineer Demo',
  isDemo: true,
  overviewTrailer: {
    imageUrl: rocketHeroLaunch,
    audioUrl: `${AUDIO_BASE}/rockets-trailer-gemini.mp3`,
    headline: 'How Can a Giant Tube Beat Gravity All the Way to Space?',
    hookQuestion:
      'Have you ever let go of a blown-up balloon and watched it zoom wildly around the room? Believe it or not, giant space rockets use that exact same trick to climb 100 kilometres straight up into the stars!',
    teaserBeats: [
      'Watch a real science video and spot how pushing DOWN makes a rocket shoot UP.',
      'Build and label the 5 main parts inside a rocket cutaway diagram.',
      'Run Mission Control: tweak thrust, weight, and booster drops to launch into orbit!',
    ],
    keyTakeaways: [
      'Explain how rockets push themselves upward using action and reaction.',
      'Name the 5 main parts of a rocket and what each part does.',
      'Test how thrust, payload weight, and staging help a rocket reach space.',
    ],
    estimatedMinutes: 10,
    cliffhanger: 'Ready to count down? Grab your helmet and let’s blow up a balloon first!',
  },
  successCriteria: {
    requiredMediumCount: 3,
    requiredHardCount: 0,
    requireAllConcepts: true,
    summary:
      'Explore all 3 rocket missions—label the rocket anatomy, reach space in the Thrust Simulator, and finish your peer space chat.',
  },
  remedialActivities: [],
  concepts: [
    {
      id: 'what-is-a-rocket',
      title: '1. What Is a Rocket?',
      role: 'core',
      introAudioUrl: `${AUDIO_BASE}/intro-rocket-what-gemini.mp3`,
      summary: 'How rockets push super-hot gas downward to zoom upward (just like a balloon!).',
    },
    {
      id: 'how-rockets-are-made',
      title: '2. How Are Rockets Made?',
      role: 'core',
      introAudioUrl: `${AUDIO_BASE}/intro-rocket-made-gemini.mp3`,
      summary: 'Inside the 5 main parts of a space rocket and why most of it is fuel tanks.',
    },
    {
      id: 'reaching-space',
      title: '3. How Do Rockets Get to Space?',
      role: 'core',
      introAudioUrl: `${AUDIO_BASE}/intro-rocket-space-gemini.mp3`,
      summary: 'Beating gravity, dropping empty stages, and climbing past the 100 km line to space.',
    },
    {
      id: 'grade4-science-connections',
      title: '4. Grade 4 Science Connections (SK · MB · ON)',
      role: 'core',
      introAudioUrl: `${AUDIO_BASE}/intro-rocket-g4-gemini.mp3`,
      summary: 'How rockets connect directly to Light, Sound, Rocks & Minerals, Habitats, and Pulleys & Gears!',
    },
  ],
  activities: [
    {
      id: 'rockets-intro-balloon',
      conceptId: 'what-is-a-rocket',
      phase: 'meaningful',
      type: 'info',
      isMonologue: true,
      title: 'The Balloon Trick',
      imageUrl: rocketHeroLaunch,
      audioUrl: `${AUDIO_BASE}/rockets-intro-balloon-gemini.mp3`,
      narrationText:
        'Imagine standing on a grassy hill holding a big blue balloon. You pinch the end shut so the air stays trapped inside. The second you let go—WHOOSH! Air shoots backward out the opening, and the balloon rockets forward through the sky. A space rocket is really just a super-strong metal tube doing that same push trick with hot glowing gas instead of plain air.',
      callouts: [
        'Push DOWN with gas → get pushed UP into the sky!',
        'Scientists call this rule Action and Reaction (Newton’s Third Law).',
      ],
    },
    {
      id: 'rockets-balloon-choice',
      conceptId: 'what-is-a-rocket',
      phase: 'meaningful',
      type: 'choice',
      title: 'Spot the Secret Push',
      imageUrl: rocketBalloonThrust,
      questionAudioUrl: `${AUDIO_BASE}/rockets-balloon-choice-gemini.mp3`,
      feedbackAudioByOptionId: {
        a: `${AUDIO_BASE}/fb-rockets-balloon-a-gemini.mp3`,
        b: `${AUDIO_BASE}/fb-rockets-balloon-b-gemini.mp3`,
        c: `${AUDIO_BASE}/fb-rockets-balloon-c-gemini.mp3`,
      },
      narrationText:
        'Look at the balloon on the left and the rocket on the right. When a rocket launches off the pad, it shoots roaring fire straight down toward the ground.',
      prompt: 'What actually pushes the rocket UP into the sky?',
      options: [
        {
          id: 'a',
          label: 'The hot gas blasting DOWN pushes the rocket back UP (action and reaction).',
        },
        {
          id: 'b',
          label: 'The rocket’s wings scoop air up like an airplane.',
        },
        {
          id: 'c',
          label: 'Giant magnets on the launch pad throw it into space.',
        },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Bullseye! Just like your zooming balloon, blasting gas DOWN forces the rocket straight UP—even in space where there is no air!',
        b: 'Airplanes need air under their wings, but rockets fly right through empty space where there is no air to scoop.',
        c: 'Launch pads hold rockets steady until liftoff—they do not use magnets to fling them upward.',
      },
    },
    {
      id: 'rockets-video-scishow',
      conceptId: 'what-is-a-rocket',
      phase: 'multisensory',
      type: 'video_concept_map',
      title: 'Watch: How Do Rockets Fly?',
      audioUrl: `${AUDIO_BASE}/rockets-video-scishow-gemini.mp3`,
      prompt: 'Watch this SciShow Kids clip and sort each force idea as it appears!',
      videoId: 'Lti6a_YYQl0',
      dyads: [
        {
          id: 'dyad-1',
          center: 'Rocket Liftoff',
          left: 'Gravity pulls down',
          right: 'Thrust pushes up',
          correctSide: 'right',
          relationLabel: 'Wins at launch',
          startSeconds: 10,
          endSeconds: 40,
          feedback: 'To leave the pad, upward thrust has to be stronger than downward gravity!',
        },
        {
          id: 'dyad-2',
          center: 'In Empty Space',
          left: 'Needs air to burn',
          right: 'Carries own oxygen',
          correctSide: 'right',
          relationLabel: 'Why it works',
          startSeconds: 45,
          endSeconds: 90,
          feedback: 'Space has no air, so rockets pack their own oxygen tank right beside the fuel.',
        },
      ],
      sources: [
        {
          title: 'SciShow Kids — How Do Rockets Fly?',
          url: 'https://www.youtube.com/watch?v=Lti6a_YYQl0',
        },
      ],
    },
    {
      id: 'rockets-anatomy-builder',
      conceptId: 'how-rockets-are-made',
      phase: 'multisensory',
      type: 'rocket_anatomy',
      title: 'Build & Label a Rocket',
      imageUrl: rocketCutawayParts,
      audioUrl: `${AUDIO_BASE}/rockets-anatomy-gemini.mp3`,
      prompt: 'Tap each glowing number on the rocket cutaway and match it to the right rocket part!',
      parts: [
        {
          id: 'nose_cone',
          label: 'Nose Cone',
          role: 'The pointy tip at the top that slices smoothly through the air.',
          hotspot: { top: '12%', left: '50%' },
        },
        {
          id: 'payload',
          label: 'Payload Bay',
          role: 'The safe room near the top that carries satellites, rovers, or astronauts.',
          hotspot: { top: '28%', left: '50%' },
        },
        {
          id: 'fuel_tanks',
          label: 'Fuel & Oxidizer Tanks',
          role: 'Two giant middle tanks holding fuel AND oxygen—most of a rocket’s weight!',
          hotspot: { top: '52%', left: '50%' },
        },
        {
          id: 'engine',
          label: 'Engine Nozzle',
          role: 'The bell-shaped bottom piece that blasts super-hot gas straight downward.',
          hotspot: { top: '79%', left: '50%' },
        },
        {
          id: 'fins',
          label: 'Fins',
          role: 'The side wings at the bottom that keep the rocket flying straight without wobbling.',
          hotspot: { top: '82%', left: '24%' },
        },
      ],
    },
    {
      id: 'rockets-remember-recall',
      conceptId: 'how-rockets-are-made',
      phase: 'active',
      type: 'quiz',
      title: 'Remember: Rocket Parts & Launch Order',
      questionAudioUrl: `${AUDIO_BASE}/rockets-remember-gemini.mp3`,
      feedbackAudioByOptionId: {
        a: `${AUDIO_BASE}/fb-rockets-remember-a-gemini.mp3`,
        b: `${AUDIO_BASE}/fb-rockets-remember-b-gemini.mp3`,
        c: `${AUDIO_BASE}/fb-rockets-remember-c-gemini.mp3`,
      },
      elaborativeCue:
        'Top to bottom, think of a pencil wearing a backpack: Nose Cone tip slices air → Payload carries cargo → Giant Tanks feed fuel + oxygen → Engine blasts gas down → Fins keep it straight.',
      hideCueOnRecall: true,
      recallFormat: 'delayed_cue_mcq',
      sequenceSteps: [
        '3-2-1 Ignition: Engines blast hot gas downward',
        'Liftoff: Thrust beats gravity and the rocket climbs',
        'Booster Drop: Empty lower tank falls away to save weight',
        'Space (100 km): Upper stage reaches orbit and releases satellite',
      ],
      prompt: 'Rockets fly where there is NO air at all. What makes up MOST of a rocket’s weight on the launch pad?',
      options: [
        {
          id: 'a',
          label: 'Heavy fuel and oxidizer (oxygen) packed inside giant middle tanks.',
        },
        {
          id: 'b',
          label: 'Solid steel walls ten times thicker than a car.',
        },
        {
          id: 'c',
          label: 'Extra paint and decorations covering the nose cone.',
        },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'You got it! Engineers build rocket walls out of super-light aluminum or carbon fibre so almost ALL the weight is fuel and oxygen.',
        b: 'Heavy steel would trap the rocket on the pad! Rocket shells are made surprisingly thin and light.',
        c: 'Rocket engineers actually keep paint super light (or skip it altogether) to save every kilogram!',
      },
    },
    {
      id: 'rockets-altitude-scrubber',
      conceptId: 'reaching-space',
      phase: 'meaningful',
      type: 'timeline_scrubber',
      title: 'Climb to Space! Altitude Explorer',
      audioUrl: `${AUDIO_BASE}/rockets-altitude-gemini.mp3`,
      prompt: 'Slide through the sky from the launch pad to orbit—find the exact height where official space begins (the Kármán Line)!',
      targetEventId: 'alt-space',
      events: [
        {
          id: 'alt-pad',
          year: '0 km',
          label: 'Launch Pad',
          summary: 'Engines roar to life and push harder than Earth’s gravity.',
        },
        {
          id: 'alt-jet',
          year: '10 km',
          label: 'Airliner Sky',
          summary: 'About as high as passenger jets fly—there is still plenty of air here.',
        },
        {
          id: 'alt-strat',
          year: '35 km',
          label: 'Stratosphere',
          summary: 'The sky turns dark blue and weather balloons float gently around you.',
        },
        {
          id: 'alt-space',
          year: '100 km',
          label: 'Kármán Line (Space!)',
          summary: 'Official edge of space! Air is too thin for airplane wings—only rockets work here.',
        },
        {
          id: 'alt-orbit',
          year: '408 km',
          label: 'Low Earth Orbit',
          summary: 'Home of the International Space Station, zooming sideways around Earth!',
        },
      ],
    },
    {
      id: 'rockets-video-abc',
      conceptId: 'reaching-space',
      phase: 'multisensory',
      type: 'video_concept_map',
      title: 'Watch: How Rockets Reach Orbit',
      audioUrl: `${AUDIO_BASE}/rockets-video-abc-gemini.mp3`,
      prompt: 'Watch this short Science ABC explainer to see why rockets curve sideways to stay in space!',
      videoId: 'jI-HeXhsUIg',
      dyads: [
        {
          id: 'dyad-orb-1',
          center: 'Empty Booster Tank',
          left: 'Keep dragging it up',
          right: 'Drop it mid-flight',
          correctSide: 'right',
          relationLabel: 'Smart staging',
          startSeconds: 15,
          endSeconds: 50,
          feedback: 'Dropping empty tanks makes the rest of the rocket much lighter and faster!',
        },
      ],
      sources: [
        {
          title: 'Science ABC — Rocket Science: How Rockets Work',
          url: 'https://www.youtube.com/watch?v=jI-HeXhsUIg',
        },
      ],
    },
    {
      id: 'rockets-thrust-simulator',
      conceptId: 'reaching-space',
      phase: 'applied',
      type: 'thrust_sim',
      title: 'Mission Control: Launch to Space!',
      audioUrl: `${AUDIO_BASE}/rockets-sim-gemini.mp3`,
      prompt:
        'You are the Grade 4 Launch Director! Adjust Engine Thrust, Payload Weight, and Booster Staging to cross the 100 km Kármán Line.',
      simulationMeta: {
        role: 'Mission Control Launch Director',
        stakes: 'Get your weather satellite safely past 100 km into space without running out of lift.',
        stageCount: 2,
        iterationPrompt: 'If your rocket stays on the pad or stops in the clouds, tweak thrust, weight, or staging and try again!',
      },
    },
    {
      id: 'rockets-peer-debate',
      conceptId: 'reaching-space',
      phase: 'peer',
      type: 'peer_commons',
      title: 'Talk It Over: Would You Drop the Booster?',
      questionAudioUrl: `${AUDIO_BASE}/rockets-peer-gemini.mp3`,
      prompt:
        'If you were designing a rocket for a class mission to space, what is the single smartest way to make sure it reaches 100 km—bigger engines, lighter cargo, or dropping empty stages?',
      rubric: [
        'Pick one idea and explain why it helps',
        'Mention thrust, weight, fuel, or staging',
        'Connect to a classmate’s idea in Stage 3',
      ],
      placeholder: 'I think the smartest trick is...',
      minInitialChars: 35,
      minSynthesisChars: 45,
      themeClusters: [
        {
          id: 'staging',
          label: 'Dropping Empty Stages',
          keywords: ['stage', 'staging', 'drop', 'booster', 'empty', 'shed', 'fall away'],
        },
        {
          id: 'thrust_fuel',
          label: 'Bigger Thrust & Fuel',
          keywords: ['thrust', 'engine', 'fuel', 'power', 'push', 'blast', 'stronger'],
        },
        {
          id: 'light_weight',
          label: 'Lighter Materials & Payload',
          keywords: ['light', 'lighter', 'weight', 'heavy', 'payload', 'aluminum', 'cargo', 'less'],
        },
        {
          id: 'reuse_earth',
          label: 'Safety & Reusing Rockets',
          keywords: ['reuse', 'land', 'safe', 'save', 'money', 'earth', 'recycle', 'again'],
        },
      ],
      peerResponses: [
        {
          id: 'peer-maya',
          name: 'Maya L.',
          role: 'Grade 4 Engineer',
          themes: ['staging', 'light_weight'],
          text: 'I would drop the empty booster stage! Once the fuel is all gone, that huge tank is just dead weight pulling the rocket backward.',
        },
        {
          id: 'peer-leo',
          name: 'Leo P.',
          role: 'Rocket Fan',
          themes: ['thrust_fuel'],
          text: 'I like building super-strong engines with tons of thrust! If you push harder right from the pad, you can lift heavier satellites without worrying.',
        },
        {
          id: 'peer-aisha',
          name: 'Aisha R.',
          role: 'Materials Explorer',
          themes: ['light_weight'],
          text: 'My favourite trick is using super-light aluminum walls and packing a tiny satellite. Every kilogram you trim makes getting to space way easier.',
        },
        {
          id: 'peer-noah',
          name: 'Noah B.',
          role: 'Space Saver',
          themes: ['reuse_earth', 'staging'],
          text: 'Dropping boosters is smart, AND if we land them safely back on Earth so we can reuse them again, launches save money and make less space trash!',
        },
      ],
    },
    {
      id: 'rockets-sk-mb-on-bridge',
      conceptId: 'grade4-science-connections',
      phase: 'meaningful',
      type: 'info',
      title: 'Rockets Meet Grade 4 Science!',
      audioUrl: `${AUDIO_BASE}/rockets-grade4-bridge-gemini.mp3`,
      narrationText:
        'A single rocket launch sneaks almost every Grade 4 science topic right onto the launch pad! Brilliant white-orange exhaust creates intense artificial light, and sunlight reflects off shiny solar panels in orbit. Launch engines are SO loud their vibrations could shake a rocket apart—so engineers spray huge waterfalls of water under the pad to muffle the sound waves. Once you reach empty space, there is no air left to vibrate, so it turns completely silent. Even the rocket body comes from rocks and minerals: lightweight aluminum mined from bauxite ore and heat-shield ceramic tiles made from silica sand. Launch-tower winches even use pulleys and gears to lift rockets into place, while Earth-watching satellites help protect coastal wildlife habitats and forests below!',
      callouts: [
        'Light (LI4 / MB C2 / ON): Artificial exhaust light, sunlight reflecting off solar panels, and shaded vs. transparent visors.',
        'Sound (SO4 / MB C3 / ON): Water deluge muffles launch vibrations—and empty space is completely silent!',
        'Rocks & Minerals (RM4 / MB C4 / ON): Aluminum from bauxite ore, silica ceramic heat-shield tiles, and rovers studying Moon/Mars rocks.',
        'Habitats (HC4 / MB C1 / ON): Wildlife-safe launch pads and satellites tracking forests, fires, and oceans.',
        'Pulleys & Gears (ON Grade 4 Bonus): Launch-tower cranes, winches, and steering gears that tilt rocket nozzles.',
      ],
    },
    {
      id: 'rockets-sk-mb-on-quiz',
      conceptId: 'grade4-science-connections',
      phase: 'active',
      type: 'quiz',
      title: 'Launch-Pad Science Check',
      questionAudioUrl: `${AUDIO_BASE}/rockets-grade4-quiz-gemini.mp3`,
      feedbackAudioByOptionId: {
        a: `${AUDIO_BASE}/fb-rockets-g4-a-gemini.mp3`,
        b: `${AUDIO_BASE}/fb-rockets-g4-b-gemini.mp3`,
        c: `${AUDIO_BASE}/fb-rockets-g4-c-gemini.mp3`,
      },
      prompt: 'Why do engineers flood the launch pad with thousands of litres of water right before a rocket lifts off?',
      options: [
        {
          id: 'a',
          label: 'To absorb and muffle giant sound vibrations so they do not bounce back and damage the rocket.',
        },
        {
          id: 'b',
          label: 'To cool the clouds in outer space before the rocket arrives.',
        },
        {
          id: 'c',
          label: 'Because rockets need puddles to splash into like airplanes on a lake.',
        },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Spot on! Sound is made of vibrations travelling through air. Launch noise is powerful enough to damage the rocket, so a waterfall of water absorbs those sound waves.',
        b: 'Outer space is already freezing cold and has no clouds—the water stays right on the launch pad to dampen sound vibrations!',
        c: 'Rockets take off straight up from dry concrete pads—the water is there as a giant sound muffler, not a lake!',
      },
    },
  ],
};
