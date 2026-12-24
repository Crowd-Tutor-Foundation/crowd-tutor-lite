/**
 * Life Skills, Ethics & Critical Thinking Demo: "The Plate at the Table"
 * Explores the strongest arguments FOR and AGAINST eating red meat — spanning
 * global sustainability, "meat minimalism," family tradition vs. critical reflection,
 * nutrition & the Mediterranean diet, comparative animal intelligence, and humane
 * pasture-raised / wild-death counterarguments.
 *
 * Accessible via `?demo=red-meat`, `#/demo/red-meat`, or `/red-meat`.
 * Built using the Builders' Guild v2 Apex Pipeline (including the new
 * `steelman_balance` node & retry loop for charitable multi-perspective rigor).
 */

function makePeer(id, conceptId, title, prompt, clusters, peers) {
  return {
    id,
    conceptId,
    phase: 'peer',
    type: 'peer_commons',
    title,
    prompt,
    rubric: [
      'State your own perspective clearly without attacking anyone',
      'Acknowledge the strongest point from the other side',
      'Weave in a classmate perspective during Stage 3',
    ],
    placeholder: 'Share how you weigh both sides...',
    minInitialChars: 35,
    minSynthesisChars: 45,
    themeClusters: clusters,
    peerResponses: peers,
    sources: [{ title: 'Minson & Monin (2012) — Do-Gooder Derogation', url: 'https://journals.sagepub.com/doi/10.1177/1948550611415695' }],
  };
}

export const RED_MEAT_ETHICS_DEMO = {
  schemaVersion: '2.1.0',
  locale: 'en-CA',
  targetAge: 'Teens & Adults (Grade 10–General Public)',
  contentRating: 'PG',
  contentWarnings: [
    'Brief, non-graphic discussion of livestock slaughter and wild predation',
    'Family disagreement and social friction around personal food choices',
  ],
  packageId: 'red-meat-ethics-demo',
  version: 1,
  title: 'The Plate at the Table',
  subtitle: 'Sustainability, Tradition, Health & Animal Minds — Both Sides Steelmanned',
  isDemo: true,
  storyBible: {
    seriesTitle: 'The Plate at the Table',
    corePremise:
      'You are at a Sunday family dinner with a plate of roasted vegetables beside a platter of beef. Nobody lectured anyone—yet the air turns tense. Across five chapters, explore the strongest arguments for reducing red meat and the strongest, most honest defenses of eating it.',
    tone: 'Warm, curious, non-preachy, and rigorously balanced',
    recurringCast: [
      {
        name: 'Maya',
        role: 'Meat Minimalist & Narrator',
        motive: 'Cut back after climate documentaries, spent two years vegan in solidarity with her partner, and wants honest conversations without being judged for her plate.',
        firstIntroducedIn: 'ep-rm-footprint',
      },
      {
        name: 'Uncle Frank',
        role: 'Family Grillmaster',
        motive: 'Sees Sunday roasts as living heritage that kept his parents fed; bristles when a quiet plate feels like an unspoken accusation.',
        firstIntroducedIn: 'ep-rm-table-tension',
      },
      {
        name: 'Dr. Priya Nair',
        role: 'Nutrition & Food Systems Researcher',
        motive: 'Separates real meta-analysis findings on red meat and the Mediterranean diet from hype and healthy-user bias.',
        firstIntroducedIn: 'ep-rm-health-evidence',
      },
      {
        name: 'Sam',
        role: 'Pasture-Grazing Small Rancher',
        motive: 'Raises a small herd on grass and argues a good life with a single instantaneous dispatch beats both factory barns and dying in the wild.',
        firstIntroducedIn: 'ep-rm-humane-arguments',
      },
    ],
    deferredNames: ['Minson & Monin', 'IARC Group 2A', 'TMAO', 'Bill Gates', 'Lori Marino'],
  },
  overviewTrailer: {
    headline: 'Why Can One Quiet Plate Start an Argument at Dinner?',
    hookQuestion:
      'Picture Sunday dinner. The roast is steaming on the table, Uncle Frank passes the gravy, and Maya calmly serves herself beans and salad. She doesn’t say a word about anyone else’s plate—yet within five minutes someone feels judged, respect drops, and an old family tradition suddenly feels fragile. Why?',
    teaserBeats: [
      'Trace the real water, land, and grain math behind global sustainability documentaries—and where regenerative grazing pushes back.',
      'Unpack why moral or health-based food choices trigger defensiveness while picky eating never does.',
      'Test the health claims around red meat vs. chicken, fish, and the Mediterranean diet—plus pig, cow, and dog intelligence.',
      'Steelman the toughest defenses of meat: wild predation vs. swift dispatch, and pasture-raised "one bad second" ranching.',
    ],
    keyTakeaways: [
      'Distinguish sustainability trade-offs (industrial feedlot beef vs. smaller pasture systems).',
      'Name the psychology behind family defensiveness around food and tradition.',
      'Evaluate nutrition evidence on red meat, poultry, omega-3-rich fish, and the Mediterranean diet with nuance.',
      'Compare animal cognition and weigh humane-slaughter arguments fairly.',
    ],
    estimatedMinutes: 25,
    cliffhanger: 'Pull up a chair beside Maya. Chapter 1 opens before the dinner even starts—with the documentary that first changed her grocery cart.',
  },
  successCriteria: {
    requiredMediumCount: 5,
    requiredHardCount: 0,
    requireAllConcepts: true,
    summary:
      'Complete all 5 chapters—including the 4-level axiom-branching evidence trees, comparative cognition lab, and empathy-first peer reflections.',
  },
  remedialActivities: [],
  concepts: [
    // CORE CONCEPTS (5)
    {
      id: 'ep-rm-footprint',
      title: 'Chapter 1: What a Burger Really Costs the Planet',
      role: 'core',
      nodeKind: 'core',
      summary: 'Sustainability documentaries, water/land/grain conversion ratios, voting with your dollar, and the meat-minimalist shift.',
    },
    {
      id: 'ep-rm-table-tension',
      title: 'Chapter 2: The Silent Plate & Family Friction',
      role: 'core',
      nodeKind: 'core',
      summary: 'Why a quiet moral or health choice triggers defensiveness, picky-eater asymmetry, solidarity veganism, and tradition vs. reflection.',
    },
    {
      id: 'ep-rm-health-evidence',
      title: 'Chapter 3: Is Red Meat Really Less Healthy?',
      role: 'core',
      nodeKind: 'core',
      summary: 'Evaluating red meat vs. chicken and omega-3-rich fish, the Mediterranean diet, processed vs. unprocessed nuance, and study limits.',
    },
    {
      id: 'ep-rm-minds-suffering',
      title: 'Chapter 4: Big Brains, Pigs, Cows & Dogs',
      role: 'core',
      nodeKind: 'core',
      summary: 'Comparative intelligence among pigs, cows, and dogs—and how awareness amplifies suffering in barns and slaughterhouses.',
    },
    {
      id: 'ep-rm-humane-arguments',
      title: 'Chapter 5: The Strongest Case for Eating Meat',
      role: 'core',
      nodeKind: 'core',
      summary: 'Steelmanned defenses: wild predation vs. swift dispatch, pasture-grazed "good life, one bad second" ranching, and scale trade-offs.',
    },

    // JIT MICRO-CONCEPTS (5)
    {
      id: 'micro-feed-conversion',
      title: 'Feed & Water Conversion Ratio',
      role: 'micro',
      nodeKind: 'micro',
      summary: 'Why cycling crops through cattle multiplies land, water, and methane compared to eating plants directly.',
      jitEnterBridge: 'Pause the grocery aisle for thirty seconds—let’s look at the conversion math behind a single pound of beef.',
      jitReturnBridge: 'Got that ratio in your pocket? Back to Maya’s first step as a meat minimalist.',
    },
    {
      id: 'micro-do-gooder-derogation',
      title: 'Do-Gooder Derogation',
      role: 'micro',
      nodeKind: 'micro',
      summary: 'The psychology research showing why silent moral choices can feel like unspoken criticism to peers and family.',
      jitEnterBridge: 'Before Uncle Frank even finishes passing the gravy, here is the surprising psychology behind that awkward silence.',
      jitReturnBridge: 'With that lens on, step right back into Sunday dinner.',
    },
    {
      id: 'micro-mediterranean-diet',
      title: 'The Mediterranean Diet Pattern',
      role: 'micro',
      nodeKind: 'micro',
      summary: 'Why decades of healthspan research favour fish, olive oil, legumes, and poultry over heavy red-meat intake.',
      jitEnterBridge: 'Let’s take a quick detour to see what long-lived populations actually put on their plates most days.',
      jitReturnBridge: 'Now you can test the red-meat health claim with real data.',
    },
    {
      id: 'micro-animal-cognition',
      title: 'Comparative Animal Cognition',
      role: 'micro',
      nodeKind: 'micro',
      summary: 'What peer-reviewed studies show about memory, emotion, and problem-solving in pigs, cows, and dogs.',
      jitEnterBridge: 'Quick pause at the barn door—let’s compare how scientists actually measure minds across species.',
      jitReturnBridge: 'Keep those cognitive traits in mind as we step back into the ethics debate.',
    },
    {
      id: 'micro-wild-vs-farm-death',
      title: 'Wild Death vs. Controlled Dispatch',
      role: 'micro',
      nodeKind: 'micro',
      summary: 'Comparing predation, starvation, and disease in nature with captive-bolt or gunshot dispatch on a farm.',
      jitEnterBridge: 'Hold on—before dismissing the pro-meat case, let’s check how wild animals actually die.',
      jitReturnBridge: 'Now weigh Sam’s pasture-grazed argument directly against Maya’s ethical concern.',
    },
  ],
  activities: [
    // =========================================================================
    // CHAPTER 1: ep-rm-footprint (6 MMMAAP modes)
    // =========================================================================
    {
      id: 'rm-c1-meaningful',
      conceptId: 'ep-rm-footprint',
      phase: 'meaningful',
      type: 'info',
      isMonologue: true,
      title: 'The Documentary That Changed the Cart',
      narrationText:
        'Maya didn’t set out to join a movement. She just watched a late-night documentary on global food sustainability and couldn’t shake one image: millions of acres growing crops not to feed people directly, but to feed livestock using vastly more water and land per calorie. Prominent climate investors like Bill Gates framed reducing beef’s footprint as one of the hardest engineering problems on Earth. Rather than going all-or-nothing overnight, Maya became a "meat minimalist"—simply trying to vote with her dollar for a more sustainable food system.',
      sources: [{ title: 'Our World in Data — Environmental Impacts of Food', url: 'https://ourworldindata.org/environmental-impacts-of-food' }],
    },
    {
      id: 'rm-c1-motivational',
      conceptId: 'ep-rm-footprint',
      phase: 'motivational',
      type: 'choice',
      jitMicroIds: ['micro-feed-conversion'],
      title: 'All-or-Nothing or Meat Minimalist?',
      prompt: 'Maya feels overwhelmed thinking one person cannot fix global agriculture. Which mindset keeps her engaged longest?',
      options: [
        { id: 'a', label: 'Wait until lab-grown meat makes zero sacrifice necessary' },
        { id: 'b', label: 'Treat every meal as a small vote—reduce red meat first without chasing perfection' },
        { id: 'c', label: 'Give up completely because individual choices are too tiny to matter' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Tech may help eventually, yet waiting out personal habits delays measurable reductions today.',
        b: 'Exactly. Reduction ("meat minimalism") builds lasting habits and creates room to reflect without burnout.',
        c: 'Individual votes are small in isolation, yet shifting demand signals retailers and normalizes lower-footprint meals.',
      },
    },
    {
      id: 'rm-c1-multisensory',
      conceptId: 'ep-rm-footprint',
      phase: 'multisensory',
      type: 'fact_legend',
      title: 'Audit the Global Footprint Claims',
      prompt: 'Classify each sustainability claim using primary evidence—and trace disputed ones down to their core assumptions.',
      items: [
        {
          id: 'rm-f1',
          claim: 'Beef typically produces far more greenhouse gases and requires far more land per 100 grams of protein than beans, chicken, or tofu.',
          status: 'confirmed',
          explanation: 'Global lifecycle assessments compiled by Our World in Data consistently show beef emits roughly 10–25× more CO₂-equivalents per gram of protein than legumes or poultry.',
          sourceUrl: 'https://ourworldindata.org/environmental-impacts-of-food',
          sourceLabel: 'Our World in Data (Poore & Nemecek, Science)',
        },
        {
          id: 'rm-f2',
          claim: 'Every single pasture-raised cow destroys the climate identically to an industrial feedlot cow.',
          status: 'disputed',
          explanation: 'Well-managed rotational grazing can sequester some soil carbon and use non-arable land, though scientists still debate net lifetime methane offsets.',
          sourceUrl: 'https://www.fao.org/livestock-environment/en',
          sourceLabel: 'FAO Livestock & Environment Assessment',
          reasoningTree: {
            prompt: 'Why is the climate impact of pasture-raised beef debated rather than settled?',
            options: [
              {
                id: 'r1',
                label: 'Grass-fed cattle always emit zero methane.',
                feedback: 'Not quite—ruminants still belch methane from digesting fibrous grass, often longer because they reach slaughter weight more slowly.',
                nextPrompt: 'If grass-fed cows still produce methane, what IS the strongest climate argument for pasture grazing?',
                nextOptions: [
                  {
                    id: 'r1a',
                    label: 'Healthy pasture soils can store carbon and use land unsuitable for crops.',
                    feedback: 'Right—soil carbon storage and land suitability are real benefits, though scientists note soil saturation limits how much methane it permanently offsets.',
                    isAxiom: true,
                    sourceUrl: 'https://ourworldindata.org/less-meat-or-sustainable-meat',
                    sourceLabel: 'Our World in Data — Less Meat or Sustainable Meat?',
                  },
                ],
              },
              {
                id: 'r2',
                label: 'Pasture grazing can aid soil health on non-arable land, yet methane and total land scaling remain major limits.',
                feedback: 'Balanced and grounded. Both the ecological benefit and the global scaling constraint matter.',
                isAxiom: true,
                sourceUrl: 'https://www.fao.org/livestock-environment/en',
                sourceLabel: 'FAO Livestock Assessment',
              },
            ],
          },
        },
        {
          id: 'rm-f3',
          claim: 'Stopping red meat entirely eliminates 100% of global carbon emissions.',
          status: 'local_legend_unverified',
          explanation: 'Food systems are roughly a quarter to a third of global emissions; energy, transport, and industry remain the largest share.',
          sourceUrl: 'https://ourworldindata.org/emissions-by-sector',
          sourceLabel: 'Our World in Data — Emissions by Sector',
        },
      ],
      sources: [{ title: 'Our World in Data — Environmental Impacts of Food', url: 'https://ourworldindata.org/environmental-impacts-of-food' }],
    },
    {
      id: 'rm-c1-active',
      conceptId: 'ep-rm-footprint',
      phase: 'active',
      type: 'choice',
      hideCueOnRecall: true,
      elaborativeCue: 'Remember the ratio: feeding grain and water through a ruminant animal means losing most calories to body heat, movement, and methane before humans eat a bite.',
      title: 'Quick Recall: Why Beef Multiplies Land & Water',
      prompt: 'Why does producing beef typically require far more grain, land, and water per calorie than eating crops directly?',
      options: [
        { id: 'a', label: 'Animals burn most feed energy just staying alive, moving, and digesting before creating edible meat' },
        { id: 'b', label: 'Cows never eat grass or agricultural byproducts' },
        { id: 'c', label: 'Refrigeration uses more land than growing crops' },
      ],
      correctOptionId: 'a',
      sequenceSteps: [
        'Grow feed crops using land, fertilizer, and water',
        'Animal uses most calories for metabolism and growth',
        'Ruminant emits methane during digestion',
        'Smaller fraction returns as edible meat calories',
      ],
      feedbackByOptionId: {
        a: 'Spot on! Trophic energy loss across the animal accounts for the steep resource multiplier.',
        b: 'Actually, many cattle eat grass and crop byproducts—that’s why pasture-vs-feedlot nuance matters.',
        c: 'Transport and cold chains matter, yet primary production dominates beef’s land and water footprint.',
      },
    },
    {
      id: 'rm-c1-applied',
      conceptId: 'ep-rm-footprint',
      phase: 'applied',
      type: 'choice',
      simulationMeta: {
        role: 'Weekly Meal Planner',
        setting: 'Local Grocery Store · $120 Budget',
        goal: 'Cut weekly food emissions sharply without alienating household eaters',
      },
      title: 'Applied Trade-Off: Redesign One Week of Dinners',
      prompt: 'Your household eats beef five nights a week. Which realistic swap produces the biggest footprint drop while staying affordable and appetizing?',
      options: [
        { id: 'a', label: 'Keep all five beef nights, just buy air-freighted organic spices' },
        { id: 'b', label: 'Swap three beef nights for beans/lentils, poultry, or sustainable fish, and savor smaller portions of local beef on weekends' },
        { id: 'c', label: 'Replace beef entirely with ultra-processed imported snacks' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Spices barely dent total footprint compared with the main protein choice.',
        b: 'Strong choice! Data shows *what* you eat (swapping beef frequency) dwarfs *how far* food travels.',
        c: 'Trading whole foods for ultra-processed imports undercuts both health and sustainability goals.',
      },
    },
    makePeer(
      'rm-c1-peer',
      'ep-rm-footprint',
      'Talk It Over: Does Voting With Your Dollar Matter?',
      'Climate leaders like Bill Gates push tech innovation while advocates push personal diet shifts. Should individuals focus on "meat minimalism" today, or mainly on systemic policy and food tech?',
      [
        { id: 'personal', label: 'Personal habits', keywords: ['dollar', 'vote', 'habit', 'minimalist', 'reduce', 'demand'] },
        { id: 'systemic', label: 'Policy & tech', keywords: ['policy', 'subsidy', 'tech', 'gates', 'alternative', 'scale'] },
        { id: 'both', label: 'Both reinforce each other', keywords: ['both', 'culture', 'normalize', 'together', 'signal'] },
      ],
      [
        { id: 'p1', name: 'Devon', stance: 'Policy & tech', text: 'Individuals can’t guilt 8 billion people into changing dinner—cheaper alt-protein and policy shifts will scale way faster.' },
        { id: 'p2', name: 'Leila', stance: 'Personal habits', text: 'Every grocery swap signals retailers what actually sells. I didn’t wait for Congress to cut beef down to twice a month.' },
        { id: 'p3', name: 'Omar', stance: 'Both reinforce each other', text: 'Cultural demand makes policy possible. When neighbors try meatless Mondays, politicians stop treating food reform as taboo.' },
        { id: 'p4', name: 'Hannah', stance: 'Local rancher angle', text: 'If we vote with our dollars, let’s also reward local grass-fed farms instead of flattening every cow into factory beef.' },
      ]
    ),

    // =========================================================================
    // CHAPTER 2: ep-rm-table-tension (6 MMMAAP modes)
    // =========================================================================
    {
      id: 'rm-c2-meaningful',
      conceptId: 'ep-rm-table-tension',
      phase: 'meaningful',
      type: 'info',
      isMonologue: true,
      title: 'Two Years Vegan, One Awkward Sunday',
      narrationText:
        'After watching the documentaries, Maya went vegan for two full years in solidarity with her partner. During those two years, eating meat began to feel genuinely strange to her—even though she never lectured a single relative. Yet at family dinners, relatives told her they had "less respect" for her. Notice the puzzle: if someone is merely a picky eater who hates mushrooms, nobody gets angry. The moment someone avoids meat for health or morality, a quiet plate can trigger defensiveness. Uncle Frank calls it tradition; Maya wonders if unexamined tradition stops us from thinking critically about what we eat.',
      sources: [{ title: 'Minson & Monin (2012) — Do-Gooder Derogation', url: 'https://journals.sagepub.com/doi/10.1177/1948550611415695' }],
    },
    {
      id: 'rm-c2-motivational',
      conceptId: 'ep-rm-table-tension',
      phase: 'motivational',
      type: 'choice',
      jitMicroIds: ['micro-do-gooder-derogation'],
      title: 'The Picky-Eater Test',
      prompt: 'Nobody gets offended when a cousin refuses onions, yet Maya’s quiet vegan plate draws anger. What best explains the difference?',
      options: [
        { id: 'a', label: 'Onions are cheaper than beef' },
        { id: 'b', label: 'Moral or health choices implicitly invite comparison, making others imagine they are being silently judged' },
        { id: 'c', label: 'Family members never care about anyone’s preferences' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Price doesn’t explain why someone says they have "less respect" for a relative’s personal diet.',
        b: 'Yes! Researchers call this *do-gooder derogation*—people react defensively to anticipated moral judgment, even when none was spoken.',
        c: 'Families often care deeply; the friction comes from feeling morally challenged around a shared ritual.',
      },
    },
    {
      id: 'rm-c2-multisensory',
      conceptId: 'ep-rm-table-tension',
      phase: 'multisensory',
      type: 'fact_legend',
      title: 'Tradition vs. Critical Thinking',
      prompt: 'Sort each claim about family food traditions and moral defensiveness.',
      items: [
        {
          id: 'rm-t1',
          claim: 'Peer-reviewed psychology studies find people often react negatively toward vegetarians when they expect to be morally judged—even before anything judgmental is said.',
          status: 'confirmed',
          explanation: 'Minson & Monin (2012) documented this effect experimentally and named it "do-gooder derogation."',
          sourceUrl: 'https://journals.sagepub.com/doi/10.1177/1948550611415695',
          sourceLabel: 'Minson & Monin (2012), Social Psychological & Personality Science',
        },
        {
          id: 'rm-t2',
          claim: 'Because a food tradition sustained past generations, continuing it is automatically ethical today.',
          status: 'disputed',
          explanation: 'Tradition preserves belonging and gratitude, yet past necessity (scarcity, cold winters, no refrigeration) differs from modern industrial abundance.',
          sourceUrl: 'https://ourworldindata.org/meat-production',
          sourceLabel: 'Our World in Data — Historical Meat Production',
        },
        {
          id: 'rm-t3',
          claim: 'Anyone who skips red meat at a family dinner is trying to insult their grandparents.',
          status: 'local_legend_unverified',
          explanation: 'People change diets for health, solidarity, budget, or ethics—rarely out of disrespect for loved ones.',
          sourceUrl: 'https://journals.sagepub.com/doi/10.1177/1948550611415695',
          sourceLabel: 'Minson & Monin (2012)',
        },
      ],
      sources: [{ title: 'Minson & Monin (2012)', url: 'https://journals.sagepub.com/doi/10.1177/1948550611415695' }],
    },
    {
      id: 'rm-c2-active',
      conceptId: 'ep-rm-table-tension',
      phase: 'active',
      type: 'choice',
      hideCueOnRecall: true,
      elaborativeCue: 'Think of the exact phrase researchers use when people push back against someone else’s quiet moral choice: they derogate the perceived "do-gooder" to protect their own comfort.',
      title: 'Quick Recall: Name the Social Pattern',
      prompt: 'What is the psychological term for reacting defensively or critically to someone’s quiet ethical choice because you anticipate being judged?',
      options: [
        { id: 'a', label: 'Confirmation bias' },
        { id: 'b', label: 'Do-gooder derogation' },
        { id: 'c', label: 'Bystander effect' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Confirmation bias favours info that matches prior beliefs—related, but not the exact name for judging a moral peer.',
        b: 'Nailed it! Recognizing *do-gooder derogation* helps both sides lower their guard at the dinner table.',
        c: 'The bystander effect explains inaction in emergencies, not dinner-table defensiveness.',
      },
    },
    {
      id: 'rm-c2-applied',
      conceptId: 'ep-rm-table-tension',
      phase: 'applied',
      type: 'choice',
      simulationMeta: {
        role: 'Family Dinner Guest',
        setting: 'Sunday Roast · Tension Rising',
        goal: 'De-escalate defensiveness while holding firm to your personal values',
      },
      title: 'Applied Dialogue: Respond to Uncle Frank',
      prompt: 'Uncle Frank snaps: "Why are you suddenly too good for your grandma’s roast?" Which reply honours BOTH respect for family AND critical reflection?',
      options: [
        { id: 'a', label: '"Grandma didn’t know better—you’re ruining the planet by eating that."' },
        { id: 'b', label: '"I love grandma’s meals and I’m not asking anyone to change theirs. I’m just trying something different for my own health and conscience."' },
        { id: 'c', label: 'Lie and say you suddenly became allergic so nobody argues.' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Attacking family heritage confirms the exact moral judgment Uncle Frank braced for.',
        b: 'Calm, firm, and non-judgmental—it protects the relationship without hiding or abandoning your choice.',
        c: 'Hiding your reasons keeps peace short-term, yet reinforces the idea that picky eating is allowed while moral thought isn’t.',
      },
    },
    makePeer(
      'rm-c2-peer',
      'ep-rm-table-tension',
      'Talk It Over: Heritage vs. Critical Reflection',
      'When does honouring family food tradition cross the line into resisting critical thinking? How can families keep the warmth of shared meals while letting people eat differently?',
      [
        { id: 'tradition', label: 'Respect heritage & belonging', keywords: ['tradition', 'family', 'heritage', 'memory', 'grandma', 'belonging'] },
        { id: 'autonomy', label: 'Personal choice & critical thinking', keywords: ['choice', 'critical', 'autonomy', 'respect', 'judge', 'think'] },
        { id: 'bridge', label: 'New shared rituals', keywords: ['share', 'recipe', 'together', 'bridge', 'both', 'side dish'] },
      ],
      [
        { id: 'p1', name: 'Carlos', stance: 'Tradition matters', text: 'For my family, food is literally how we kept our culture alive after immigrating. Changing a recipe can feel like losing a piece of home.' },
        { id: 'p2', name: 'Nadia', stance: 'Critical reflection', text: 'Traditions evolve all the time—we don’t cook over wood fires or salt meat for winter anymore. Thinking critically honours our elders more than autopilot.' },
        { id: 'p3', name: 'Tessa', stance: 'Shared bridge', text: 'What if the rule is simple: nobody polices anyone else’s plate, and we keep grandma’s sides so everyone still eats together?' },
        { id: 'p4', name: 'Ben', stance: 'Solidarity', text: 'Going veggie for a partner taught me how quickly food becomes identity. Once you notice it, you stop taking offense so easily.' },
      ]
    ),

    // =========================================================================
    // CHAPTER 3: ep-rm-health-evidence (6 MMMAAP modes)
    // =========================================================================
    {
      id: 'rm-c3-meaningful',
      conceptId: 'ep-rm-health-evidence',
      phase: 'meaningful',
      type: 'info',
      isMonologue: true,
      title: 'Dr. Priya Nair Checks the Health Claim',
      narrationText:
        'At some point Maya asks a blunt question: "Why fight so hard for the ethical ground to eat something that isn’t even the healthiest option?" Dr. Priya Nair urges precision. Compared with processed red meat—like bacon, deli ham, and hot dogs—fish rich in omega-3 fatty acids, poultry, and legumes consistently score better for cardiovascular health and longevity. The Mediterranean diet, built around plants, olive oil, fish, and modest poultry, carries some of the strongest healthspan evidence in nutrition science. Yet honest science adds nuance too: lean unprocessed beef carries bioavailable iron, zinc, and B12, and observational studies must watch for "healthy user bias."',
      sources: [
        { title: 'Harvard T.H. Chan — Healthy Eating Plate & Red Meat', url: 'https://www.hsph.harvard.edu/nutritionsource/what-should-you-eat/protein/' },
        { title: 'WHO / IARC — Red and Processed Meat Q&A', url: 'https://www.who.int/news-room/questions-and-answers/item/cancer-carcinogenicity-of-the-consumption-of-red-meat-and-processed-meat' },
      ],
    },
    {
      id: 'rm-c3-motivational',
      conceptId: 'ep-rm-health-evidence',
      phase: 'motivational',
      type: 'choice',
      jitMicroIds: ['micro-mediterranean-diet'],
      title: 'Compare the Proteins Honestly',
      prompt: 'Across long-term heart-health and longevity studies, which protein pattern generally outperforms heavy red-meat intake?',
      options: [
        { id: 'a', label: 'Daily processed meats like bacon and hot dogs' },
        { id: 'b', label: 'Fish (omega-3s), legumes, nuts, and poultry—core anchors of the Mediterranean diet' },
        { id: 'c', label: 'Skipping protein entirely' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'WHO/IARC classifies *processed* meat as Group 1 carcinogenic (strongest evidence level) with clear heart-risk links.',
        b: 'Correct! Substituting fish, poultry, and plant proteins for red/processed meat consistently lowers cardiovascular risk.',
        c: 'Protein is essential for muscle, brain, and immune health—it’s the *source mix* that drives long-term risk differences.',
      },
    },
    {
      id: 'rm-c3-multisensory',
      conceptId: 'ep-rm-health-evidence',
      phase: 'multisensory',
      type: 'fact_legend',
      title: 'Sort the Red Meat Health Evidence',
      prompt: 'Distinguish solid clinical consensus from disputed claims and myths.',
      items: [
        {
          id: 'rm-h1',
          claim: 'WHO/IARC classifies processed meat as Group 1 (carcinogenic to humans) and unprocessed red meat as Group 2A (probably carcinogenic).',
          status: 'confirmed',
          explanation: 'Group classifications reflect strength of evidence—not equal absolute risk per serving—so processed meats carry clearer, stronger risk than occasional lean cuts.',
          sourceUrl: 'https://www.who.int/news-room/questions-and-answers/item/cancer-carcinogenicity-of-the-consumption-of-red-meat-and-processed-meat',
          sourceLabel: 'World Health Organization / IARC Q&A',
        },
        {
          id: 'rm-h2',
          claim: 'Eating modest, lean unprocessed red meat automatically causes heart disease for everyone.',
          status: 'disputed',
          explanation: 'Risk scales with dose, processing, cooking method (charring), and overall diet pattern—and observational studies can be confounded by "healthy user bias."',
          sourceUrl: 'https://www.hsph.harvard.edu/nutritionsource/what-should-you-eat/protein/',
          sourceLabel: 'Harvard T.H. Chan School of Public Health',
        },
        {
          id: 'rm-h3',
          claim: 'Fatty fish offers omega-3s that red meat typically lacks in comparable amounts.',
          status: 'confirmed',
          explanation: 'Cold-water fish (salmon, sardines, mackerel) supply marine EPA/DHA omega-3 fatty acids strongly tied to heart and brain health.',
          sourceUrl: 'https://www.hsph.harvard.edu/nutritionsource/what-should-you-eat/fats-and-cholesterol/types-of-fat/omega-3-fats/',
          sourceLabel: 'Harvard T.H. Chan — Omega-3 Fatty Acids',
        },
      ],
      sources: [{ title: 'WHO / IARC Red & Processed Meat Q&A', url: 'https://www.who.int/news-room/questions-and-answers/item/cancer-carcinogenicity-of-the-consumption-of-red-meat-and-processed-meat' }],
    },
    {
      id: 'rm-c3-active',
      conceptId: 'ep-rm-health-evidence',
      phase: 'active',
      type: 'choice',
      hideCueOnRecall: true,
      elaborativeCue: 'Notice WHO separates strength of evidence: *processed* meat sits in Group 1 (definite link), while *unprocessed* red meat sits one step lower in Group 2A (probable link).',
      title: 'Quick Recall: Processed vs. Unprocessed',
      prompt: 'Which nutrition distinction matters MOST when interpreting red-meat health headlines?',
      options: [
        { id: 'a', label: 'Whether the meat is served hot or cold' },
        { id: 'b', label: 'Processed meat (bacon, deli cuts, hot dogs) vs. occasional lean unprocessed cuts—and overall diet context' },
        { id: 'c', label: 'All protein sources carry identical health risk profiles' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Serving temperature doesn’t change curing agents, sodium, or heme-iron effects.',
        b: 'Exact! Distinguishing processed from unprocessed—plus what replaces it—gives an honest picture.',
        c: 'Fatty fish, legumes, and processed meats have measurably different cardiovascular and cancer-risk profiles.',
      },
    },
    {
      id: 'rm-c3-applied',
      conceptId: 'ep-rm-health-evidence',
      phase: 'applied',
      type: 'choice',
      simulationMeta: {
        role: 'Healthspan Skeptic',
        setting: 'Clinic Check-In with Dr. Priya Nair',
        goal: 'Interpret nutrition headlines without exaggerating either side',
      },
      title: 'Applied Check: Spot Healthy-User Bias',
      prompt: 'A study finds people who rarely eat red meat live longer—yet they also exercise more, smoke less, and eat more vegetables. What is the fairest conclusion?',
      options: [
        { id: 'a', label: 'Ignore the study completely—diet never affects health' },
        { id: 'b', label: 'Account for lifestyle confounding, then check randomized trials and substitution studies showing fish, poultry, and legumes outperform heavy red/processed meat' },
        { id: 'c', label: 'Claim a single steak guarantees an early death' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Confounding requires *careful control*, not throwing out decades of converging evidence.',
        b: 'Gold-standard scientific reasoning! Both observational nuance and substitution trials point toward Mediterranean-style moderation.',
        c: 'Overstating risk damages credibility and fuels backlash.',
      },
    },
    makePeer(
      'rm-c3-peer',
      'ep-rm-health-evidence',
      'Talk It Over: Should Health Settle the Ethics?',
      'If red meat is generally less healthy than fish, legumes, or poultry, does that strengthen the case to minimize it—or should health and ethics stay separate conversations?',
      [
        { id: 'connected', label: 'Health reinforces ethics', keywords: ['health', 'mediterranean', 'omega', 'heart', 'stronger', 'align'] },
        { id: 'separate', label: 'Keep health & ethics separate', keywords: ['separate', 'iron', 'b12', 'moderation', 'lean', 'bias'] },
        { id: 'dose', label: 'Dose makes the poison', keywords: ['dose', 'occasion', 'processed', 'limit', 'balance'] },
      ],
      [
        { id: 'p1', name: 'Priya', stance: 'Dose matters', text: 'I treat processed meats as rare treats and lean beef as optional. You don’t need fearmongering to favour the Mediterranean pattern.' },
        { id: 'p2', name: 'Jordan', stance: 'Separate issues', text: 'People eat birthday cake knowing it isn’t optimal—so health alone rarely wins a moral debate. Fairness and sustainability carry more weight.' },
        { id: 'p3', name: 'Amina', stance: 'Aligns cleanly', text: 'For me it’s liberating when science, budget, and ethics point the same direction: beans, fish, and veggies win across the board.' },
        { id: 'p4', name: 'Gavin', stance: 'Nutrient nuance', text: 'My doctor reminds me iron and B12 are easy to absorb from red meat, so if you cut it, plan replacements thoughtfully.' },
      ]
    ),

    // =========================================================================
    // CHAPTER 4: ep-rm-minds-suffering (6 MMMAAP modes)
    // =========================================================================
    {
      id: 'rm-c4-meaningful',
      conceptId: 'ep-rm-minds-suffering',
      phase: 'meaningful',
      type: 'info',
      isMonologue: true,
      title: 'Big Brains: Pigs, Cows & the Family Dog',
      narrationText:
        'Look closely at how we sort animals in our minds. Most people would never tolerate crowding a dog into a barren concrete stall for life. Yet peer-reviewed cognition research shows pigs routinely match or exceed dogs on spatial memory, puzzle solving, and social deception tasks. Cows form lifelong friendships, mourn separation, and show measurable excitement when solving a gate challenge. When an animal has a rich emotional and cognitive life, confinement isn’t just physical discomfort—and waiting lines at slaughterhouses bring fear, unfamiliar smells, and distress.',
      sources: [{ title: 'Marino & Colvin (2015) — Thinking Pigs: A Comparative Review', url: 'https://www.wellbeingintlstudiesrepository.org/acwp_asie/11/' }],
    },
    {
      id: 'rm-c4-motivational',
      conceptId: 'ep-rm-minds-suffering',
      phase: 'motivational',
      type: 'choice',
      jitMicroIds: ['micro-animal-cognition'],
      title: 'The Moral Circle Puzzle',
      prompt: 'If a pig shows comparable curiosity, memory, and social bonding to a dog, what makes most cultures treat them completely differently?',
      options: [
        { id: 'a', label: 'Pigs cannot feel fear or pain' },
        { id: 'b', label: 'Habit, cultural categorization ("pet" vs. "food"), and keeping slaughter out of daily sight' },
        { id: 'c', label: 'Dogs are the only mammal with a neocortex' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Neuroscience confirms pigs and cows have pain receptors, stress hormones (cortisol), and emotional circuits.',
        b: 'Exactly—psychologists call this the *meat paradox*: we care about animal minds yet compartmentalize food animals.',
        c: 'All mammals share a neocortex, with pigs and cows displaying complex social and spatial processing.',
      },
    },
    {
      id: 'rm-c4-multisensory',
      conceptId: 'ep-rm-minds-suffering',
      phase: 'multisensory',
      type: 'fact_legend',
      title: 'Compare Minds Across Species',
      prompt: 'Sort each claim about pig, cow, and dog cognition and farm-animal stress.',
      items: [
        {
          id: 'rm-m1',
          claim: 'Studies find pigs use mirrors to locate hidden food, retain complex spatial memories, and respond to companions’ emotional cues.',
          status: 'confirmed',
          explanation: 'Multiple comparative cognition reviews (including Marino & Colvin, 2015) confirm pigs’ high problem-solving and social intelligence.',
          sourceUrl: 'https://www.wellbeingintlstudiesrepository.org/acwp_asie/11/',
          sourceLabel: 'Marino & Colvin (2015), Int. Journal of Comparative Psychology',
        },
        {
          id: 'rm-m2',
          claim: 'Cows show measurable heart-rate spikes and stress behaviours when separated from bonded herd mates or exposed to chaotic slaughterhouse cues.',
          status: 'confirmed',
          explanation: 'Animal-welfare physiology studies consistently document cortisol and heart-rate elevation under isolation, restraint, and novelty stress.',
          sourceUrl: 'https://www.wellbeingintlstudiesrepository.org/acwp_asie/11/',
          sourceLabel: 'Comparative Animal Welfare Review',
        },
        {
          id: 'rm-m3',
          claim: 'Does higher intelligence mean a smart animal’s suffering matters more—or is capacity to feel pain the real moral line?',
          status: 'disputed',
          explanation: 'Philosophers debate whether cognitive anticipation deepens suffering or whether *any* sentient being capable of pain deserves moral weight equally.',
          sourceUrl: 'https://www.wellbeingintlstudiesrepository.org/acwp_asie/11/',
          sourceLabel: 'Animal Ethics & Sentience Literature',
        },
      ],
      sources: [{ title: 'Marino & Colvin (2015) — Thinking Pigs', url: 'https://www.wellbeingintlstudiesrepository.org/acwp_asie/11/' }],
    },
    {
      id: 'rm-c4-active',
      conceptId: 'ep-rm-minds-suffering',
      phase: 'active',
      type: 'choice',
      hideCueOnRecall: true,
      elaborativeCue: 'Think of *why* people feel uneasy watching farm footage: loving pets while eating equally intelligent farm animals creates cognitive dissonance called the "meat paradox."',
      title: 'Quick Recall: Intelligence vs. Suffering',
      prompt: 'How does advanced cognition (memory, anticipation, social bonding) affect an animal’s experience in industrial barns and plants?',
      options: [
        { id: 'a', label: 'It eliminates stress because animals understand schedules' },
        { id: 'b', label: 'It enables boredom, grief from separation, and fearful anticipation of harm—magnifying welfare harms' },
        { id: 'c', label: 'It only matters for animals kept indoors as pets' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Understanding routines can actually heighten anticipation when cues signal handling or separation.',
        b: 'Yes! Rich cognition turns cramped, barren environments and loud slaughter queues into psychological as well as physical distress.',
        c: 'Biology doesn’t check a pet collar before firing pain or fear circuits.',
      },
    },
    {
      id: 'rm-c4-applied',
      conceptId: 'ep-rm-minds-suffering',
      phase: 'applied',
      type: 'choice',
      simulationMeta: {
        role: 'Welfare Standards Reviewer',
        setting: 'Ethics Committee Table',
        goal: 'Separate welfare improvements from deeper moral questions',
      },
      title: 'Applied Question: Does Better Design Solve It?',
      prompt: 'A producer designs quieter chutes, outdoor pasture, and zero visual stress cues before slaughter. What is the fairest evaluation of that change?',
      options: [
        { id: 'a', label: 'It dramatically reduces suffering—yet still leaves open whether taking a healthy sentient animal’s life is justified when alternatives exist' },
        { id: 'b', label: 'It changes nothing at all; every farm is morally identical' },
        { id: 'c', label: 'It proves animals prefer being raised for meat' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Sharp, nuanced reasoning! It credits real suffering-reduction while keeping the deeper ethical question honest.',
        b: 'From the animal’s lived experience, life in a pasture vs. extreme confinement is a huge difference.',
        c: 'Reducing fear is humane care, not consent.',
      },
    },
    makePeer(
      'rm-c4-peer',
      'ep-rm-minds-suffering',
      'Talk It Over: Should Intelligence Set the Moral Line?',
      'Some people feel worse about eating "big-brained" animals like pigs and cows than fish or insects. Should intelligence determine who we avoid eating—or just the capacity to feel pain?',
      [
        { id: 'sentience', label: 'Capacity to suffer matters most', keywords: ['pain', 'suffer', 'sentient', 'feel', 'fear', 'nervous'] },
        { id: 'cognition', label: 'Intelligence deepens suffering', keywords: ['brain', 'smart', 'pig', 'dog', 'memory', 'anticipation'] },
        { id: 'spectrum', label: 'Pragmatic moral spectrum', keywords: ['spectrum', 'step', 'reduce', 'red meat', 'shellfish', 'fish'] },
      ],
      [
        { id: 'p1', name: 'Sonia', stance: 'Sentience line', text: 'Jeremy Bentham nailed it: the question isn’t "can they do math," it’s "can they suffer?"' },
        { id: 'p2', name: 'Owen', stance: 'Intelligence matters', text: 'Grief and anticipation multiply suffering. That’s why losing a dog or confining a pig hits harder than swatting a mosquito.' },
        { id: 'p3', name: 'Rina', stance: 'Pragmatic steps', text: 'Starting by cutting mammals with rich social lives makes total intuitive sense—you don’t need philosophical perfection to do less harm.' },
        { id: 'p4', name: 'Eli', stance: 'Check our bias', text: 'If we used IQ strictly for humans, we’d fail morality immediately. So intelligence is a clue to inner life, not a license to harm smaller minds.' },
      ]
    ),

    // =========================================================================
    // CHAPTER 5: ep-rm-humane-arguments (6 MMMAAP modes)
    // =========================================================================
    {
      id: 'rm-c5-meaningful',
      conceptId: 'ep-rm-humane-arguments',
      phase: 'meaningful',
      type: 'info',
      isMonologue: true,
      title: 'Sam’s Counter-Case: A Good Life, One Bad Second',
      narrationText:
        'To think critically, you have to face the strongest argument against your own view. Meet Sam, a small-scale rancher. He hates factory farms as much as Maya does. Yet he asks: "Have you seen how deer and cattle die in the wild? Starvation, parasites, freezing, or being eaten alive by predators." On Sam’s pasture, cattle graze under open sky, stay with calves, and die instantaneously from a bolt or rifle shot without ever seeing a slaughter line. His challenge is sharp: if you compare a good pasture life and one instant second to nature—isn’t that more humane?',
      sources: [{ title: 'Our World in Data — Less Meat or Sustainable Meat?', url: 'https://ourworldindata.org/less-meat-or-sustainable-meat' }],
    },
    {
      id: 'rm-c5-motivational',
      conceptId: 'ep-rm-humane-arguments',
      phase: 'motivational',
      type: 'choice',
      jitMicroIds: ['micro-wild-vs-farm-death'],
      title: 'Compare the Right Baseline',
      prompt: 'When evaluating Sam’s "wild death is worse" argument, what hidden comparison error should a critical thinker check FIRST?',
      options: [
        { id: 'a', label: 'Whether cattle prefer summer or winter' },
        { id: 'b', label: 'A bred farm cow wouldn’t otherwise exist in the wild—the real choice is creating/ending that life vs. eating plants instead' },
        { id: 'c', label: 'Predators never hunt in nature' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Both seasonal comfort and shelter matter, yet that’s not the core logical premise.',
        b: 'Sharp! For *wild hunting*, wild death is the relevant baseline. For *bred livestock*, we choose whether that animal is born into existence at all.',
        c: 'Wild death really is brutal—acknowledging that honestly keeps the steelman fair.',
      },
    },
    {
      id: 'rm-c5-multisensory',
      conceptId: 'ep-rm-humane-arguments',
      phase: 'multisensory',
      type: 'fact_legend',
      title: 'Trace the Humane-Meat Argument to Its Axioms',
      prompt: 'Test the strongest pro-meat claims down to their core moral premises.',
      items: [
        {
          id: 'rm-a1',
          claim: 'Wild animals commonly die from starvation, disease, exposure, or predation—rarely peacefully of old age.',
          status: 'confirmed',
          explanation: 'Ecologists confirm quick, painless deaths are rare in nature; this is why hunters often frame swift shots as comparatively merciful.',
          sourceUrl: 'https://ourworldindata.org/less-meat-or-sustainable-meat',
          sourceLabel: 'Wildlife & Food Ethics Literature',
        },
        {
          id: 'rm-a2',
          claim: 'Pasture-raised, on-farm gunshot dispatch gives cattle a better life than industrial feedlots—yet cannot feed 8 billion people at current meat-consumption levels.',
          status: 'confirmed',
          explanation: 'Land-use analyses show replacing all current beef with pasture-only beef would require massive extra land clearing unless total consumption falls dramatically.',
          sourceUrl: 'https://ourworldindata.org/less-meat-or-sustainable-meat',
          sourceLabel: 'Our World in Data — Pasture Land Scaling',
        },
        {
          id: 'rm-a3',
          claim: '"A good life and one bad second" automatically settles the ethics of raising and killing cattle.',
          status: 'disputed',
          explanation: 'It depends on your underlying moral axiom: minimizing suffering vs. respecting an animal’s right to keep living.',
          sourceUrl: 'https://ourworldindata.org/less-meat-or-sustainable-meat',
          sourceLabel: 'Applied Ethics Debate',
          reasoningTree: {
            prompt: 'Which core moral axiom separates Sam (humane rancher) from Maya (meat minimalist)?',
            options: [
              {
                id: 'ax1',
                label: 'If suffering is minimized and death is instant, ending a life we created can be ethical.',
                feedback: 'That captures the strongest welfarist / "good life, one bad second" axiom—though Maya still raises scale and sustainability.',
                isAxiom: true,
                sourceUrl: 'https://ourworldindata.org/less-meat-or-sustainable-meat',
                sourceLabel: 'Our World in Data — Sustainable Meat',
              },
              {
                id: 'ax2',
                label: 'If we don’t need meat to thrive, intentionally ending a healthy sentient life remains ethically questionable—even gently.',
                feedback: 'That captures the strongest rights / abolitionist axiom—honouring both Sam’s cruelty reduction and the animal’s interest in living.',
                isAxiom: true,
                sourceUrl: 'https://www.wellbeingintlstudiesrepository.org/acwp_asie/11/',
                sourceLabel: 'Sentience & Ethics Review',
              },
            ],
          },
        },
      ],
      sources: [{ title: 'Our World in Data — Less Meat or Sustainable Meat?', url: 'https://ourworldindata.org/less-meat-or-sustainable-meat' }],
    },
    {
      id: 'rm-c5-active',
      conceptId: 'ep-rm-humane-arguments',
      phase: 'active',
      type: 'choice',
      hideCueOnRecall: true,
      elaborativeCue: 'Two different moral foundations can agree factory farming is unacceptable while disagreeing on small-scale pasture beef.',
      title: 'Quick Recall: Where Both Sides Actually Agree',
      prompt: 'Even when Maya and Sam disagree on whether pasture-raised beef is ethical, what MAJOR point do both steelmanned positions typically agree on?',
      options: [
        { id: 'a', label: 'Industrial factory confinement causes unacceptable suffering and warrants far lower red-meat demand' },
        { id: 'b', label: 'Processed deli meats are ideal for daily longevity' },
        { id: 'c', label: 'Tradition should never be questioned' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Yes! Finding real common ground turns dinner-table arguments into honest shared progress.',
        b: 'Neither Sam nor Maya defends daily processed factory meats.',
        c: 'Both question autopilot industrial habits.',
      },
    },
    {
      id: 'rm-c5-applied',
      conceptId: 'ep-rm-humane-arguments',
      phase: 'applied',
      type: 'choice',
      simulationMeta: {
        role: 'Ethical Decision Maker',
        setting: 'Closing Dinner Reflection',
        goal: 'Articulate your personal stance while steelmanning the opposite view',
      },
      title: 'Applied Capstone: Steelman Before You Decide',
      prompt: 'Someone says: "I raise my own grass-fed steer, never torture it, and dispatch it in a fraction of a second." Which response is intellectually strongest?',
      options: [
        { id: 'a', label: '"You’re literally no different from a factory farm."' },
        { id: 'b', label: '"I respect how far that is from factory farming—yet I still weigh the planet’s scaling limit and whether ending a healthy animal’s life is necessary when I can eat plants or fish."' },
        { id: 'c', label: '"Stop talking—I don’t want to hear counterarguments."' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Ignoring the welfare difference between pasture and industrial barns weakens your own credibility.',
        b: 'Steelman achieved! You acknowledge the strongest version of Sam’s view and still explain your own values clearly.',
        c: 'Shutting down counterarguments breeds the exact defensiveness this module unpacks.',
      },
    },
    makePeer(
      'rm-c5-peer',
      'ep-rm-humane-arguments',
      'Final Reflection: Where Do You Land on Red Meat?',
      'After weighing climate math, family tradition, healthspan, animal minds, and pasture-raised "one bad second" ranching, how would you summarize your own thoughtful stance—and one thing you respect about the other side?',
      [
        { id: 'reduce', label: 'Meat minimalist / reduce', keywords: ['reduce', 'minimalist', 'less', 'occasion', 'swap', 'beans', 'fish'] },
        { id: 'ethical_pasture', label: 'Pasture / humane sourcing', keywords: ['pasture', 'grass', 'local', 'humane', 'farm', 'hunter', 'sam'] },
        { id: 'plant_based', label: 'Avoid red meat / plant-based', keywords: ['vegan', 'avoid', 'stop', 'sentient', 'life', 'plant'] },
        { id: 'empathy', label: 'Empathy & respect across table', keywords: ['respect', 'family', 'tradition', 'empathy', 'judge', 'listen'] },
      ],
      [
        { id: 'p1', name: 'Maya', stance: 'Meat minimalist', text: 'I’m staying mostly plant-based with zero lecturing. I respect Uncle Frank’s memories and Sam’s care—even while I choose differently.' },
        { id: 'p2', name: 'Frank', stance: 'Open tradition', text: 'Honestly, learning that a quiet plate isn’t an attack on Grandma makes me way less defensive. Maybe Sunday roast becomes once a month.' },
        { id: 'p3', name: 'Sam', stance: 'Less, better meat', text: 'If everybody ate half as much beef and sourced what they kept responsibly, both the planet and the animals would be way better off.' },
        { id: 'p4', name: 'Zoe', stance: 'Plant-forward ethics', text: 'I still can’t square ending a pig’s or cow’s life when I thrive on legumes—yet I’d way rather talk with a thoughtful rancher than fight at dinner.' },
      ]
    ),
  ],
};
