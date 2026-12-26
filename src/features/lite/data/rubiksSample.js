/**
 * Curiosity & Everyday Play Demo: "Little Hands, Big Cube"
 * Teaches adults how to solve a 3×3 Rubik's Cube in a way they can immediately
 * share with a 3-year-old — featuring 3 switchable narrative systems:
 *   1. Garden & Elevator (Yellow Sun & Daisy, Elevator Slide, Under the Fence -> Through -> Up!, 4-Beat Dance)
 *   2. Animal Hide & Seek (White Butterflies, Jumping Frogs, Hide the Puppy, Hungry Fish)
 *   3. Rhythm & Arrows (clap-and-turn beats with zero notation)
 *
 * Embeds the user's exact 3D Rubik's Cube engine via isolated `./rubiks-engine.html` iframe
 * so `dist-lite/assets/*.js` remains 100% free of Three.js.
 *
 * Accessible via `?demo=rubiks`, `#/demo/rubiks`, or `/rubiks`.
 * Text + PNG illustrations + SVG arrows + 3D cube first; Gemini TTS deferred until approved.
 */

import daisyImg from '../assets/rubiks/rubiks-daisy.png';
import elevatorImg from '../assets/rubiks/rubiks-elevator.png';
import fenceImg from '../assets/rubiks/rubiks-under-fence.png';
import danceImg from '../assets/rubiks/rubiks-dance.png';
import fishImg from '../assets/rubiks/rubiks-fish.png';

function makePeer(id, conceptId, title, prompt, clusters, peers) {
  return {
    id,
    conceptId,
    phase: 'peer',
    type: 'peer_commons',
    title,
    prompt,
    rubric: [
      'Pick one narrative metaphor you tested with the cube',
      'Explain why a 3-year-old remembers or copies it easily',
      'Respond to another parent/coach’s idea in Stage 3',
    ],
    placeholder: 'Which story clicked best when you tried it?',
    minInitialChars: 30,
    minSynthesisChars: 40,
    themeClusters: clusters,
    peerResponses: peers,
    sources: [{ title: 'You Can Do The Cube — Beginner Layer Guide', url: 'https://www.youcandothecube.com/solve-it/3-x-3-solution' }],
  };
}

export const RUBIKS_CUBE_DEMO = {
  schemaVersion: '2.1.0',
  locale: 'en-CA',
  targetAge: 'Adults Coaching Ages 3–6',
  contentRating: 'G',
  contentWarnings: [],
  packageId: 'rubiks-little-hands-demo',
  version: 1,
  title: 'Little Hands, Big Cube',
  subtitle: '3D Rubik’s Cube Quests · 3 Switchable Stories for Teaching a 3-Year-Old',
  isDemo: true,
  storyBible: {
    seriesTitle: 'Little Hands, Big Cube',
    corePremise:
      'Skip intimidating letters like R U R\' U\'. Learn the entire beginner solve through five playful levels—trying Garden & Elevator, Animal Hide & Seek, and Rhythm & Arrows side by side—so you can hand the cube to a 3-year-old with confidence and laughter.',
    tone: 'Warm, playful, patient, and triumphantly visual',
    recurringCast: [
      {
        name: 'Coach Sam',
        role: 'Parent & Playful Guide',
        motive: 'Turns tricky 3D geometry into tiny 2-second games a toddler begs to repeat.',
        firstIntroducedIn: 'ep-rk-daisy',
      },
      {
        name: 'Pip (Age 3)',
        role: 'Curious Apprentice',
        motive: 'Loves animal stories, clapping beats, and feeling proud when one click solves a puzzle.',
        firstIntroducedIn: 'ep-rk-daisy',
      },
      {
        name: 'Sunny the Center',
        role: 'Unmoving Anchor Sticker',
        motive: 'Reminds learners that centres never move—they are the fixed "homes" of every colour.',
        firstIntroducedIn: 'ep-rk-cross',
      },
    ],
    deferredNames: ['Sune', 'Sexy Move', 'OLL', 'PLL'],
  },
  overviewTrailer: {
    headline: 'Can You Teach a 3-Year-Old to Solve a Rubik’s Cube Using Stories?',
    hookQuestion:
      'Hand a toddler a scrambled Rubik’s Cube with algebra like "R U R\' U\'" and watch their eyes glaze over in two seconds. Now say: "Look—can you sneak this little sticker UNDER the fence, THROUGH the gate, and UP?" Suddenly, they’re solving a 3D puzzle on your lap.',
    teaserBeats: [
      'Level 1: Build the White Daisy around the smiling Yellow Sun—zero rules, pure matching.',
      'Level 2: Match each petal’s colour and ride the Elevator straight down to build the White Cross.',
      'Level 3: Play "Under the Fence → Through the Fence → Up!" to finish the First Layer.',
      'Level 4 & 5: One 4-beat dance ("Up, Away, Down, Back") powers the Yellow Cross, Hungry Fish, and grand finale!',
    ],
    keyTakeaways: [
      'Master the 5 core beginner stages in an interactive 3D swipe-to-turn cube.',
      'Compare 3 different narrative systems (Garden & Elevator, Animal Hide & Seek, Rhythm & Arrows) to discover what sticks best.',
      'Use one transferable 4-beat movement to unlock multiple layers without memorizing dozens of algorithms.',
    ],
    estimatedMinutes: 20,
    cliffhanger: 'Tap Yellow Down, find the sunny middle sticker, and let Level 1 bloom!',
  },
  successCriteria: {
    requiredMediumCount: 5,
    requiredHardCount: 0,
    requireAllConcepts: true,
    summary:
      'Try all 5 interactive 3D cube levels—switching between all 3 story modes—and choose the narrative you’ll share with a young learner.',
  },
  remedialActivities: [],
  concepts: [
    {
      id: 'ep-rk-warmup',
      title: 'Level 0: Wake Up the Magic Box',
      role: 'core',
      nodeKind: 'core',
      summary: 'A zero-pressure warm-up story teaching swipes, the Peek Stick, and gold hint arrows before colour matching begins.',
    },
    {
      id: 'ep-rk-daisy',
      title: 'Level 1: The White Daisy & Sunny Center',
      role: 'core',
      nodeKind: 'core',
      summary: 'Place 4 white edge petals around the yellow center—zero penalty moves, pure colour hunting.',
    },
    {
      id: 'ep-rk-cross',
      title: 'Level 2: Match & Ride the Elevator (White Cross)',
      role: 'core',
      nodeKind: 'core',
      summary: 'Spin the top until a petal matches its side center, then ride 180° down to the white bottom floor.',
    },
    {
      id: 'ep-rk-fence',
      title: 'Level 3: Under the Fence, Through & Up! (First Layer)',
      role: 'core',
      nodeKind: 'core',
      summary: 'Your signature toddler game: sneak white corners under the fence, through the gate, and hop up home.',
    },
    {
      id: 'ep-rk-dance',
      title: 'Level 4: The One-Dance Rule (Up, Away, Down, Back)',
      role: 'core',
      nodeKind: 'core',
      summary: 'One joyful 4-beat right-hand rhythm unlocks corners, middle edges, AND the Yellow Cross.',
    },
    {
      id: 'ep-rk-fish',
      title: 'Level 5: Hungry Fish & Grand Finale (Yellow Top)',
      role: 'core',
      nodeKind: 'core',
      summary: 'Spot the little yellow fish, flip Yellow Down on the 3D cube, and spin corners home to celebrate.',
    },

    // JIT Micro-Concepts (5)
    {
      id: 'micro-center-pieces',
      title: 'Centers Never Move!',
      role: 'micro',
      nodeKind: 'micro',
      summary: 'The 6 middle stickers are fixed anchors that tell every face what colour its "house" is.',
      jitEnterBridge: 'Hold the cube still for ten seconds—meet the secret rule that makes the whole puzzle click: centers never move!',
      jitReturnBridge: 'Now that you know who lives where, let’s grow the Daisy.',
    },
    {
      id: 'micro-edge-vs-corner',
      title: 'Petals (Edges) vs. Corners',
      role: 'micro',
      nodeKind: 'micro',
      summary: 'Edges have 2 stickers (petals); corners have 3 stickers (little campers). Never confuse them!',
      jitEnterBridge: 'Quick peek before riding the elevator—let’s tell a 2-sticker petal apart from a 3-sticker corner.',
      jitReturnBridge: 'Awesome! Match those petals and ride straight down.',
    },
    {
      id: 'micro-fence-analogy',
      title: 'Why "Under, Through, Up" Works',
      role: 'micro',
      nodeKind: 'micro',
      summary: 'Spatial prepositions (under, through, up) are already mastered by age 3—unlike left/right algebra.',
      jitEnterBridge: 'Wonder why toddlers nail "under the fence" instantly? Here’s the quick secret.',
      jitReturnBridge: 'Back to the cube—sneak that corner home!',
    },
    {
      id: 'micro-clock-shapes',
      title: 'Yellow Cross Shapes (Dot → L → Line → Cross)',
      role: 'micro',
      nodeKind: 'micro',
      summary: 'Spot the 4 shapes on top so you know when to turn the front door and do the 4-beat dance.',
      jitEnterBridge: 'Pause for a quick peek at the four yellow shapes hiding on top.',
      jitReturnBridge: 'Now run your 4-beat dance and watch the shape grow!',
    },
    {
      id: 'micro-bottom-layer-spin',
      title: 'Only Spin the Bottom at the End',
      role: 'micro',
      nodeKind: 'micro',
      summary: 'When flipping Yellow Down to finish corners, never rotate the whole cube—only spin the bottom layer!',
      jitEnterBridge: 'One golden warning before the finale—never spin the whole cube mid-dance!',
      jitReturnBridge: 'Steady hands! Let’s finish the cube together.',
    },
  ],
  activities: [
    // =========================================================================
    // LEVEL 0: ep-rk-warmup (Continuous Backyard Adventure Opening!)
    // =========================================================================
    {
      id: 'rk-l0-meaningful',
      conceptId: 'ep-rk-warmup',
      phase: 'meaningful',
      type: 'info',
      isMonologue: true,
      title: 'Chapter 0: Water, Clouds & Wind',
      narrationText:
        'Good morning! Before we plant any flowers in our Backyard Adventure, let’s watch the sky wake up: first, water evaporates straight UP into the white cloud. Then the wind blows the cloud across the top! Give it a spin and peek behind with the joystick.',
      sources: [{ title: 'You Can Do The Cube — First Turns Guide', url: 'https://www.youcandothecube.com/solve-it/3-x-3-solution' }],
    },
    {
      id: 'rk-l0-motivational',
      conceptId: 'ep-rk-warmup',
      phase: 'motivational',
      type: 'choice',
      jitMicroIds: ['micro-center-pieces'],
      title: 'Why Play a Warm-Up Before the Daisy?',
      prompt: 'What happens when a 3-year-old tries 3 silly wake-up turns BEFORE hearing any colour-matching rules?',
      options: [
        { id: 'a', label: 'Their fingers learn how swipes, arrows, and peeking feel—so Level 1 feels easy and fun!' },
        { id: 'b', label: 'It permanently locks the yellow center' },
        { id: 'c', label: 'It turns the cube into a triangle' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Classic invisible tutorial! Controls first, puzzle rules second = confident smiles.',
        b: 'Centers are always fixed—warm-ups simply build smooth finger confidence.',
        c: 'Still a 3×3 cube, just way more welcoming!',
      },
    },
    {
      id: 'rk-l0-multisensory',
      conceptId: 'ep-rk-warmup',
      phase: 'multisensory',
      type: 'rubiks_quest',
      title: 'Play Level 0: Wake Up the Magic Gate!',
      prompt: 'Open the full-screen 3D cube, follow the glowing gold arrow, and test the centered Peek Joystick!',
      rubiksStage: {
        presetId: 'warmup_lift_door',
        presetOptions: ['warmup_lift_door', 'warmup_spin_roof', 'warmup_front_door'],
        imageUrl: daisyImg,
        imageAlt: 'Cheerful sunny cube waking up for a backyard adventure',
        orientDown: 'white',
        completeLabel: 'Box Awake! Time to Plant the Daisy!',
        narratives: {
          garden: {
            title: 'Water Evaporates & Wind Blows the Cloud!',
            script: '"Watch the white column rise UP—water evaporating into the clouds! Then swipe the top LEFT—whoosh, the wind blows the cloud!"',
            steps: [
              { beatLabel: 'Evaporate ↑', arrow: 'up', notation: 'R' },
              { beatLabel: 'Wind Blows ←', arrow: 'left', notation: 'U' },
              { beatLabel: 'Pinwheel ↻', arrow: 'cw', notation: 'F' },
              { beatLabel: 'Ready! ✓', arrow: 'up', notation: 'win' },
            ],
          },
          animal: {
            title: 'Stretch the Sleepy Puppy Box!',
            script: '"Yawn! Lift the puppy door UP! Wiggle the Peek Stick to check if anyone’s hiding behind the bush!"',
            steps: [
              { beatLabel: 'Lift Door ↑', arrow: 'up', notation: 'R' },
              { beatLabel: 'Peek!', arrow: 'right', notation: 'peek' },
              { beatLabel: 'Snap Back', arrow: 'left', notation: 'snap' },
              { beatLabel: 'Wag Tail!', arrow: 'cw', notation: 'win' },
            ],
          },
          rhythm: {
            title: 'Swipe · Peek · Smile!',
            script: '"One easy swipe UP following the bright arrow. Wiggle the stick, let go, watch it snap right back!"',
            steps: [
              { beatLabel: 'Swipe ↑', arrow: 'up', notation: 'R' },
              { beatLabel: 'Peek Stick', arrow: 'right', notation: 'peek' },
              { beatLabel: 'Let Go', arrow: 'left', notation: 'snap' },
              { beatLabel: 'High Five!', arrow: 'up', notation: 'win' },
            ],
          },
        },
      },
      sources: [{ title: 'You Can Do The Cube — First Turns', url: 'https://www.youcandothecube.com/solve-it/3-x-3-solution' }],
    },
    {
      id: 'rk-l0-active',
      conceptId: 'ep-rk-warmup',
      phase: 'active',
      type: 'choice',
      hideCueOnRecall: true,
      elaborativeCue: 'Swipe ON the cube to turn walls; drag the centered Peek Joystick to look behind without accidental turns!',
      title: 'Quick Recall: Which Control Looks Behind?',
      prompt: 'If you want to peek at the back of the cube without accidentally twisting a row, what should your thumb drag?',
      options: [
        { id: 'a', label: 'The circular Peek Joystick in the bottom center!' },
        { id: 'b', label: 'Swipe straight across the middle of the green face' },
        { id: 'c', label: 'Close your eyes and shake the phone' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Nailed it! Cube turns walls, Peek Stick peeks around—zero accidental scrambles!',
        b: 'Swiping on the cube turns that slice—use the Peek Stick to look around.',
        c: 'Save shaking for confetti celebrations!',
      },
    },
    {
      id: 'rk-l0-applied',
      conceptId: 'ep-rk-warmup',
      phase: 'applied',
      type: 'choice',
      simulationMeta: {
        role: 'Adventure Host',
        setting: 'First 60 Seconds With a 3-Year-Old',
        goal: 'Celebrate tiny wins before starting the Daisy',
      },
      title: 'Applied Warm-Up: Accidental Wrong Turn!',
      prompt: 'During warm-up, your 3-year-old accidentally twists the wrong row. What magical feature saves the day without scolding?',
      options: [
        { id: 'a', label: 'Tap Hint—the gold arrow automatically points to the exact undo turn!' },
        { id: 'b', label: 'Restart the entire app from scratch' },
        { id: 'c', label: 'Give up on the cube forever' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Self-healing hints turn every slip into a calm, empowering comeback!',
        b: 'No reset needed—just follow the gold undo arrow or tap ↺!',
        c: 'With warm-up play, mistakes are literally part of the giggle!',
      },
    },
    makePeer(
      'rk-l0-peer',
      'ep-rk-warmup',
      'Talk It Over: Does One Continuous Story Help?',
      'Now that the cube wakes up right before planting the Daisy, riding the Elevator, sneaking Under the Fence, dancing, and feeding the Fish—did one continuous backyard story feel better than isolated drills?',
      [
        { id: 'story', label: 'Continuous story wins', keywords: ['story', 'adventure', 'garden', 'chapter', 'connected', 'kid'] },
        { id: 'warmup', label: 'Warm-up removes fear', keywords: ['warm', 'easy', 'first', 'peek', 'swipe', 'arrow'] },
        { id: 'season2', label: 'Keep competition for later', keywords: ['speed', 'timer', 'competition', 'later', 'adult', 'season'] },
      ],
      [
        { id: 'p1', name: 'Sam', stance: 'Story arc rocks', text: 'Waking the box up and ending with a Sunset Rainbow feels like reading a favourite picture book together!' },
        { id: 'p2', name: 'Maya', stance: 'Peek stick win', text: 'Starting with just 1 swipe + the Peek Stick eliminated accidental turns completely.' },
        { id: 'p3', name: 'Devon', stance: 'Save timer for S2', text: 'Keeping speedcubing competition drama for Season 2 keeps Season 1 totally joyful for toddlers.' },
        { id: 'p4', name: 'Leila', stance: 'Ready to plant!', text: 'Now when Level 1 says "plant the Daisy," hands already know the exact magic box!' },
      ]
    ),

    // =========================================================================
    // LEVEL 1: ep-rk-daisy
    // =========================================================================
    {
      id: 'rk-l1-meaningful',
      conceptId: 'ep-rk-daisy',
      phase: 'meaningful',
      type: 'info',
      isMonologue: true,
      title: 'Welcome to Level 1: Grow a Flower!',
      narrationText:
        'Start with zero rules that can break anything! Coach Sam puts the yellow center on top and tells Pip: "This is the smiling yellow sun. Can you help four white petals find their spots around the sun?" Every single toddler already understands flowers, suns, and counting to four.',
      sources: [{ title: 'You Can Do The Cube — The Daisy Stage', url: 'https://www.youcandothecube.com/solve-it/3-x-3-solution' }],
    },
    {
      id: 'rk-l1-motivational',
      conceptId: 'ep-rk-daisy',
      phase: 'motivational',
      type: 'choice',
      jitMicroIds: ['micro-center-pieces'],
      title: 'Why Yellow-Top Daisy Beats White-Top Cross (Without Swapping!)',
      prompt: 'Getting 4 white petals around White looks just as easy as around Yellow—so what is the REAL hidden advantage of starting with Yellow on top (the Daisy)?',
      options: [
        { id: 'a', label: 'If side colours don’t match on White, you have to pull petals back out—on Yellow you just spin the roof to match each twin and drop it 180° straight home with zero swapping!' },
        { id: 'b', label: 'White stickers cannot touch the white center directly' },
        { id: 'c', label: 'The Daisy finishes the entire cube in one turn' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'AHA! Yes—building the petals on White works *only* if you track Red/Blue/Orange/Green order in your head. On Yellow, the top layer spins freely so you align one twin at a time and flip down without disturbing the others!',
        b: 'They can—the catch is matching all four side colours without messing up the ones already placed.',
        c: 'It only sets up the White Cross cleanly—zero swapping headaches!',
      },
    },
    {
      id: 'rk-l1-multisensory',
      conceptId: 'ep-rk-daisy',
      phase: 'multisensory',
      type: 'rubiks_quest',
      title: 'Play Level 1: Build the White Daisy',
      prompt: 'Try all 3 narrative modes above the 3D cube and practice moving white edge petals up around the yellow center.',
      rubiksStage: {
        presetId: 'micro_equator_lift',
        presetOptions: [
          'micro_equator_lift',
          'micro_front_tilt',
          'micro_basement_flip',
          'micro_empty_slot',
          'medium_daisy_combo',
        ],
        imageUrl: daisyImg,
        imageAlt: 'A smiling yellow sun surrounded by four white daisy petals',
        orientDown: 'white',
        completeLabel: 'We Built Our White Daisy — Next Level!',
        narratives: {
          garden: {
            title: 'White Petals Around the Yellow Sun',
            script: '"Put the sunny yellow dot on top! Let’s find four white daisy petals and lift them up to hug the sun."',
            steps: [
              { beatLabel: 'Yellow Up', arrow: 'up', notation: 'Y-top' },
              { beatLabel: 'Find White', arrow: 'right', notation: 'edge' },
              { beatLabel: 'Flip Petal Up', arrow: 'cw', notation: 'R / L' },
              { beatLabel: 'Count 4!', arrow: 'up', notation: '×4' },
            ],
          },
          animal: {
            title: '4 White Butterflies Visit the Flower',
            script: '"Look, four sleepy white butterflies want to land beside the yellow flower! Flap each wing up gently."',
            steps: [
              { beatLabel: 'Find Butterfly', arrow: 'left', notation: 'edge' },
              { beatLabel: 'Flap Up!', arrow: 'up', notation: 'R / F' },
              { beatLabel: 'Check Top', arrow: 'cw', notation: 'U' },
              { beatLabel: 'All 4 Landed!', arrow: 'up', notation: '×4' },
            ],
          },
          rhythm: {
            title: 'Spot → Slide → Clap (×4)',
            script: '"White on the side? Spin it UP! One petal, clap! Two petals, clap! Three, four—bloom!"',
            steps: [
              { beatLabel: 'Spot White', arrow: 'right', notation: 'scan' },
              { beatLabel: 'Turn Up', arrow: 'up', notation: 'R' },
              { beatLabel: 'Clap!', arrow: 'cw', notation: 'pause' },
              { beatLabel: 'Next Side', arrow: 'left', notation: 'y' },
            ],
          },
        },
      },
      sources: [{ title: 'You Can Do The Cube — Daisy', url: 'https://www.youcandothecube.com/solve-it/3-x-3-solution' }],
    },
    {
      id: 'rk-l1-active',
      conceptId: 'ep-rk-daisy',
      phase: 'active',
      type: 'choice',
      hideCueOnRecall: true,
      elaborativeCue: 'Opposite of White is Yellow! That’s why the White Daisy grows around the Yellow center.',
      title: 'Quick Recall: Who Lives in the Middle?',
      prompt: 'Which center colour holds the 4 white daisy petals during Level 1?',
      options: [
        { id: 'a', label: 'Yellow' },
        { id: 'b', label: 'Blue' },
        { id: 'c', label: 'Red' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Sunny yellow! Easy to spot because it’s always opposite white.',
        b: 'Blue sits on the side—yellow is the sunny anchor directly opposite white.',
        c: 'Red sits on the side—look for the bright yellow sun on top!',
      },
    },
    {
      id: 'rk-l1-applied',
      conceptId: 'ep-rk-daisy',
      phase: 'applied',
      type: 'choice',
      simulationMeta: {
        role: 'Playful Coach',
        setting: 'Living Room Rug · First 2 Minutes',
        goal: 'Keep a 3-year-old engaged with zero frustration',
      },
      title: 'Coaching Choice: Pip Pushes a Corner Instead!',
      prompt: 'Your 3-year-old puts a white *corner* next to yellow instead of an edge petal. What is the best coaching response?',
      options: [
        { id: 'a', label: '"That’s wrong! Corners aren’t edges—redo it."' },
        { id: 'b', label: '"Ooh, cute corner camper! Our daisy petals sit straight across like a plus sign (+). Let’s hunt one on the middle row!"' },
        { id: 'c', label: 'Take the cube away and solve it silently yourself.' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Harsh correction kills curiosity fast at age 3.',
        b: 'Warm, visual, and memorable—plus-sign petals click instantly!',
        c: 'Hands-off watching teaches far less than joyful trying.',
      },
    },
    makePeer(
      'rk-l1-peer',
      'ep-rk-daisy',
      'Talk It Over: Flower, Butterflies, or Rhythm?',
      'Which Level 1 opening felt easiest to remember—and easiest to act out with a 3-year-old: White Daisy, White Butterflies, or Spot-Slide-Clap?',
      [
        { id: 'garden', label: 'Daisy / sun', keywords: ['daisy', 'flower', 'sun', 'garden', 'petal'] },
        { id: 'animal', label: 'Butterflies / animals', keywords: ['butterfly', 'animal', 'flap', 'wing', 'play'] },
        { id: 'rhythm', label: 'Clap rhythm', keywords: ['clap', 'beat', 'rhythm', 'song', 'count'] },
      ],
      [
        { id: 'p1', name: 'Maya', stance: 'Daisy wins', text: 'Every kid can draw a daisy—4 petals around a yellow sun makes instant visual sense!' },
        { id: 'p2', name: 'Leo', stance: 'Clap beat', text: 'My 3-year-old stops focusing after 10 seconds unless there’s a silly clap rhythm at each step.' },
        { id: 'p3', name: 'Tara', stance: 'Butterflies', text: 'Pretending to flap little wings up made my daughter giggle so hard she asked to shuffle twice.' },
        { id: 'p4', name: 'Devon', stance: 'Mix both', text: 'Daisy for the visual shape, clap-count 1-2-3-4 to keep hands moving!' },
      ]
    ),

    // =========================================================================
    // LEVEL 2: ep-rk-cross
    // =========================================================================
    {
      id: 'rk-l2-meaningful',
      conceptId: 'ep-rk-cross',
      phase: 'meaningful',
      type: 'info',
      isMonologue: true,
      title: 'Level 2: Match the Colour, Ride the Elevator!',
      narrationText:
        'Now every white petal has a buddy colour on its side—red, blue, orange, or green. Spin the top roof until the buddy colour matches its matching house center. Then whisper: "Ding! Time for the elevator!" Spin that front wall twice all the way down to the white bottom floor.',
      sources: [{ title: 'You Can Do The Cube — White Cross', url: 'https://www.youcandothecube.com/solve-it/3-x-3-solution' }],
    },
    {
      id: 'rk-l2-motivational',
      conceptId: 'ep-rk-cross',
      phase: 'motivational',
      type: 'choice',
      jitMicroIds: ['micro-edge-vs-corner'],
      title: 'Why Spin Twice (180°)?',
      prompt: 'After matching a white petal’s side colour to its matching center, how many quarter-turns send it down to the white bottom floor?',
      options: [
        { id: 'a', label: '1 turn (90°)' },
        { id: 'b', label: '2 turns (180° — "All the way down the elevator!")' },
        { id: 'c', label: '3 turns (270°)' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'One turn leaves the petal sideways—keep riding!',
        b: 'Ding! Two turns flip it cleanly from the top floor straight down to the white bottom floor.',
        c: 'Three turns go too far back up the other side.',
      },
    },
    {
      id: 'rk-l2-multisensory',
      conceptId: 'ep-rk-cross',
      phase: 'multisensory',
      type: 'rubiks_quest',
      title: 'Play Level 2: Elevator Slide to the White Cross',
      prompt: 'Match a side colour, then swipe that front face twice (180°) to ride straight down to the bottom!',
      rubiksStage: {
        presetId: 'micro_basement_flip',
        presetOptions: ['micro_basement_flip', 'micro_empty_slot', 'medium_daisy_combo'],
        imageUrl: elevatorImg,
        imageAlt: 'Cute red and white cube riding a green elevator down to the white bottom floor',
        orientDown: 'white',
        completeLabel: 'All 4 Elevators Down — White Cross Built!',
        narratives: {
          garden: {
            title: 'Match the House & Ride the Elevator',
            script: '"Spin the top until the two colours match like twins! Ding! Press the elevator button—turn TWICE straight down!"',
            steps: [
              { beatLabel: 'Spin Roof', arrow: 'left', notation: 'U' },
              { beatLabel: 'Twins Match!', arrow: 'right', notation: 'align' },
              { beatLabel: 'Down 1', arrow: 'cw', notation: 'F' },
              { beatLabel: 'Down 2!', arrow: 'cw', notation: 'F' },
            ],
          },
          animal: {
            title: 'Frogs Jump to Their Lilypad',
            script: '"Match the frog’s shirt to the pond colour! Then jump… jump! Splash down onto the white floor!"',
            steps: [
              { beatLabel: 'Find Pond', arrow: 'left', notation: 'U' },
              { beatLabel: 'Same Colour!', arrow: 'down', notation: 'match' },
              { beatLabel: 'Jump!', arrow: 'cw', notation: 'F' },
              { beatLabel: 'Splash!', arrow: 'cw', notation: 'F' },
            ],
          },
          rhythm: {
            title: 'Match → Flip → Flip!',
            script: '"Spin, spin, SAME! Flip-flip! Sound effects make 180° turns unforgettable."',
            steps: [
              { beatLabel: 'Spin Top', arrow: 'right', notation: 'U' },
              { beatLabel: 'SAME!', arrow: 'down', notation: 'check' },
              { beatLabel: 'Flip!', arrow: 'cw', notation: 'F' },
              { beatLabel: 'Flip!', arrow: 'cw', notation: 'F' },
            ],
          },
        },
      },
      sources: [{ title: 'You Can Do The Cube — White Cross', url: 'https://www.youcandothecube.com/solve-it/3-x-3-solution' }],
    },
    {
      id: 'rk-l2-active',
      conceptId: 'ep-rk-cross',
      phase: 'active',
      type: 'choice',
      hideCueOnRecall: true,
      elaborativeCue: 'Two colours match like twins before you turn the front wall twice (180°).',
      title: 'Quick Recall: Twin Check!',
      prompt: 'What must line up before riding the elevator down to build the White Cross?',
      options: [
        { id: 'a', label: 'The petal’s side sticker matches the center sticker right beneath it' },
        { id: 'b', label: 'All 9 stickers on the front face already match' },
        { id: 'c', label: 'The yellow center must be flipped to the side' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Exact—matching twins guarantee a perfectly solved White Cross!',
        b: 'Way too early—we only match one petal’s twin at a time.',
        c: 'Keep yellow on top until all 4 elevators ride down.',
      },
    },
    {
      id: 'rk-l2-applied',
      conceptId: 'ep-rk-cross',
      phase: 'applied',
      type: 'choice',
      simulationMeta: {
        role: 'Parent Coach',
        setting: 'Floor Mat Practice',
        goal: 'Turn an accidental turn into a teachable twin check',
      },
      title: 'Applied Check: What If One Cross Arm Looks Wrong?',
      prompt: 'After flipping all 4 petals down, the White Cross is there—yet the red petal sits next to the blue center. What happened?',
      options: [
        { id: 'a', label: 'The cube is broken' },
        { id: 'b', label: 'That petal rode the elevator before matching its twin center—just bring it back up, match, and ride down!' },
        { id: 'c', label: 'Start the entire universe over' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Nope—easy 2-second fix!',
        b: 'Playful debugging teaches kids that mistakes just mean "ride back up and check your twin."',
        c: 'Never reset when one quick elevator trip fixes it!',
      },
    },
    makePeer(
      'rk-l2-peer',
      'ep-rk-cross',
      'Talk It Over: Elevator vs. Jumping Frog',
      'Sound effects matter for toddlers! Which cue helped you nail the 180° flip most naturally: "Ding! Elevator down!" or "Jump! Splash!"?',
      [
        { id: 'elevator', label: 'Elevator ("Ding!")', keywords: ['elevator', 'ding', 'floor', 'down', 'twin'] },
        { id: 'frog', label: 'Frog ("Jump, splash!")', keywords: ['frog', 'jump', 'splash', 'lilypad', 'pond'] },
        { id: 'flip', label: 'Flip-flip rhythm', keywords: ['flip', 'double', 'two', '180', 'turn'] },
      ],
      [
        { id: 'p1', name: 'Sam', stance: 'Elevator wins', text: 'Two turns down literally feels like going from the top floor to the basement!' },
        { id: 'p2', name: 'Nina', stance: 'Jumping frogs', text: 'Saying "Jump! Splash!" gets tiny fingers turning 180° without stopping halfway at 90°.' },
        { id: 'p3', name: 'Omar', stance: 'Twin check first', text: 'The magic word is actually "TWINS!" — once they check twins, the double turn is automatic.' },
        { id: 'p4', name: 'Gwen', stance: 'Peek underneath', text: 'Flipping the cube to peek at the finished white cross after each drop keeps excitement sky-high.' },
      ]
    ),

    // =========================================================================
    // LEVEL 3: ep-rk-fence (USER'S SIGNATURE GAME!)
    // =========================================================================
    {
      id: 'rk-l3-meaningful',
      conceptId: 'ep-rk-fence',
      phase: 'meaningful',
      type: 'info',
      isMonologue: true,
      title: 'Level 3: Under the Fence → Through the Fence → Up!',
      narrationText:
        'Here is a signature toddler-friendly game that unlocks the entire first layer without a single algebra letter! Imagine a cheeky little white corner hiding outside a garden fence. Watch its three-step adventure: duck UNDER the fence, sneak THROUGH the gate, and hop UP onto its matching corner home!',
      sources: [{ title: 'You Can Do The Cube — First Layer Corners', url: 'https://www.youcandothecube.com/solve-it/3-x-3-solution' }],
    },
    {
      id: 'rk-l3-motivational',
      conceptId: 'ep-rk-fence',
      phase: 'motivational',
      type: 'choice',
      jitMicroIds: ['micro-fence-analogy'],
      title: 'Why Prepositions Beat Left/Right Notation',
      prompt: 'Why is "Under the fence → Through the gate → Up!" dramatically easier for a 3-year-old than "D\' R\' D R"?',
      options: [
        { id: 'a', label: 'Toddlers already physically experience "under, through, and up" in daily play—whereas symbols like D\' are abstract' },
        { id: 'b', label: '3-year-olds prefer reading French notation' },
        { id: 'c', label: 'Corners only ever turn counter-clockwise' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Embodied spatial language bridges straight into muscle memory!',
        b: 'No symbols required—just playful spatial storytelling.',
        c: 'Mirror corners use the exact same adventure from the other side!',
      },
    },
    {
      id: 'rk-l3-multisensory',
      conceptId: 'ep-rk-fence',
      phase: 'multisensory',
      type: 'rubiks_quest',
      title: 'Play Level 3: Sneak Under, Through & Up!',
      prompt: 'Practice the signature 3-step corner adventure right on the 3D cube!',
      rubiksStage: {
        presetId: 'micro_under_fence',
        presetOptions: ['micro_under_fence', 'medium_daisy_combo', 'hard_full_challenge'],
        imageUrl: fenceImg,
        imageAlt: 'Little white cube ducking under a garden fence, going through a gate, and hopping up',
        orientDown: 'white',
        completeLabel: 'Corner Snuck Home — Next Level!',
        narratives: {
          garden: {
            title: 'Under the Fence → Through → Up!',
            script: '"Keep White on the bottom! Duck the corner UNDER the fence, open the gate to sneak THROUGH, and hop straight UP into bed!"',
            steps: [
              { beatLabel: 'Under Fence', arrow: 'left', notation: "D'" },
              { beatLabel: 'Open Gate', arrow: 'down', notation: "R'" },
              { beatLabel: 'Through!', arrow: 'right', notation: 'D' },
              { beatLabel: 'Hop Up!', arrow: 'up', notation: 'R' },
            ],
          },
          animal: {
            title: 'Hide the Puppy, Let Him Back In!',
            script: '"Puppy runs UNDER the bush, we open the door, puppy trots THROUGH, and jumps UP onto the porch!"',
            steps: [
              { beatLabel: 'Puppy Hides', arrow: 'left', notation: "D'" },
              { beatLabel: 'Open Door', arrow: 'down', notation: "R'" },
              { beatLabel: 'Trots In', arrow: 'right', notation: 'D' },
              { beatLabel: 'Jumps Up!', arrow: 'up', notation: 'R' },
            ],
          },
          rhythm: {
            title: 'Under · Open · Through · Up!',
            script: '"4 steady beats: Un-der, O-pen, Through, UP! Say it like a playground chant."',
            steps: [
              { beatLabel: 'Un-der', arrow: 'left', notation: "D'" },
              { beatLabel: 'O-pen', arrow: 'down', notation: "R'" },
              { beatLabel: 'Through', arrow: 'right', notation: 'D' },
              { beatLabel: 'UP!', arrow: 'up', notation: 'R' },
            ],
          },
        },
      },
      sources: [{ title: 'You Can Do The Cube — Corners', url: 'https://www.youcandothecube.com/solve-it/3-x-3-solution' }],
    },
    {
      id: 'rk-l3-active',
      conceptId: 'ep-rk-fence',
      phase: 'active',
      type: 'choice',
      hideCueOnRecall: true,
      elaborativeCue: 'Hide away (Under), open the door, bring it back (Through), and lift home (Up)!',
      title: 'Quick Recall: Complete the Fence Chant',
      prompt: 'Put the signature corner adventure in order from start to finish:',
      options: [
        { id: 'a', label: 'Under the fence → Open the gate → Through the gate → Hop Up!' },
        { id: 'b', label: 'Shuffle wildly → Close eyes → Hope!' },
        { id: 'c', label: 'Hop Up → Forget the gate → Spin yellow' },
      ],
      correctOptionId: 'a',
      sequenceSteps: [
        'Under the fence (hide away)',
        'Open the gate (side wall down)',
        'Through the gate (slide back)',
        'Hop Up! (close wall home)',
      ],
      feedbackByOptionId: {
        a: 'Unforgettable! And notice how safe it is—your White Cross stays intact!',
        b: 'Playful, yes—solving, no!',
        c: 'Order matters: duck under first so you don’t knock the white arm off.',
      },
    },
    {
      id: 'rk-l3-applied',
      conceptId: 'ep-rk-fence',
      phase: 'applied',
      type: 'choice',
      simulationMeta: {
        role: 'Game Designer',
        setting: 'First-Layer Milestone',
        goal: 'Spot when to repeat the same simple move',
      },
      title: 'Applied Question: Corner Landed Sideways!',
      prompt: 'Your white corner sits in the right spot, just twisted sideways. What should you teach your 3-year-old?',
      options: [
        { id: 'a', label: '"Just repeat the exact same fun adventure—it pops upright on its own!"' },
        { id: 'b', label: 'Peel the sticker off and stick it back on' },
        { id: 'c', label: 'Memorize 17 brand-new moves right now' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'The superpower of repeatable chunks! No new moves required.',
        b: 'Never peel stickers—repeating the adventure always twists it upright!',
        c: 'One repeatable story beats 17 algorithms every time.',
      },
    },
    makePeer(
      'rk-l3-peer',
      'ep-rk-fence',
      'Talk It Over: Build Your Own Fence Game!',
      'What playful obstacle course could you invent for the "Under → Through → Up" corner move to match a toddler’s favourite show, toy, or animal?',
      [
        { id: 'fence', label: 'Garden / fence / gate', keywords: ['fence', 'gate', 'under', 'through', 'garden'] },
        { id: 'animal', label: 'Puppy / bunny / cat', keywords: ['puppy', 'bunny', 'cat', 'hide', 'jump', 'door'] },
        { id: 'vehicle', label: 'Car / train / tunnel', keywords: ['car', 'train', 'tunnel', 'bridge', 'garage', 'park'] },
      ],
      [
        { id: 'p1', name: 'Joel', stance: 'Under the fence', text: 'Having a character sneak under the fence, through the gate, and hop up feels like a tiny adventure every single corner.' },
        { id: 'p2', name: 'Priya', stance: 'Train tunnel', text: 'My son loves trains: "Under the bridge, pull the lever, into the tunnel, chug UP the hill!"' },
        { id: 'p3', name: 'Ben', stance: 'Hide the puppy', text: 'Hiding the puppy so the door doesn’t bump him is peak 3-year-old logic.' },
        { id: 'p4', name: 'Chloe', stance: 'Body movement', text: 'Before touching the cube, crouch under an invisible fence in the living room—kids instantly copy it!' },
      ]
    ),

    // =========================================================================
    // LEVEL 4: ep-rk-dance
    // =========================================================================
    {
      id: 'rk-l4-meaningful',
      conceptId: 'ep-rk-dance',
      phase: 'meaningful',
      type: 'info',
      isMonologue: true,
      title: 'Level 4: One 4-Beat Dance Unlocks Everything!',
      narrationText:
        'Here is the biggest secret in speedcubing—translated for tiny fingers. Adults call it the "Righty Trigger" (R U R\' U\'). We call it the 4-Beat Dance: "Up, Away, Down, Back!" Learn that single joyful rhythm once, and you unlock the Middle Layer, the Yellow Cross, AND the very last corners!',
      sources: [{ title: 'You Can Do The Cube — Yellow Cross & Trigger', url: 'https://www.youcandothecube.com/solve-it/3-x-3-solution' }],
    },
    {
      id: 'rk-l4-motivational',
      conceptId: 'ep-rk-dance',
      phase: 'motivational',
      type: 'choice',
      jitMicroIds: ['micro-clock-shapes'],
      title: 'Why Transfer One Dance Across 3 Stages?',
      prompt: 'What is the learning advantage of using "Up, Away, Down, Back" across multiple layers instead of inventing separate moves for each?',
      options: [
        { id: 'a', label: 'Drastic memory reduction—mastering one motor rhythm unlocks most of the puzzle!' },
        { id: 'b', label: 'It turns a 3×3 cube into a 2×2 cube' },
        { id: 'c', label: 'It only works once per day' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Pure transfer learning! One tiny dance, three huge milestones.',
        b: 'Still a full 3×3—just way smarter teaching.',
        c: 'You can dance it 6 times in a row and magically return right where you started!',
      },
    },
    {
      id: 'rk-l4-multisensory',
      conceptId: 'ep-rk-dance',
      phase: 'multisensory',
      type: 'rubiks_quest',
      title: 'Play Level 4: Practice the 4-Beat Dance!',
      prompt: 'Swipe right-side UP, top AWAY, right-side DOWN, top BACK! Repeat 6 times on a solved cube and watch it magically solve itself!',
      rubiksStage: {
        presetId: 'micro_four_beat_dance',
        presetOptions: ['micro_four_beat_dance', 'micro_yellow_cross_sandwich', 'hard_full_challenge'],
        imageUrl: danceImg,
        imageAlt: 'Colorful Rubik’s cube surrounded by teal curved arrows going Up, Away, Down, Back',
        orientDown: 'white',
        completeLabel: 'We Danced Up-Away-Down-Back — Next Level!',
        narratives: {
          garden: {
            title: 'Up → Away → Down → Back',
            script: '"Right side goes UP to say hello! Top runs AWAY! Right side comes DOWN to rest! Top comes BACK home!"',
            steps: [
              { beatLabel: 'Up!', arrow: 'up', notation: 'R' },
              { beatLabel: 'Away!', arrow: 'left', notation: 'U' },
              { beatLabel: 'Down!', arrow: 'down', notation: "R'" },
              { beatLabel: 'Back!', arrow: 'right', notation: "U'" },
            ],
          },
          animal: {
            title: 'Peek-a-Boo Bunny Dance',
            script: '"Bunny pops UP! Runs AWAY! Hides DOWN! Sneaks BACK! Do it six times—magic reset!"',
            steps: [
              { beatLabel: 'Pop Up!', arrow: 'up', notation: 'R' },
              { beatLabel: 'Scamper!', arrow: 'left', notation: 'U' },
              { beatLabel: 'Duck Down!', arrow: 'down', notation: "R'" },
              { beatLabel: 'Peek Back!', arrow: 'right', notation: "U'" },
            ],
          },
          rhythm: {
            title: '1-2-3-4 Magic Loop',
            script: '"UP (clap) · A-WAY (clap) · DOWN (clap) · BACK (clap)! Keep the exact same beat!"',
            steps: [
              { beatLabel: '1 · UP', arrow: 'up', notation: 'R' },
              { beatLabel: '2 · AWAY', arrow: 'left', notation: 'U' },
              { beatLabel: '3 · DOWN', arrow: 'down', notation: "R'" },
              { beatLabel: '4 · BACK', arrow: 'right', notation: "U'" },
            ],
          },
        },
      },
      sources: [{ title: 'You Can Do The Cube — Righty Trigger', url: 'https://www.youcandothecube.com/solve-it/3-x-3-solution' }],
    },
    {
      id: 'rk-l4-active',
      conceptId: 'ep-rk-dance',
      phase: 'active',
      type: 'choice',
      hideCueOnRecall: true,
      elaborativeCue: 'Repeat "Up, Away, Down, Back" 6 times from a solved cube and every single sticker lands right back home!',
      title: 'Quick Recall: The Magic 6× Loop',
      prompt: 'What happens if you do the 4-beat dance ("Up, Away, Down, Back") exactly SIX times in a row on a solved cube?',
      options: [
        { id: 'a', label: 'It magically returns to completely solved!' },
        { id: 'b', label: 'It stays scrambled forever' },
        { id: 'c', label: 'Only yellow disappears' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Kids LOVE this party trick—and it proves the rhythm is safe to practice!',
        b: 'Actually it has mathematical order 6—six dances bring every piece back home.',
        c: 'Every sticker returns to its exact home.',
      },
    },
    {
      id: 'rk-l4-applied',
      conceptId: 'ep-rk-dance',
      phase: 'applied',
      type: 'choice',
      simulationMeta: {
        role: 'Parent Coach',
        setting: 'Yellow Cross Stage',
        goal: 'Use the 4-beat dance inside the "Front Door" sandwich',
      },
      title: 'Applied Sandwich: Build the Yellow Cross!',
      prompt: 'You see a yellow L-shape at 9 o’clock on top. How do you wrap the 4-beat dance to grow the Yellow Cross?',
      options: [
        { id: 'a', label: 'Turn the Front Door open → do "Up, Away, Down, Back" → close the Front Door!' },
        { id: 'b', label: 'Drop the cube on the pillow' },
        { id: 'c', label: 'Undo the entire White Cross' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'The classic F (R U R\' U\') F\' sandwich—one extra twist turns the 4-beat dance into a Yellow Cross!',
        b: 'Save pillows for victory dances!',
        c: 'Never undo earlier wins.',
      },
    },
    makePeer(
      'rk-l4-peer',
      'ep-rk-dance',
      'Talk It Over: Your Favourite 4-Beat Chant',
      'Say "Up, Away, Down, Back" out loud 3 times fast. Did Garden, Peek-a-Boo Bunny, or the 1-2-3-4 Clap Loop lock into your hands fastest?',
      [
        { id: 'up_away', label: 'Up-Away-Down-Back', keywords: ['up', 'away', 'down', 'back', 'dance'] },
        { id: 'bunny', label: 'Peek-a-Boo Bunny', keywords: ['bunny', 'scamper', 'duck', 'peek', 'animal'] },
        { id: 'clap', label: '1-2-3-4 Clap Loop', keywords: ['clap', 'beat', 'loop', 'six', 'rhythm', 'count'] },
      ],
      [
        { id: 'p1', name: 'Carlos', stance: '6× Party Trick', text: 'Doing the 6× reset on a solved cube hooked BOTH my kids and my spouse immediately.' },
        { id: 'p2', name: 'Leila', stance: 'Up-Away-Down-Back', text: 'I literally still whisper "up, away, down, back" when solving it myself as an adult!' },
        { id: 'p3', name: 'Hannah', stance: 'Peek-a-Boo Bunny', text: 'Giving the fingers a character keeps a 3-year-old laughing right through muscle memory.' },
        { id: 'p4', name: 'Devon', stance: 'Adult notation off', text: 'Hiding R U R\' U\' until I already felt the motion made it click ten times faster.' },
      ]
    ),

    // =========================================================================
    // LEVEL 5: ep-rk-fish
    // =========================================================================
    {
      id: 'rk-l5-meaningful',
      conceptId: 'ep-rk-fish',
      phase: 'meaningful',
      type: 'info',
      isMonologue: true,
      title: 'Level 5: Feed the Hungry Yellow Fish & Celebrate!',
      narrationText:
        'Look at the yellow cross—when one corner sticks out, it looks just like a tiny yellow fish! Point its nose to the bottom-left and feed it. Then press Yellow Down right inside your 3D engine, use the exact same 4-beat dance on the last corners, and spin ONLY the bottom layer until the whole cube bursts into matching rainbows!',
      sources: [{ title: 'You Can Do The Cube — Finish the Cube', url: 'https://www.youcandothecube.com/solve-it/3-x-3-solution' }],
    },
    {
      id: 'rk-l5-motivational',
      conceptId: 'ep-rk-fish',
      phase: 'motivational',
      type: 'choice',
      jitMicroIds: ['micro-bottom-layer-spin'],
      title: 'Spot the Hungry Fish!',
      prompt: 'When yellow forms a little fish shape on top, which direction should the fish’s nose point before you feed it?',
      options: [
        { id: 'a', label: 'Bottom-left corner (pointing down-left toward your thumb!)' },
        { id: 'b', label: 'Hidden on the bottom face' },
        { id: 'c', label: 'Any random direction' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Yes! "Fish swims down-left—feed its nose!" guarantees the Yellow Top finishes cleanly.',
        b: 'Keep the fish on top while feeding it!',
        c: 'Orientation matters—point its nose bottom-left first.',
      },
    },
    {
      id: 'rk-l5-multisensory',
      conceptId: 'ep-rk-fish',
      phase: 'multisensory',
      type: 'rubiks_quest',
      title: 'Play Level 5: Flip Yellow Down & Victory Dance!',
      prompt: 'Try the "Yellow Down" button in your 3D engine, run the 4-beat dance on each yellow corner, and spin ONLY the bottom layer!',
      rubiksStage: {
        presetId: 'micro_yellow_cross_sandwich',
        presetOptions: ['micro_yellow_cross_sandwich', 'hard_full_challenge'],
        imageUrl: fishImg,
        imageAlt: 'Smiling yellow fish swimming upward diagonally toward bright bubbles',
        orientDown: 'yellow',
        completeLabel: 'WE SOLVED THE CUBE! Victory High-Five!',
        narratives: {
          garden: {
            title: 'Feed the Fish → Yellow Down → Final Dance',
            script: '"Tap Yellow Down! Put an unsolved corner in the front-right spot and dance Up-Away-Down-Back until yellow faces down. Then spin ONLY the bottom!"',
            steps: [
              { beatLabel: 'Yellow Down', arrow: 'down', notation: 'orient' },
              { beatLabel: '4-Beat Dance', arrow: 'up', notation: "R U R' U'" },
              { beatLabel: 'Spin Bottom!', arrow: 'left', notation: 'D' },
              { beatLabel: 'Rainbow!', arrow: 'cw', notation: 'DONE' },
            ],
          },
          animal: {
            title: 'Feed the Hungry Fish & Tuck Turtles In',
            script: '"Point fish nose bottom-left and feed it! Flip Yellow Down, tickle each sleepy turtle corner upright, and spin the turtle pond!"',
            steps: [
              { beatLabel: 'Fish Nose ↙', arrow: 'down', notation: 'align' },
              { beatLabel: 'Feed Fish!', arrow: 'up', notation: 'Sune' },
              { beatLabel: 'Yellow Down', arrow: 'down', notation: 'flip' },
              { beatLabel: 'Spin Pond!', arrow: 'right', notation: 'D' },
            ],
          },
          rhythm: {
            title: 'Flip · Dance · Spin · BOOM!',
            script: '"Flip Yellow Down! Dance until yellow clicks! NEVER turn the whole cube—just spin the bottom layer and celebrate!"',
            steps: [
              { beatLabel: 'Flip', arrow: 'down', notation: 'x2' },
              { beatLabel: 'Dance', arrow: 'up', notation: "R U R' U'" },
              { beatLabel: 'Spin Bottom', arrow: 'left', notation: 'D' },
              { beatLabel: 'BOOM!', arrow: 'cw', notation: 'WIN' },
            ],
          },
        },
      },
      sources: [{ title: 'You Can Do The Cube — Final Layer', url: 'https://www.youcandothecube.com/solve-it/3-x-3-solution' }],
    },
    {
      id: 'rk-l5-active',
      conceptId: 'ep-rk-fish',
      phase: 'active',
      type: 'choice',
      hideCueOnRecall: true,
      elaborativeCue: 'When finishing corners with Yellow Down, keep your hands glued in place and spin ONLY the bottom layer!',
      title: 'Quick Recall: Golden Rule of the Finale',
      prompt: 'After flipping Yellow Down to finish the last corners, how do you move the next corner into position?',
      options: [
        { id: 'a', label: 'Rotate ONLY the bottom layer while holding the rest of the cube still!' },
        { id: 'b', label: 'Spin the entire cube sideways' },
        { id: 'c', label: 'Throw it in the air' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Saved the whole solve! The golden secret of finishing without scrambling!',
        b: 'Rotating the whole cube breaks the temporary mix mid-dance—keep your anchor hand still!',
        c: 'Save tossing confetti for AFTER the final click!',
      },
    },
    {
      id: 'rk-l5-applied',
      conceptId: 'ep-rk-fish',
      phase: 'applied',
      type: 'choice',
      simulationMeta: {
        role: 'Victory Coach',
        setting: 'Final Click Celebration',
        goal: 'Turn temporary messiness into confident patience',
      },
      title: 'Applied Coaching: "Mom/Dad, It Looks Broken!"',
      prompt: 'Halfway through finishing the yellow corners, the white side looks scrambled and your 3-year-old panics. What do you say?',
      options: [
        { id: 'a', label: '"Wait for the magic! Keep dancing—it snaps right back together on the very last turn!"' },
        { id: 'b', label: '"Uh oh, we ruined it forever!"' },
        { id: 'c', label: 'Press Reset immediately.' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Best coaching moment in the whole cube: trusting the process until the magic snap!',
        b: 'Stay calm—it’s only temporarily borrowed!',
        c: 'Hold steady for two more turns and watch the cheers!',
      },
    },
    makePeer(
      'rk-l5-peer',
      'ep-rk-fish',
      'Final Reflection: Design Your Next Game Level!',
      'You just tried Garden & Elevator, Animal Hide & Seek, Rhythm & Arrows, and "Under the Fence → Through → Up!". What new game level or story image should we add next?',
      [
        { id: 'fence_story', label: 'Fence / obstacle games', keywords: ['fence', 'gate', 'tunnel', 'bridge', 'under', 'through'] },
        { id: 'fish_animals', label: 'Fish & animals', keywords: ['fish', 'hungry', 'turtle', 'frog', 'butterfly', 'puppy'] },
        { id: 'visual_arrows', label: 'Arrows & colour cues', keywords: ['arrow', 'glow', 'highlight', 'picture', 'colour', 'simple'] },
      ],
      [
        { id: 'p1', name: 'Sam', stance: 'More obstacle games', text: 'Next let’s add a dedicated Middle Layer game: "Run away from the door, dance, turn, dance!"' },
        { id: 'p2', name: 'Nina', stance: 'Preset scrambles', text: 'Adding preset buttons inside the 3D cube ("Jump right to Daisy!" or "Jump to Hungry Fish!") will make practice effortless.' },
        { id: 'p3', name: 'Owen', stance: 'Age-3 pacing', text: 'Stopping at Level 1 & 2 for a full week before Level 3 gives toddlers huge pride without overwhelm.' },
        { id: 'p4', name: 'Zoe', stance: 'Mixed cues', text: 'The SVG arrow beats + storybook PNG + live 3D swipe arrow worked together seamlessly!' },
      ]
    ),
  ],
};
