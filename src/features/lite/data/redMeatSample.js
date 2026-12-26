/**
 * General Public / University-Ready Policy & Ethics Demo:
 * "Commission on the Future Plate"
 *
 * Narrative Frame: International Sustainability & Ethics Task Force
 * (policy briefings, primary evidence review, public hearings, and steelmanned testimony).
 *
 * Accessible via `?demo=red-meat`, `#/demo/red-meat`, or `/red-meat`.
 * Intake Confirmed: International Task Force · General Public / University-Ready ·
 * 4-Level Axiom-Branching Evidence Detective Trees · Staging Only · Text First (TTS deferred).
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
      'Take a clear, reasoned policy or ethical position',
      'Steelman the strongest counter-testimony from the hearing',
      'Synthesize a fellow delegate’s perspective in Stage 3',
    ],
    placeholder: 'Submit your task-force memo response...',
    minInitialChars: 35,
    minSynthesisChars: 45,
    themeClusters: clusters,
    peerResponses: peers,
    sources: [{ title: 'Our World in Data — Less Meat or Sustainable Meat?', url: 'https://ourworldindata.org/less-meat-or-sustainable-meat' }],
  };
}

export const RED_MEAT_ETHICS_DEMO = {
  schemaVersion: '2.1.0',
  locale: 'en-CA',
  targetAge: 'General Public / University-Ready',
  contentRating: 'PG',
  contentWarnings: [
    'Brief, non-graphic policy discussion of livestock slaughter and wild predation',
  ],
  packageId: 'red-meat-ethics-demo',
  version: 2,
  title: 'Commission on the Future Plate',
  subtitle: 'International Task Force · Sustainability, Health, Animal Minds & Ethics',
  isDemo: true,
  storyBible: {
    seriesTitle: 'Commission on the Future Plate',
    corePremise:
      'You serve as a junior policy fellow on an International Sustainability & Ethics Task Force. Across five public-hearing dockets, examine the strongest evidence for and against red meat—weighing global resource math, cultural resistance to moral change, nutrition & healthspan, comparative animal cognition, and pasture-raised welfare arguments—before drafting a balanced recommendation.',
    tone: 'Incisive, empathetic, university-ready policy & philosophical inquiry',
    recurringCast: [
      {
        name: 'Dr. Elena Reyes',
        role: 'Task Force Chair (Food Systems)',
        motive: 'Keeps hearings anchored to lifecycle data, global scaling limits, and honest trade-offs.',
        firstIntroducedIn: 'ep-rm-footprint',
      },
      {
        name: 'Prof. David Okafor',
        role: 'Behavioural Psychologist',
        motive: 'Explains why moralized diet shifts provoke public backlash (*do-gooder derogation*) while personal preferences draw zero anger.',
        firstIntroducedIn: 'ep-rm-table-tension',
      },
      {
        name: 'Dr. Priya Nair',
        role: 'Epidemiologist & Nutrition Lead',
        motive: 'Tests claims around red meat, poultry, omega-3-rich fish, and the Mediterranean diet while accounting for healthy-user bias.',
        firstIntroducedIn: 'ep-rm-health-evidence',
      },
      {
        name: 'Dr. Mei-Ling Chen',
        role: 'Comparative Neuroethologist',
        motive: 'Presents peer-reviewed evidence on pig, cow, and dog cognition and how awareness intersects with confinement and slaughter.',
        firstIntroducedIn: 'ep-rm-minds-suffering',
      },
      {
        name: 'Samir Patel',
        role: 'Pasture-Grazing Rancher (Rural Witness)',
        motive: 'Delivers the strongest defense of low-volume meat: open-sky pasture, swift dispatch, and the brutal reality of wild death.',
        firstIntroducedIn: 'ep-rm-humane-arguments',
      },
    ],
    deferredNames: ['Poore & Nemecek', 'Minson & Monin', 'IARC Group 2A', 'Bill Gates', 'Lori Marino'],
  },
  overviewTrailer: {
    headline: 'How Should Humanity Decide What Belongs on the Future Plate?',
    hookQuestion:
      'Every day, billions of plates sit at the crossroads of climate physics, cultural identity, human healthspan, and animal consciousness. Your International Task Force has been handed five contested dockets—and strict orders not to preach, mock tradition, or ignore the strongest counter-arguments on either side.',
    teaserBeats: [
      'Docket 1: Audit global land, water, and grain conversion math—and test the regenerative pasture counter-claim.',
      'Docket 2: Examine why moralized food choices spark fierce cultural resistance while picky eating rarely does.',
      'Docket 3: Evaluate red meat against chicken, omega-3-rich fish, and the Mediterranean diet without ignoring study confounding.',
      'Docket 4 & 5: Compare pig, cow, and dog cognition—then steelman wild predation and "good life, one bad second" ranching.',
    ],
    keyTakeaways: [
      'Quantify resource trade-offs between industrial feedlots, pasture grazing, and plant-forward diets.',
      'Explain cultural defensiveness and tradition-vs-reflection dynamics using behavioural science.',
      'Weigh cardiovascular, longevity, and micronutrient evidence on red meat with epistemic humility.',
      'Trace both welfare and rights-based ethics of animal intelligence and humane slaughter down to core axioms.',
    ],
    estimatedMinutes: 25,
    cliffhanger: 'Take your seat at the commission table. Docket 01 opens with global land and water projections for the next thirty years.',
  },
  successCriteria: {
    requiredMediumCount: 5,
    requiredHardCount: 0,
    requireAllConcepts: true,
    summary:
      'Complete all 5 public-hearing dockets—including every 4-level axiom-branching evidence tree—and submit your balanced closing delegate memo.',
  },
  remedialActivities: [],
  concepts: [
    // CORE CONCEPTS (5)
    {
      id: 'ep-rm-footprint',
      title: 'Docket 1: Global Sustainability & Resource Math',
      role: 'core',
      nodeKind: 'core',
      summary: 'Water, land, and grain conversion ratios, climate-tech voices, "meat minimalism," and regenerative pasture counter-evidence.',
    },
    {
      id: 'ep-rm-table-tension',
      title: 'Docket 2: Culture, Tradition & Moral Resistance',
      role: 'core',
      nodeKind: 'core',
      summary: 'Why quiet moral or health choices provoke defensiveness (*do-gooder derogation*), preference vs. ethics asymmetry, and tradition vs. critical inquiry.',
    },
    {
      id: 'ep-rm-health-evidence',
      title: 'Docket 3: Healthspan & the Mediterranean Benchmark',
      role: 'core',
      nodeKind: 'core',
      summary: 'Red meat vs. poultry and omega-3-rich fish, WHO/IARC processed vs. unprocessed distinctions, iron/B12 nuance, and healthy-user bias.',
    },
    {
      id: 'ep-rm-minds-suffering',
      title: 'Docket 4: Comparative Minds & Capacity to Suffer',
      role: 'core',
      nodeKind: 'core',
      summary: 'Peer-reviewed cognition across pigs, cows, and dogs—and how memory and anticipation magnify distress in confinement and slaughter.',
    },
    {
      id: 'ep-rm-humane-arguments',
      title: 'Docket 5: Steelmanning the Case for Meat',
      role: 'core',
      nodeKind: 'core',
      summary: 'Wild predation vs. swift dispatch, baseline fallacies, pasture-grazed "good life, one bad second" ranching, and global scaling limits.',
    },

    // JIT MICRO-CONCEPTS (5)
    {
      id: 'micro-feed-conversion',
      title: 'Feed & Water Conversion Ratio',
      role: 'micro',
      nodeKind: 'micro',
      summary: 'Why cycling crops through ruminants multiplies land, water, and methane per unit of protein.',
      jitEnterBridge: 'Quick technical brief before the chair opens questioning—let’s inspect the trophic conversion ratio behind beef.',
      jitReturnBridge: 'Briefing complete. Return to Docket 1’s policy dilemma.',
    },
    {
      id: 'micro-do-gooder-derogation',
      title: 'Do-Gooder Derogation',
      role: 'micro',
      nodeKind: 'micro',
      summary: 'Experimental psychology explaining why silent ethical choices are frequently perceived as unspoken criticism.',
      jitEnterBridge: 'Before Prof. Okafor presents public-hearing data, here is the core psychological mechanism in sixty seconds.',
      jitReturnBridge: 'With that mechanism defined, return to Docket 2.',
    },
    {
      id: 'micro-mediterranean-diet',
      title: 'The Mediterranean Diet Pattern',
      role: 'micro',
      nodeKind: 'micro',
      summary: 'Why decades of cohort and trial data anchor healthspan around plants, olive oil, fish, and poultry.',
      jitEnterBridge: 'Quick epidemiological snapshot—what dietary pattern actually serves as the benchmark in longevity research?',
      jitReturnBridge: 'Now return to Dr. Nair’s evidence docket.',
    },
    {
      id: 'micro-animal-cognition',
      title: 'Comparative Animal Cognition',
      role: 'micro',
      nodeKind: 'micro',
      summary: 'How behavioural scientists test spatial memory, mirror use, emotional contagion, and social bonds across species.',
      jitEnterBridge: 'Pause the hearing for a quick lab brief on how neuroethologists compare pigs, cows, and dogs.',
      jitReturnBridge: 'Carry those cognitive findings back into Docket 4.',
    },
    {
      id: 'micro-wild-vs-farm-death',
      title: 'Wild Mortality vs. Controlled Dispatch',
      role: 'micro',
      nodeKind: 'micro',
      summary: 'Comparing natural predation, starvation, and disease with instantaneous captive-bolt or gunshot dispatch.',
      jitEnterBridge: 'Before questioning Samir Patel, review the ecological baseline for how wild mammals actually die.',
      jitReturnBridge: 'Now evaluate the strongest pro-meat testimony fairly.',
    },
  ],
  activities: [
    // =========================================================================
    // DOCKET 1: ep-rm-footprint (6 MMMAAP modes)
    // =========================================================================
    {
      id: 'rm-c1-meaningful',
      conceptId: 'ep-rm-footprint',
      phase: 'meaningful',
      type: 'info',
      isMonologue: true,
      title: 'Chair’s Opening Brief: Feeding Ten Billion',
      narrationText:
        'Chair Elena Reyes taps her microphone. "By mid-century, global food demand will surge while arable land and fresh water remain strictly finite. Major climate assessments—and technology investors like Bill Gates—identify ruminant meat as one of the steepest decarbonization challenges we face. Yet across the public, millions reject all-or-nothing mandates and instead adopt meat minimalism: cutting back gradually to vote with their purchasing power. Our first docket asks: what do the numbers actually support?"',
      sources: [{ title: 'Our World in Data — Environmental Impacts of Food', url: 'https://ourworldindata.org/environmental-impacts-of-food' }],
    },
    {
      id: 'rm-c1-motivational',
      conceptId: 'ep-rm-footprint',
      phase: 'motivational',
      type: 'choice',
      jitMicroIds: ['micro-feed-conversion'],
      title: 'Policy Strategy: Mandate or Gradual Reduction?',
      prompt: 'When a commission weighs individual purchasing shifts ("meat minimalism") against public frustration over heavy-handed bans, which framing typically delivers more durable emissions cuts?',
      options: [
        { id: 'a', label: 'Wait exclusively for future lab-grown meats before nudging current consumption' },
        { id: 'b', label: 'Encourage gradual reduction and plant-forward defaults while scaling cleaner production research' },
        { id: 'c', label: 'Dismiss individual consumer shifts as mathematically irrelevant' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Innovation helps over decades, yet relying on unscaled future tech forfeits achievable near-term reductions.',
        b: 'Strong policy design. Combining accessible defaults, reduction culture, and R&D avoids backlash while bending the emissions curve.',
        c: 'Aggregated shifts alter retail supply chains, research investment, and political feasibility for reform.',
      },
    },
    {
      id: 'rm-c1-multisensory',
      conceptId: 'ep-rm-footprint',
      phase: 'multisensory',
      type: 'fact_legend',
      title: 'Evidence Detective: Global Footprint Claims',
      prompt: 'Classify each testimony claim from Docket 1 and drill down disputed claims to their underlying axioms.',
      items: [
        {
          id: 'rm-f1',
          claim: 'Beef typically generates far more greenhouse gases and requires far more land per 100 grams of protein than beans, tofu, or poultry.',
          status: 'confirmed',
          explanation: 'Global meta-analyses (Poore & Nemecek, Science / Our World in Data) show beef emits roughly 10–25× more CO₂-equivalents per gram of protein than legumes or chicken.',
          sourceUrl: 'https://ourworldindata.org/environmental-impacts-of-food',
          sourceLabel: 'Our World in Data (Poore & Nemecek)',
        },
        {
          id: 'rm-f2',
          claim: 'Well-managed rotational pasture grazing completely cancels out all methane emitted by cattle at global scale.',
          status: 'disputed',
          explanation: 'Soil carbon sequestration can offset part of emissions on non-arable land, yet soil saturation and total global land limits prevent full neutralization at current beef demand.',
          sourceUrl: 'https://www.fao.org/livestock-environment/en',
          sourceLabel: 'FAO Livestock & Environment Assessment',
          reasoningTree: {
            prompt: 'Level 1 — What distinguishes rotational pasture from industrial feedlot beef?',
            options: [
              {
                id: 'r1',
                label: 'Grass-fed cattle produce zero methane.',
                feedback: 'Not quite—fibrous grass digestion actually increases methane emitted per kilogram of beef because cattle grow slower.',
                nextPrompt: 'Level 2 — Knowing methane remains, what ecological benefit DOES well-managed grazing offer?',
                nextOptions: [
                  {
                    id: 'r1a',
                    label: 'It can rebuild soil organic carbon and utilize land unsuited to row crops.',
                    feedback: 'Accurate—now check Level 3: can that offset current global beef demand indefinitely?',
                    nextPrompt: 'Level 3 — What happens when soil approaches carbon saturation or global demand stays high?',
                    nextOptions: [
                      {
                        id: 'r1a1',
                        label: 'Offsets flatten while land demand expands—so low-volume grazing works only alongside lower total beef consumption.',
                        feedback: 'Axiom reached: ecology and scaling math both matter at once.',
                        isAxiom: true,
                        sourceUrl: 'https://ourworldindata.org/less-meat-or-sustainable-meat',
                        sourceLabel: 'Our World in Data — Less Meat or Sustainable Meat?',
                      },
                    ],
                  },
                ],
              },
              {
                id: 'r2',
                label: 'Pasture grazing improves soil health on non-arable land, yet still requires dramatically lower global beef volume to scale.',
                feedback: 'Axiom reached cleanly: you separated local ecological upside from planetary scaling constraints.',
                isAxiom: true,
                sourceUrl: 'https://www.fao.org/livestock-environment/en',
                sourceLabel: 'FAO Livestock Assessment',
              },
            ],
          },
        },
        {
          id: 'rm-f3',
          claim: 'Eliminating red meat worldwide would instantly remove 100% of global greenhouse emissions.',
          status: 'local_legend_unverified',
          explanation: 'All food systems combined represent roughly a quarter to a third of global emissions; energy, transport, and industry remain larger.',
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
      elaborativeCue: 'Trophic energy loss: animals spend most feed calories on body heat, motion, and digestion rather than edible meat.',
      title: 'Quick Recall: The Resource Multiplier',
      prompt: 'Which physical mechanism explains why beef requires far more feed, water, and land per calorie than eating plants directly?',
      options: [
        { id: 'a', label: 'Metabolic loss—cattle burn most ingested calories maintaining body heat, motion, and digestion' },
        { id: 'b', label: 'Transport emissions exceed farming emissions for every crop' },
        { id: 'c', label: 'Cattle cannot digest agricultural byproducts' },
      ],
      correctOptionId: 'a',
      sequenceSteps: [
        'Cultivate feed crops with land, fertilizer, and water',
        'Animal expends most calories on metabolism and growth',
        'Ruminant fermentation releases methane',
        'Smaller energy fraction returns as edible protein',
      ],
      feedbackByOptionId: {
        a: 'Exact. Trophic conversion loss is the primary driver of beef’s steep land and water multiplier.',
        b: 'For beef, farm-stage production vastly outweighs transport distance.',
        c: 'Many ruminants do convert crop byproducts and grass on non-arable land—another reason nuance matters.',
      },
    },
    {
      id: 'rm-c1-applied',
      conceptId: 'ep-rm-footprint',
      phase: 'applied',
      type: 'choice',
      simulationMeta: {
        role: 'Food Policy Analyst',
        setting: 'Municipal Procurement Review',
        goal: 'Lower institutional meal emissions sharply without triggering political backlash',
      },
      title: 'Applied Brief: Redesign a Public Cafeteria Menu',
      prompt: 'A university dining hall currently serves beef five days a week. Which procurement shift achieves the largest verified footprint drop with high student satisfaction?',
      options: [
        { id: 'a', label: 'Keep five beef days, just source spices locally' },
        { id: 'b', label: 'Make legumes, poultry, and sustainable fish the flavorful default three days a week, reserving smaller portions of regional beef for twice weekly' },
        { id: 'c', label: 'Replace all beef with imported ultra-processed snacks' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Food miles and minor ingredients barely move the needle relative to protein composition.',
        b: 'Evidence-backed win: protein substitution delivers far bigger cuts than "eat local" tweaks alone.',
        c: 'Trading whole foods for ultra-processed imports harms both healthspan and sustainability.',
      },
    },
    makePeer(
      'rm-c1-peer',
      'ep-rm-footprint',
      'Delegate Hearing: Consumer Shifts vs. Food-Tech Scale',
      'Should public strategy prioritize changing daily consumer habits (meat minimalism), or investing heavily in policy and alternative-protein technology championed by climate financiers?',
      [
        { id: 'consumer', label: 'Consumer habits & demand', keywords: ['demand', 'dollar', 'habit', 'minimalist', 'reduce', 'vote'] },
        { id: 'tech_policy', label: 'Policy & food tech', keywords: ['policy', 'subsidy', 'tech', 'gates', 'scale', 'innovation'] },
        { id: 'dual', label: 'Dual-track reinforcement', keywords: ['both', 'culture', 'together', 'reinforce', 'signal'] },
      ],
      [
        { id: 'p1', name: 'Devon', stance: 'Policy & tech', text: 'History shows cheap, tasty technological substitutes outperform moral persuasion at global scale.' },
        { id: 'p2', name: 'Leila', stance: 'Consumer demand', text: 'Demand shifts create the market runway for better products today—before breakthroughs finish scaling.' },
        { id: 'p3', name: 'Omar', stance: 'Dual-track', text: 'Cultural acceptance makes subsidy reform politically survivable. Both tracks reinforce each other.' },
        { id: 'p4', name: 'Hannah', stance: 'Quality over volume', text: 'Procurement should reward regenerative, low-volume grazing rather than flattening all beef into feedlot metrics.' },
      ]
    ),

    // =========================================================================
    // DOCKET 2: ep-rm-table-tension (6 MMMAAP modes)
    // =========================================================================
    {
      id: 'rm-c2-meaningful',
      conceptId: 'ep-rm-table-tension',
      phase: 'meaningful',
      type: 'info',
      isMonologue: true,
      title: 'Behavioural Brief: Why Quiet Choices Spark Backlash',
      narrationText:
        'Prof. David Okafor clicks to a surprising chart. "Across public surveys, almost nobody feels insulted when someone simply dislikes mushrooms or avoids shellfish out of personal taste. Yet the moment a citizen declines red meat for health, sustainability, or solidarity with an ethical partner, observers often respond with irritation—even saying they have less respect for that person, without a single critical word being spoken. Why? Because moral choices implicitly invite reflection on inherited traditions."',
      sources: [{ title: 'Minson & Monin (2012) — Do-Gooder Derogation', url: 'https://journals.sagepub.com/doi/10.1177/1948550611415695' }],
    },
    {
      id: 'rm-c2-motivational',
      conceptId: 'ep-rm-table-tension',
      phase: 'motivational',
      type: 'choice',
      jitMicroIds: ['micro-do-gooder-derogation'],
      title: 'The Preference vs. Principle Asymmetry',
      prompt: 'Why does declining meat on moral or health grounds reliably trigger stronger backlash than declining a food simply due to picky taste?',
      options: [
        { id: 'a', label: 'Taste preferences never involve price differences' },
        { id: 'b', label: 'People anticipate unspoken moral judgment from principled abstainers and respond defensively' },
        { id: 'c', label: 'Society forbids all dietary differences universally' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Price alone cannot explain moralized reactions like reporting "less respect."',
        b: 'Correct—Minson & Monin (2012) termed this defensive pushback *do-gooder derogation*.',
        c: 'Allergies and dislikes rarely spark hostility; perceived moral comparison is the trigger.',
      },
    },
    {
      id: 'rm-c2-multisensory',
      conceptId: 'ep-rm-table-tension',
      phase: 'multisensory',
      type: 'fact_legend',
      title: 'Evidence Detective: Tradition vs. Critical Inquiry',
      prompt: 'Sort each behavioural and philosophical claim from Docket 2.',
      items: [
        {
          id: 'rm-t1',
          claim: 'Controlled psychology experiments show participants often derogate vegetarians because they expect moral judgment—even before anything judgmental is said.',
          status: 'confirmed',
          explanation: 'Minson & Monin (2012) replicated this effect across multiple experimental studies.',
          sourceUrl: 'https://journals.sagepub.com/doi/10.1177/1948550611415695',
          sourceLabel: 'Minson & Monin (2012), SPPS',
        },
        {
          id: 'rm-t2',
          claim: 'A dietary tradition that sustained past generations is automatically justified regardless of modern ecological or industrial changes.',
          status: 'disputed',
          explanation: 'Heritage carries deep cultural value and memory, yet past scarcity differs fundamentally from today’s industrial scale and available alternatives.',
          sourceUrl: 'https://ourworldindata.org/meat-production',
          sourceLabel: 'Our World in Data — Historical Meat Production',
          reasoningTree: {
            prompt: 'Level 1 — What philosophical pitfall occurs when "we’ve always done it" ends a debate?',
            options: [
              {
                id: 'tr1',
                label: 'The appeal to tradition—mistaking historical continuity for ethical justification.',
                feedback: 'Sharp! Now test Level 2: should traditions therefore be dismissed outright?',
                nextPrompt: 'Level 2 — How does a fair commission treat cultural food heritage alongside critical reflection?',
                nextOptions: [
                  {
                    id: 'tr1a',
                    label: 'Honour the belonging and memory traditions carry while still subjecting modern production methods to critical scrutiny.',
                    feedback: 'Axiom reached: respect for culture and ethical inquiry can coexist.',
                    isAxiom: true,
                    sourceUrl: 'https://ourworldindata.org/meat-production',
                    sourceLabel: 'Historical Food Transitions',
                  },
                ],
              },
              {
                id: 'tr2',
                label: 'No pitfall exists—traditions are exempt from moral scrutiny.',
                feedback: 'History shows many long-standing traditions evolved precisely because communities reflected critically on them.',
                nextPrompt: 'If traditions can evolve, what keeps change respectful rather than condescending?',
                nextOptions: [
                  {
                    id: 'tr2a',
                    label: 'Invite voluntary reflection and shared rituals instead of shaming people for their heritage.',
                    feedback: 'Axiom reached: humility lowers defensiveness and opens dialogue.',
                    isAxiom: true,
                    sourceUrl: 'https://journals.sagepub.com/doi/10.1177/1948550611415695',
                    sourceLabel: 'Minson & Monin (2012)',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'rm-t3',
          claim: 'Anyone who abstains from meat in solidarity with a partner is secretly lecturing everyone around them.',
          status: 'local_legend_unverified',
          explanation: 'Dietary choices often reflect relationship solidarity, personal health, or quiet reflection rather than criticism of others.',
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
      elaborativeCue: 'When peers feel silently judged by a moral abstainer, they preemptively push back against the perceived "do-gooder."',
      title: 'Quick Recall: Name the Mechanism',
      prompt: 'Which term describes criticizing or losing respect for someone’s quiet ethical choice due to anticipated moral judgment?',
      options: [
        { id: 'a', label: 'Confirmation bias' },
        { id: 'b', label: 'Do-gooder derogation' },
        { id: 'c', label: 'Diffusion of responsibility' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Confirmation bias selects evidence confirming prior beliefs.',
        b: 'Exact. Naming *do-gooder derogation* helps policymakers design lower-friction public dialogue.',
        c: 'Diffusion of responsibility describes inaction in groups.',
      },
    },
    {
      id: 'rm-c2-applied',
      conceptId: 'ep-rm-table-tension',
      phase: 'applied',
      type: 'choice',
      simulationMeta: {
        role: 'Public Communications Lead',
        setting: 'Town Hall Feedback Session',
        goal: 'De-escalate backlash while preserving space for critical thinking',
      },
      title: 'Applied Messaging: Draft the Task Force Response',
      prompt: 'Citizens worry a plant-forward guideline insults cultural heritage. Which public statement reduces defensiveness while encouraging thoughtful reflection?',
      options: [
        { id: 'a', label: '"Past traditions were ignorant—modern science replaces them."' },
        { id: 'b', label: '"Culinary heritage binds communities together. Our guidelines invite voluntary experimentation with lower-footprint options without policing anyone’s culture or plate."' },
        { id: 'c', label: 'Remove all health and environmental data so nobody feels uncomfortable.' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Condescending framing triggers instant backlash and entrenches resistance.',
        b: 'Constructive and respectful: validates belonging while protecting open critical inquiry.',
        c: 'Hiding evidence fails the public’s right to informed choice.',
      },
    },
    makePeer(
      'rm-c2-peer',
      'ep-rm-table-tension',
      'Delegate Hearing: Heritage vs. Critical Reflection',
      'How should a diverse society balance respect for traditional food cultures with encouraging citizens to think critically about modern industrial meat production?',
      [
        { id: 'heritage', label: 'Protect cultural heritage', keywords: ['culture', 'tradition', 'heritage', 'identity', 'belonging', 'community'] },
        { id: 'critical', label: 'Encourage critical reflection', keywords: ['critical', 'reflect', 'autonomy', 'evidence', 'question', 'think'] },
        { id: 'respect', label: 'Non-judgmental dialogue', keywords: ['respect', 'judge', 'voluntary', 'listen', 'empathy', 'dialogue'] },
      ],
      [
        { id: 'p1', name: 'Carlos', stance: 'Heritage matters', text: 'For diaspora communities, traditional dishes preserve history and resilience—policy must never read like erasure.' },
        { id: 'p2', name: 'Nadia', stance: 'Traditions evolve', text: 'Food heritage has always adapted to new crops, technology, and ethics. Critical inquiry keeps traditions alive rather than frozen.' },
        { id: 'p3', name: 'Tessa', stance: 'No plate policing', text: 'Clear facts plus zero shaming lowers the temperature so people reflect voluntarily instead of hunkering down.' },
        { id: 'p4', name: 'Ben', stance: 'Solidarity lens', text: 'Normalizing mixed menus lets citizens try plant-forward habits in solidarity with peers without triggering culture wars.' },
      ]
    ),

    // =========================================================================
    // DOCKET 3: ep-rm-health-evidence (6 MMMAAP modes)
    // =========================================================================
    {
      id: 'rm-c3-meaningful',
      conceptId: 'ep-rm-health-evidence',
      phase: 'meaningful',
      type: 'info',
      isMonologue: true,
      title: 'Epidemiology Brief: Separating Signal From Hype',
      narrationText:
        'Dr. Priya Nair projects two curves side by side. "When advocates ask why society defends a food that appears less healthy than chicken or omega-3-rich fish, precision matters. Large prospective cohorts consistently show that swapping processed meat—and heavy red-meat intake—for fish, poultry, legumes, and olive oil aligns with the Mediterranean diet and longer healthspan. Yet rigorous epidemiology also notes nuance: lean unprocessed red meat supplies bioavailable iron, zinc, and B12, and observational nutrition data must control carefully for healthy-user bias."',
      sources: [
        { title: 'Harvard T.H. Chan — Protein & Red Meat', url: 'https://www.hsph.harvard.edu/nutritionsource/what-should-you-eat/protein/' },
        { title: 'WHO / IARC — Red & Processed Meat Q&A', url: 'https://www.who.int/news-room/questions-and-answers/item/cancer-carcinogenicity-of-the-consumption-of-red-meat-and-processed-meat' },
      ],
    },
    {
      id: 'rm-c3-motivational',
      conceptId: 'ep-rm-health-evidence',
      phase: 'motivational',
      type: 'choice',
      jitMicroIds: ['micro-mediterranean-diet'],
      title: 'Benchmarking Long-Term Healthspan',
      prompt: 'Across substitution analyses in cardiovascular and longevity research, which protein mix most consistently outperforms heavy red and processed meat intake?',
      options: [
        { id: 'a', label: 'Daily cured and processed meats' },
        { id: 'b', label: 'Omega-3-rich fish, legumes, nuts, and poultry within a Mediterranean-style pattern' },
        { id: 'c', label: 'Eliminating dietary protein altogether' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'WHO/IARC classifies processed meat as Group 1 (strongest evidence of carcinogenicity) alongside elevated CVD risk.',
        b: 'Correct—substitution trials consistently favour fish, poultry, and plant proteins over heavy red/processed meat.',
        c: 'Adequate protein is vital across the lifespan; source quality and balance drive risk differences.',
      },
    },
    {
      id: 'rm-c3-multisensory',
      conceptId: 'ep-rm-health-evidence',
      phase: 'multisensory',
      type: 'fact_legend',
      title: 'Evidence Detective: Healthspan & Nutrition Claims',
      prompt: 'Distinguish verified consensus from disputed interpretation.',
      items: [
        {
          id: 'rm-h1',
          claim: 'WHO/IARC classifies processed meat as Group 1 (carcinogenic to humans) and unprocessed red meat as Group 2A (probably carcinogenic).',
          status: 'confirmed',
          explanation: 'Group numbers denote *strength of evidence*, not equal absolute risk per serving.',
          sourceUrl: 'https://www.who.int/news-room/questions-and-answers/item/cancer-carcinogenicity-of-the-consumption-of-red-meat-and-processed-meat',
          sourceLabel: 'World Health Organization / IARC',
        },
        {
          id: 'rm-h2',
          claim: 'Occasional lean, unprocessed red meat independently causes major chronic disease in every healthy diet context.',
          status: 'disputed',
          explanation: 'Absolute risk scales strongly with dose, processing, cooking method, and what accompanies it on the plate.',
          sourceUrl: 'https://www.hsph.harvard.edu/nutritionsource/what-should-you-eat/protein/',
          sourceLabel: 'Harvard T.H. Chan School of Public Health',
          reasoningTree: {
            prompt: 'Level 1 — Why do epidemiologists distinguish hazard (IARC group) from dose-dependent risk?',
            options: [
              {
                id: 'hn1',
                label: 'Because eating processed meat daily carries far higher absolute risk than occasional lean unprocessed cuts.',
                feedback: 'Correct! Now test Level 2: how do researchers account for lifestyle confounding?',
                nextPrompt: 'Level 2 — What controls for "healthy-user bias" in observational cohorts?',
                nextOptions: [
                  {
                    id: 'hn1a',
                    label: 'Multivariate adjustment, substitution modeling, and randomized controlled feeding trials.',
                    feedback: 'Axiom reached: sound nutrition science integrates dose, substitution, and trial evidence rather than headlines.',
                    isAxiom: true,
                    sourceUrl: 'https://www.hsph.harvard.edu/nutritionsource/what-should-you-eat/protein/',
                    sourceLabel: 'Harvard Nutrition Source',
                  },
                ],
              },
              {
                id: 'hn2',
                label: 'Any classification means one serving equals guaranteed harm.',
                feedback: 'Hazard ratings measure *confidence* in a link at sufficient exposure, not instantaneous toxicity.',
                nextPrompt: 'Which comparison gives the public more honest guidance?',
                nextOptions: [
                  {
                    id: 'hn2a',
                    label: 'Reporting absolute risk per 50 g daily serving alongside healthier Mediterranean substitutions.',
                    feedback: 'Axiom reached: transparent absolute risk builds public trust.',
                    isAxiom: true,
                    sourceUrl: 'https://www.who.int/news-room/questions-and-answers/item/cancer-carcinogenicity-of-the-consumption-of-red-meat-and-processed-meat',
                    sourceLabel: 'WHO / IARC Q&A',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'rm-h3',
          claim: 'Cold-water fatty fish supplies marine EPA/DHA omega-3 fatty acids rarely matched by red meat.',
          status: 'confirmed',
          explanation: 'Omega-3-rich fish anchors Mediterranean-style cardiovascular and cognitive-health recommendations.',
          sourceUrl: 'https://www.hsph.harvard.edu/nutritionsource/what-should-you-eat/fats-and-cholesterol/types-of-fat/omega-3-fats/',
          sourceLabel: 'Harvard T.H. Chan — Omega-3 Fats',
        },
      ],
      sources: [{ title: 'WHO / IARC Q&A', url: 'https://www.who.int/news-room/questions-and-answers/item/cancer-carcinogenicity-of-the-consumption-of-red-meat-and-processed-meat' }],
    },
    {
      id: 'rm-c3-active',
      conceptId: 'ep-rm-health-evidence',
      phase: 'active',
      type: 'choice',
      hideCueOnRecall: true,
      elaborativeCue: 'Group 1 (processed meat) vs. Group 2A (unprocessed red meat)—dose and processing drive the gap.',
      title: 'Quick Recall: Reading Nutrition Risk',
      prompt: 'Which distinction is MOST essential before summarizing red-meat health research for the public?',
      options: [
        { id: 'a', label: 'Whether beef is grilled indoors or outdoors' },
        { id: 'b', label: 'Separating processed meat from occasional lean unprocessed cuts—and specifying the replacement protein' },
        { id: 'c', label: 'Treating all animal and plant proteins as nutritionally identical' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Curing agents, sodium, processing, and dose are the major variables.',
        b: 'Exact—substitution context turns noisy headlines into actionable guidance.',
        c: 'Fatty fish, legumes, and processed meats carry measurably different healthspan profiles.',
      },
    },
    {
      id: 'rm-c3-applied',
      conceptId: 'ep-rm-health-evidence',
      phase: 'applied',
      type: 'choice',
      simulationMeta: {
        role: 'Epidemiology Reviewer',
        setting: 'Commission Fact-Check Panel',
        goal: 'Translate cohort findings without exaggerating certainty',
      },
      title: 'Applied Review: Handle Healthy-User Bias',
      prompt: 'A cohort study finds low red-meat eaters live longer, but also exercise more and smoke less. What is the most defensible task-force summary?',
      options: [
        { id: 'a', label: '"Dismiss all nutrition epidemiology as worthless."' },
        { id: 'b', label: '"Flag lifestyle confounding, then triangulate with substitution models and clinical trials favouring Mediterranean-style moderation."' },
        { id: 'c', label: '"Declare red meat universally fatal at any dose."' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Confounding demands sharper analysis, not nihilism.',
        b: 'Model scientific integrity: honest about uncertainty, clear on the weight of converging evidence.',
        c: 'Alarmism erodes institutional credibility.',
      },
    },
    makePeer(
      'rm-c3-peer',
      'ep-rm-health-evidence',
      'Delegate Hearing: Should Health Drive Ethical Guidelines?',
      'Given the Mediterranean diet benchmark, should healthspan evidence lead the case for reducing red meat—or remain secondary to ecology and animal ethics?',
      [
        { id: 'health_first', label: 'Healthspan motivates broadly', keywords: ['health', 'mediterranean', 'omega', 'heart', 'longevity', 'disease'] },
        { id: 'separate', label: 'Ethics & ecology lead', keywords: ['ethics', 'ecology', 'climate', 'separate', 'choice', 'iron'] },
        { id: 'dose', label: 'Nuanced moderation', keywords: ['dose', 'processed', 'lean', 'moderate', 'bias', 'balance'] },
      ],
      [
        { id: 'p1', name: 'Priya', stance: 'Dose matters', text: 'Aiming for minimal processed meat and modest lean cuts matches the strongest clinical consensus without overclaiming.' },
        { id: 'p2', name: 'Jordan', stance: 'Keep arguments distinct', text: 'Societies accept plenty of suboptimal treats—so health alone rarely resolves an ethical dispute.' },
        { id: 'p3', name: 'Amina', stance: 'Convergent case', text: 'Healthspan, budget, and climate pointing the same direction makes voluntary shifts far easier to adopt.' },
        { id: 'p4', name: 'Gavin', stance: 'Micronutrient planning', text: 'Guidelines reducing red meat should always explain accessible sources of iron, zinc, and B12.' },
      ]
    ),

    // =========================================================================
    // DOCKET 4: ep-rm-minds-suffering (6 MMMAAP modes)
    // =========================================================================
    {
      id: 'rm-c4-meaningful',
      conceptId: 'ep-rm-minds-suffering',
      phase: 'meaningful',
      type: 'info',
      isMonologue: true,
      title: 'Neuroethology Brief: Big Brains & the Meat Paradox',
      narrationText:
        'Dr. Mei-Ling Chen lays three brain-and-behaviour dossiers on the table: pig, cow, and domestic dog. "Societies almost universally condemn lifelong barren confinement for a dog. Yet comparative cognition studies find pigs routinely match or outperform dogs on spatial memory, puzzle solving, and social perspective-taking. Cattle form stable social bonds and display physiological stress during separation and chaotic handling. When an animal remembers, bonds, and anticipates harm, industrial confinement and slaughter queues become psychological as well as physical suffering."',
      sources: [{ title: 'Marino & Colvin (2015) — Thinking Pigs: Comparative Review', url: 'https://www.wellbeingintlstudiesrepository.org/acwp_asie/11/' }],
    },
    {
      id: 'rm-c4-motivational',
      conceptId: 'ep-rm-minds-suffering',
      phase: 'motivational',
      type: 'choice',
      jitMicroIds: ['micro-animal-cognition'],
      title: 'The Moral-Circle Test',
      prompt: 'If pigs match dogs across many cognitive and social measures, what best explains why societies afford them radically different legal protections?',
      options: [
        { id: 'a', label: 'Pigs lack pain receptors and stress hormones' },
        { id: 'b', label: 'Cultural categorization ("companion" vs. "commodity") reinforced by keeping farming out of public view' },
        { id: 'c', label: 'Only companion animals possess a mammalian neocortex' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Physiology confirms pigs and cows mount robust pain, fear, and cortisol stress responses.',
        b: 'Correct—researchers describe this tension as the *meat paradox*.',
        c: 'All mammals share a neocortex supporting rich sensory, emotional, and social processing.',
      },
    },
    {
      id: 'rm-c4-multisensory',
      conceptId: 'ep-rm-minds-suffering',
      phase: 'multisensory',
      type: 'fact_legend',
      title: 'Evidence Detective: Comparative Cognition & Suffering',
      prompt: 'Sort each claim about pig, cow, and dog minds—and examine the philosophical boundary between intelligence and sentience.',
      items: [
        {
          id: 'rm-m1',
          claim: 'Peer-reviewed reviews show pigs use mirrors to locate hidden food, retain complex spatial maps, and respond to social cues.',
          status: 'confirmed',
          explanation: 'Marino & Colvin (2015) synthesized dozens of cognition experiments confirming advanced pig intelligence.',
          sourceUrl: 'https://www.wellbeingintlstudiesrepository.org/acwp_asie/11/',
          sourceLabel: 'Marino & Colvin (2015), Int. J. Comparative Psychology',
        },
        {
          id: 'rm-m2',
          claim: 'Cattle display elevated heart rates and cortisol spikes during isolation, unfamiliar restraint, or chaotic slaughterhouse environments.',
          status: 'confirmed',
          explanation: 'Welfare physiology studies consistently document measurable acute stress under separation and sensory overload.',
          sourceUrl: 'https://www.wellbeingintlstudiesrepository.org/acwp_asie/11/',
          sourceLabel: 'Animal Welfare Physiology Review',
        },
        {
          id: 'rm-m3',
          claim: 'Intelligence—rather than basic capacity to suffer—should determine which species receive moral protection.',
          status: 'disputed',
          explanation: 'A classic philosophical divide separates cognitive-complexity weighting from pure sentience ethics.',
          sourceUrl: 'https://www.wellbeingintlstudiesrepository.org/acwp_asie/11/',
          sourceLabel: 'Comparative Ethics Literature',
          reasoningTree: {
            prompt: 'Level 1 — If high IQ were the sole rule for moral protection, what consequence would follow?',
            options: [
              {
                id: 'cg1',
                label: 'It would imply less-intelligent beings—even vulnerable humans—deserve less protection against pain.',
                feedback: 'Sharp philosophical catch! That pushes ethicists toward a deeper axiom.',
                nextPrompt: 'Level 2 — So what role SHOULD intelligence play in welfare assessments?',
                nextOptions: [
                  {
                    id: 'cg1a',
                    label: 'Sentience grounds moral weight; intelligence indicates *which kinds* of psychological suffering (boredom, grief, anticipation) an animal can experience.',
                    feedback: 'Axiom reached: clean synthesis between sentience ethics and cognitive science.',
                    isAxiom: true,
                    sourceUrl: 'https://www.wellbeingintlstudiesrepository.org/acwp_asie/11/',
                    sourceLabel: 'Sentience & Cognition Ethics',
                  },
                ],
              },
              {
                id: 'cg2',
                label: 'Higher intelligence simply multiplies emotional harm, making big-brained mammals a high-priority reform target.',
                feedback: 'Axiom reached: a pragmatic triage principle that keeps basic sentience respected too.',
                isAxiom: true,
                sourceUrl: 'https://www.wellbeingintlstudiesrepository.org/acwp_asie/11/',
                sourceLabel: 'Comparative Welfare Triage',
              },
            ],
          },
        },
      ],
      sources: [{ title: 'Marino & Colvin (2015)', url: 'https://www.wellbeingintlstudiesrepository.org/acwp_asie/11/' }],
    },
    {
      id: 'rm-c4-active',
      conceptId: 'ep-rm-minds-suffering',
      phase: 'active',
      type: 'choice',
      hideCueOnRecall: true,
      elaborativeCue: 'Memory + social bonds + foresight transform barren stalls and loud slaughter queues into psychological distress.',
      title: 'Quick Recall: Cognition & Welfare Harm',
      prompt: 'How do memory, social bonding, and anticipation affect an animal’s experience inside industrial barns and slaughter plants?',
      options: [
        { id: 'a', label: 'They prevent distress because animals memorize routines calmly' },
        { id: 'b', label: 'They enable boredom, separation grief, and fearful anticipation of harm—magnifying suffering' },
        { id: 'c', label: 'They matter only for animals kept indoors as pets' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Recognizing distressing cues typically amplifies anticipatory fear rather than calming it.',
        b: 'Exact—cognitive complexity deepens psychological welfare harms.',
        c: 'Pain and fear circuits function identically regardless of cultural labels.',
      },
    },
    {
      id: 'rm-c4-applied',
      conceptId: 'ep-rm-minds-suffering',
      phase: 'applied',
      type: 'choice',
      simulationMeta: {
        role: 'Animal Welfare Standards Auditor',
        setting: 'Facility Design Review',
        goal: 'Distinguish genuine suffering-reduction from unresolved killing ethics',
      },
      title: 'Applied Evaluation: Low-Stress Slaughter Design',
      prompt: 'An upgraded facility uses curved visual barriers, calm lighting, quieter chutes, and outdoor pasture prior to dispatch. What is the fairest task-force verdict?',
      options: [
        { id: 'a', label: 'Meaningful welfare gain that cuts acute fear—while leaving open the separate ethical question of ending a healthy sentient life' },
        { id: 'b', label: 'Zero difference from extreme confinement' },
        { id: 'c', label: 'Proof that animals consent to being raised for meat' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Balanced and precise: credits real harm-reduction without pretending the deeper ethical question disappears.',
        b: 'From the animal’s moment-to-moment experience, eliminating panic and confinement matters tremendously.',
        c: 'Humane design minimizes terror; it cannot manufacture consent.',
      },
    },
    makePeer(
      'rm-c4-peer',
      'ep-rm-minds-suffering',
      'Delegate Hearing: Sentience vs. Cognitive Priority',
      'Should public policy prioritize eliminating suffering in "big-brained" mammals (pigs and cattle) first—or treat all sentient species with equal moral weight?',
      [
        { id: 'sentience', label: 'Capacity to suffer equally', keywords: ['pain', 'suffer', 'sentient', 'feel', 'equal', 'bentham'] },
        { id: 'cognition', label: 'Cognition amplifies distress', keywords: ['brain', 'pig', 'cow', 'dog', 'memory', 'anticipation'] },
        { id: 'triage', label: 'Pragmatic phased reform', keywords: ['priority', 'step', 'triage', 'first', 'practical', 'reduce'] },
      ],
      [
        { id: 'p1', name: 'Sonia', stance: 'Sentience baseline', text: 'Pain matters regardless of puzzle-solving score; sentience should set the ethical floor.' },
        { id: 'p2', name: 'Owen', stance: 'Psychological depth', text: 'Grief and anticipation compound physical pain, so mammals with complex social lives warrant urgent scrutiny.' },
        { id: 'p3', name: 'Rina', stance: 'Phased triage', text: 'Sequencing reforms starting with factory-confined pigs and cattle builds momentum toward broader compassion.' },
        { id: 'p4', name: 'Eli', stance: 'Consistency check', text: 'Comparing pigs to dogs exposes cultural blind spots—making ethics more coherent rather than sentimental.' },
      ]
    ),

    // =========================================================================
    // DOCKET 5: ep-rm-humane-arguments (6 MMMAAP modes)
    // =========================================================================
    {
      id: 'rm-c5-meaningful',
      conceptId: 'ep-rm-humane-arguments',
      phase: 'meaningful',
      type: 'info',
      isMonologue: true,
      title: 'Rural Witness Testimony: A Good Life, One Bad Second',
      narrationText:
        'Samir Patel removes his cap and addresses the task force directly. "Before you write off cattle entirely, compare real alternatives. I oppose industrial feedlots as strongly as anyone here. On my pasture, cattle graze under open sky, stay with their calves, and die instantaneously from a single bolt or rifle shot—never seeing a slaughter line. Compare that with wild nature: starvation, freezing, parasites, or predation. If the goal is reducing total suffering, isn’t a good life and one bad second more humane than dying in the wild?"',
      sources: [{ title: 'Our World in Data — Less Meat or Sustainable Meat?', url: 'https://ourworldindata.org/less-meat-or-sustainable-meat' }],
    },
    {
      id: 'rm-c5-motivational',
      conceptId: 'ep-rm-humane-arguments',
      phase: 'motivational',
      type: 'choice',
      jitMicroIds: ['micro-wild-vs-farm-death'],
      title: 'Identify the Relevant Baseline',
      prompt: 'When evaluating the "wild death is worse" testimony, which baseline distinction separates *hunting wild game* from *breeding farm cattle*?',
      options: [
        { id: 'a', label: 'Predators hunt only during winter' },
        { id: 'b', label: 'Wild deer already exist facing nature’s hazards, whereas farm cattle are intentionally bred—so the real comparison for bred livestock is raising/ending them vs. growing plant food instead' },
        { id: 'c', label: 'Wild animals never experience predation' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Seasonal patterns don’t alter the underlying creation-vs-wild counterfactual.',
        b: 'Sharp analytical catch! Wild-death mercy applies more directly to hunting overpopulated game than to breeding new livestock.',
        c: 'Wild death truly is harsh—acknowledging that honestly keeps our steelman strong.',
      },
    },
    {
      id: 'rm-c5-multisensory',
      conceptId: 'ep-rm-humane-arguments',
      phase: 'multisensory',
      type: 'fact_legend',
      title: 'Evidence Detective: Trace the Humane-Meat Axioms',
      prompt: 'Evaluate the strongest defenses of meat down to their foundational moral premises.',
      items: [
        {
          id: 'rm-a1',
          claim: 'Wild mammals frequently die from starvation, disease, parasites, or predation rather than peacefully of old age.',
          status: 'confirmed',
          explanation: 'Ecological data confirm swift, painless deaths are uncommon in the wild.',
          sourceUrl: 'https://ourworldindata.org/less-meat-or-sustainable-meat',
          sourceLabel: 'Wildlife & Food Ethics Review',
        },
        {
          id: 'rm-a2',
          claim: 'Pasture-raised, on-farm gunshot dispatch gives cattle a better life than industrial barns—yet cannot supply current global beef consumption without vast extra land.',
          status: 'confirmed',
          explanation: 'Land-use models show grass-only beef scales only if average global beef intake drops dramatically.',
          sourceUrl: 'https://ourworldindata.org/less-meat-or-sustainable-meat',
          sourceLabel: 'Our World in Data — Pasture Land Scaling',
        },
        {
          id: 'rm-a3',
          claim: '"A good life and one bad second" definitively resolves whether raising and killing cattle is ethical.',
          status: 'disputed',
          explanation: 'Two coherent moral axioms reach opposite conclusions even when both agree on the facts.',
          sourceUrl: 'https://ourworldindata.org/less-meat-or-sustainable-meat',
          sourceLabel: 'Applied Moral Philosophy',
          reasoningTree: {
            prompt: 'Level 1 — Which ethical framework supports Samir’s "good life, one bad second" defense?',
            options: [
              {
                id: 'ax1',
                label: 'Welfarism: if lived quality is high and dispatch is instantaneous, minimizing suffering justifies low-volume humane meat.',
                feedback: 'Axiom reached (Welfarist): coherent, compassionate, and still compatible with cutting industrial volume sharply.',
                isAxiom: true,
                sourceUrl: 'https://ourworldindata.org/less-meat-or-sustainable-meat',
                sourceLabel: 'Our World in Data — Sustainable Meat',
              },
              {
                id: 'ax2',
                label: 'Rights / Abolitionist ethics: if humans can thrive without meat, intentionally ending a healthy sentient life remains wrong—even gently.',
                feedback: 'Axiom reached (Rights-based): credits humane ranchers’ cruelty reduction while challenging unnecessary killing itself.',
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
      elaborativeCue: 'Opposite ethical axioms often overlap on practical reform: rejecting industrial factory confinement.',
      title: 'Quick Recall: Overlapping Consensus',
      prompt: 'Even when welfarist ranchers and plant-forward ethicists disagree at the axiom level, what MAJOR recommendation do both steelmanned sides usually share?',
      options: [
        { id: 'a', label: 'Ending extreme industrial confinement and sharply lowering high-volume feedlot red-meat demand' },
        { id: 'b', label: 'Subsidizing daily processed factory meats' },
        { id: 'c', label: 'Suppressing public debate around animal cognition' },
      ],
      correctOptionId: 'a',
      feedbackByOptionId: {
        a: 'Exact—John Rawls would call this *overlapping consensus*: real shared action despite differing first principles.',
        b: 'Neither side defends daily processed factory meats.',
        c: 'Both witnesses welcomed evidence-based scrutiny.',
      },
    },
    {
      id: 'rm-c5-applied',
      conceptId: 'ep-rm-humane-arguments',
      phase: 'applied',
      type: 'choice',
      simulationMeta: {
        role: 'Commission Rapporteur',
        setting: 'Final Hearing Synthesis',
        goal: 'Steelman opposing testimony before drafting the commission verdict',
      },
      title: 'Applied Capstone: Steelman the Strongest Defense',
      prompt: 'Which closing sentence best models intellectual honesty toward Samir Patel’s pasture-raised testimony?',
      options: [
        { id: 'a', label: '"Small pasture farms are morally indistinguishable from industrial feedlots."' },
        { id: 'b', label: '"Pasture-raised, instant-dispatch ranching represents a genuine welfare advance over industrial barns—yet planetary scaling limits and rights-based ethics still justify shifting society toward far lower red-meat consumption."' },
        { id: 'c', label: '"Exclude rural witness testimony from the final record."' },
      ],
      correctOptionId: 'b',
      feedbackByOptionId: {
        a: 'Flattening huge welfare differences weakens analytical credibility.',
        b: 'Model rapporteur prose: steelmans the witness, states the constraint, and lands a clear, reasoned conclusion.',
        c: 'Excluding strong counter-testimony guarantees public distrust.',
      },
    },
    makePeer(
      'rm-c5-peer',
      'ep-rm-humane-arguments',
      'Closing Delegate Memo: Your Commission Recommendation',
      'After reviewing all five dockets—sustainability math, cultural resistance, healthspan, animal minds, and humane-meat counterarguments—draft your concise policy recommendation and name one point from the opposing view you genuinely respect.',
      [
        { id: 'reduce', label: 'Meat minimalism / less volume', keywords: ['reduce', 'minimalist', 'lower', 'volume', 'default', 'shift'] },
        { id: 'pasture', label: 'Less, better pasture meat', keywords: ['pasture', 'grass', 'humane', 'welfare', 'samir', 'local'] },
        { id: 'plant', label: 'Plant-forward / rights', keywords: ['plant', 'vegan', 'sentient', 'life', 'rights', 'end'] },
        { id: 'empathy', label: 'Cultural respect & dialogue', keywords: ['respect', 'culture', 'tradition', 'empathy', 'dialogue', 'trust'] },
      ],
      [
        { id: 'p1', name: 'Elena', stance: 'Balanced reduction', text: 'Target dramatic cuts in industrial feedlot beef, invest in Mediterranean-style defaults, and keep low-volume pasture sourcing transparently labeled.' },
        { id: 'p2', name: 'David', stance: 'Anti-backlash design', text: 'Lead with curiosity, data, and zero shaming—because perceived moral superiority sinks good policy faster than bad math.' },
        { id: 'p3', name: 'Samir', stance: 'Less & better', text: 'Reward ranchers who eliminate confinement and shorten dispatch—and accept that high-welfare beef will naturally be an occasional food.' },
        { id: 'p4', name: 'Mei-Ling', stance: 'Sentience priority', text: 'Even as welfare improves, phasing out unnecessary harm to intelligent social mammals remains the clearest moral north star.' },
      ]
    ),
  ],
};
