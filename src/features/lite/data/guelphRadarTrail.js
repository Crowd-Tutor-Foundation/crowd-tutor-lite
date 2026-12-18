/**
 * Downtown Guelph Virtual Exploration Radar Trail.
 * Separates immediate eyes-up in-person field encounters (TTS + deterministic branching
 * role-play + peer prompt) from deep at-home/classroom MMMAAP concept modules.
 */

export const GUELPH_RADAR_TRAIL = {
  trailId: 'guelph-1827-radar',
  title: 'Guelph 1827: Fog-of-War Exploration Radar',
  center: { lat: 43.5446, lng: -80.2484 },
  stops: [
    {
      id: 'stop-speed-river',
      title: 'Speed River & Priory Bend',
      subtitle: 'Stop 1 · April 23, 1827 Dawn',
      lat: 43.5427,
      lng: -80.2452,
      radiusMeters: 140,
      conceptId: 'ent-speed-river-guelph',
      packageId: 'guelph-radial-gamble-demo',
      fieldEncounter: {
        eyesUpPrompt:
          'Look up from your screen toward the Speed River bend and the rail bridge. Imagine dense hardwood forest and spring mud here on April 23, 1827. Why did surveyors pick this exact river bend to swing their axes first?',
        roleplayPrompt: 'You are standing beside the surveyor in the rain. What do you argue?',
        branches: [
          {
            id: 'mill-power',
            label: 'Waterpower for a gristmill and sawmill comes first.',
            response:
              'Smart instinct. Before streets or shops could survive a winter, the Speed River bend offered reliable current for sawmills and gristmills.',
          },
          {
            id: 'flat-prairie',
            label: 'Ignore the river and build on the highest dry hill only.',
            response:
              'Building only on the ridge leaves settlers hauling timber and grain uphill with no waterpower. The river bend anchors the town’s survival.',
          },
        ],
      },
      inPersonPeer:
        'With a partner here: point to where you think the first clearing faced, and agree on one reason London financiers worried this bend would slow down lot sales.',
      classroomBridge:
        'Unlocked for Home/Class: "Speed River Bend" vignette + Wyndham Street Episode 1.',
    },
    {
      id: 'stop-market-square',
      title: 'Market Square Crescent',
      subtitle: 'Stop 2 · The Unauthorized Plan',
      lat: 43.5443,
      lng: -80.2483,
      radiusMeters: 130,
      conceptId: 'ent-john-galt',
      packageId: 'guelph-radial-gamble-demo',
      fieldEncounter: {
        eyesUpPrompt:
          'Look at the open civic plaza in front of City Hall. In 1827, this crescent was staked out as a European-style market heart—without waiting for London’s permission.',
        roleplayPrompt: 'As an uneasy Canada Company clerk, how do you react to the crescent?',
        branches: [
          {
            id: 'slow-sales',
            label: 'Warn that curved lots take longer to survey and sell.',
            response:
              'Exactly what London argued! Curved crescents and radial streets slowed down quick square-lot sales, putting the planner’s job on the line.',
          },
          {
            id: 'civic-pride',
            label: 'Bet that a bold civic square will attract skilled tradespeople.',
            response:
              'That was the gamble—creating a memorable town centre that felt like a future capital rather than a temporary lumber camp.',
          },
        ],
      },
      inPersonPeer:
        'With a partner here: trace the curve of the plaza with your hand and spot how streets angle outward instead of forming a plain checkerboard.',
      classroomBridge:
        'Unlocked for Home/Class: Delayed-reveal "Novelist Planner" vignette & London ledger debate.',
    },
    {
      id: 'stop-st-georges',
      title: "St. George's Square Fan Hub",
      subtitle: 'Stop 3 · Five Streets Fan Out',
      lat: 43.5453,
      lng: -80.2491,
      radiusMeters: 130,
      conceptId: 'ent-radial-fan-plan',
      packageId: 'guelph-radial-gamble-demo',
      fieldEncounter: {
        eyesUpPrompt:
          "Stand near St. George's Square and count the streets radiating out from this hub. Notice how Wyndham Street aims straight toward the hilltop.",
        roleplayPrompt: 'A visitor asks why the streets fan out like spokes. What is your answer?',
        branches: [
          {
            id: 'buffalo-europe',
            label: 'It adapts European plazas and Buffalo’s 1825 radial layout.',
            response:
              'Spot on. Urban historian Gilbert Stelter traces this deliberate fan to European civic centres and Joseph Ellicott’s radial plan for Buffalo.',
          },
          {
            id: 'maple-stump',
            label: 'Someone literally pressed their hand onto a maple stump.',
            response:
              'That is the famous local legend—fun to tell, but surveyors used iron chains and European/Buffalo blueprints, not a handprint.',
          },
        ],
      },
      inPersonPeer:
        'With a partner here: each pick one street radiating from the square and predict where it leads before checking the map.',
      classroomBridge:
        'Unlocked for Home/Class: "The Radial Fan" + Fact vs. Legend classification.',
    },
    {
      id: 'stop-basilica-vista',
      title: 'Basilica Hilltop Sightline',
      subtitle: 'Stop 4 · Elevated Civic Vista',
      lat: 43.5468,
      lng: -80.2512,
      radiusMeters: 140,
      conceptId: 'wyndham-radial-plan',
      packageId: 'guelph-radial-gamble-demo',
      fieldEncounter: {
        eyesUpPrompt:
          'Look up toward the hilltop Basilica towering over the end of the street. This elevated sightline was reserved from day one so the town’s main axis would end in a dramatic vista.',
        roleplayPrompt: 'Why reserve prime hilltop land for a vista instead of quick commercial lots?',
        branches: [
          {
            id: 'anchor-axis',
            label: 'To anchor the main street with a permanent visual landmark.',
            response:
              'Right. In European town planning, closing a grand avenue with a hilltop landmark turns everyday walking into a civic experience.',
          },
          {
            id: 'accidental-hill',
            label: 'Surveyors simply ran out of flat land and stopped.',
            response:
              'Not an accident—the hilltop lot was deliberately set aside in the 1827 survey to crown the northeast axis.',
          },
        ],
      },
      inPersonPeer:
        'With a partner here: take a mental snapshot (or photo) looking back down Wyndham Street toward the river and bring one question back to class.',
      classroomBridge:
        'Unlocked for Home/Class: Full Wyndham Street Episode 1 (GeoMap, Video Concept Mapper & Peer Commons).',
    },
  ],
};
