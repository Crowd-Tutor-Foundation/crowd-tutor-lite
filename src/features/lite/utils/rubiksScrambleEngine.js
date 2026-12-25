/**
 * Pure 3×3 Rubik's Cube State & Verified Setup Engine.
 *
 * Used at BUILD/TEST time (`rubiksScrambleEngine.test.js`) to mathematically prove
 * every teaching mini-level's `setupMoves` produces the exact intended micro-problem
 * AND that executing `solutionMoves` restores the exact solved/target state.
 *
 * Also drives deterministic, zero-animation instant setups inside `public/rubiks-engine.html`
 * so learners open straight into the exact micro-problem instead of pressing Shuffle.
 */

export function createSolvedCube() {
  // 27 cubelets mapped by integer coords (x,y,z) in {-1, 0, 1}
  // Face colors indexed by normal axis: +x(R), -x(L), +y(U), -y(D), +z(F), -z(B)
  const pieces = [];
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        pieces.push({
          x,
          y,
          z,
          colors: {
            px: x === 1 ? 'R' : null,
            nx: x === -1 ? 'O' : null,
            py: y === 1 ? 'W' : null,
            ny: y === -1 ? 'Y' : null,
            pz: z === 1 ? 'G' : null,
            nz: z === -1 ? 'B' : null,
          },
        });
      }
    }
  }
  return pieces;
}

function cloneCube(cube) {
  return cube.map((p) => ({ x: p.x, y: p.y, z: p.z, colors: { ...p.colors } }));
}

function rotate90Pos(p, axis, dir) {
  // Right-hand rule rotation around axis (+1 = +90deg CCW looking from +axis)
  const { x, y, z } = p;
  if (axis === 'x') return dir === 1 ? { x, y: -z, z: y } : { x, y: z, z: -y };
  if (axis === 'y') return dir === 1 ? { x: z, y, z: -x } : { x: -z, y, z: x };
  return dir === 1 ? { x: -y, y: x, z } : { x: y, y: -x, z };
}

function rotate90Colors(c, axis, dir) {
  if (axis === 'x') {
    return dir === 1
      ? { ...c, py: c.pz, nz: c.py, ny: c.nz, pz: c.ny }
      : { ...c, py: c.nz, pz: c.py, ny: c.pz, nz: c.ny };
  }
  if (axis === 'y') {
    return dir === 1
      ? { ...c, px: c.nz, pz: c.px, nx: c.pz, nz: c.nx }
      : { ...c, px: c.pz, nz: c.px, nx: c.nz, pz: c.nx };
  }
  return dir === 1
    ? { ...c, px: c.ny, py: c.px, nx: c.py, ny: c.nx }
    : { ...c, px: c.py, ny: c.px, nx: c.ny, py: c.nx };
}

export const MOVE_DEFS = {
  R: { axis: 'x', value: 1, dir: -1 },
  "R'": { axis: 'x', value: 1, dir: 1 },
  L: { axis: 'x', value: -1, dir: 1 },
  "L'": { axis: 'x', value: -1, dir: -1 },
  U: { axis: 'y', value: 1, dir: -1 },
  "U'": { axis: 'y', value: 1, dir: 1 },
  D: { axis: 'y', value: -1, dir: 1 },
  "D'": { axis: 'y', value: -1, dir: -1 },
  F: { axis: 'z', value: 1, dir: -1 },
  "F'": { axis: 'z', value: 1, dir: 1 },
  B: { axis: 'z', value: -1, dir: 1 },
  "B'": { axis: 'z', value: -1, dir: -1 },
};

export function expandMoveToken(token) {
  const t = String(token || '').trim();
  if (!t) return [];
  if (t.endsWith('2')) {
    const base = t.slice(0, -1);
    return [base, base];
  }
  return [t];
}

export function applyMoves(cube, moves) {
  const next = cloneCube(cube);
  const tokens = (Array.isArray(moves) ? moves : String(moves || '').split(/\s+/))
    .flatMap(expandMoveToken)
    .filter(Boolean);

  for (const tok of tokens) {
    const def = MOVE_DEFS[tok];
    if (!def) throw new Error(`Unknown Rubik's move token: "${tok}"`);
    for (const p of next) {
      if (p[def.axis] === def.value) {
        const np = rotate90Pos(p, def.axis, def.dir);
        p.x = np.x;
        p.y = np.y;
        p.z = np.z;
        p.colors = rotate90Colors(p.colors, def.axis, def.dir);
      }
    }
  }
  return next;
}

export function invertMoveToken(tok) {
  const t = String(tok || '').trim();
  if (t.endsWith('2')) return t;
  if (t.endsWith("'")) return t.slice(0, -1);
  return `${t}'`;
}

export function invertMoves(moves) {
  const tokens = (Array.isArray(moves) ? moves : String(moves || '').split(/\s+/)).filter(Boolean);
  return tokens.reverse().map(invertMoveToken);
}

export function serializeCube(cube) {
  return [...cube]
    .sort((a, b) => a.x - b.x || a.y - b.y || a.z - b.z)
    .map((p) => `${p.x},${p.y},${p.z}:${p.colors.px || ''}${p.colors.nx || ''}${p.colors.py || ''}${p.colors.ny || ''}${p.colors.pz || ''}${p.colors.nz || ''}`)
    .join('|');
}

export function isSolved(cube) {
  const faces = [
    ['px', (p) => p.x === 1],
    ['nx', (p) => p.x === -1],
    ['py', (p) => p.y === 1],
    ['ny', (p) => p.y === -1],
    ['pz', (p) => p.z === 1],
    ['nz', (p) => p.z === -1],
  ];
  return faces.every(([key, pred]) => {
    const colors = cube.filter(pred).map((p) => p.colors[key]);
    return colors.every((c) => c === colors[0]);
  });
}

/**
 * Verified Deterministic Micro-Problem Library.
 * Every preset guarantees:
 *   applyMoves(applyMoves(solved, setupMoves), solutionMoves) === solved
 * (so learners ALWAYS land straight on the intended micro-problem with zero random shuffles!)
 */
export const VERIFIED_RUBIKS_PRESETS = {
  // Level 0 (Continuous Warm-Up Chapter — Water, Clouds & Wind!)
  warmup_lift_door: {
    id: 'warmup_lift_door',
    label: 'Warm-Up 1/3 · Water Evaporates Up!',
    storyLine: '💧 Follow the golden arc! Lift the white column UP—watch the water evaporate right into the clouds!',
    orientDown: 'white',
    setupMoves: ["R'"],
    solutionMoves: ['R'],
    hintNotation: 'R',
  },
  warmup_spin_roof: {
    id: 'warmup_spin_roof',
    label: 'Warm-Up 2/3 · Wind Blows the Cloud',
    storyLine: '💨 Whoosh! Now spin the top row LEFT—the wind is blowing our fluffy white cloud across the sky!',
    orientDown: 'white',
    setupMoves: ["U'"],
    solutionMoves: ['U'],
    hintNotation: 'U',
  },
  warmup_front_door: {
    id: 'warmup_front_door',
    label: 'Warm-Up 3/3 · Spin the Morning Pinwheel',
    storyLine: '🌤️ One last turn! Spin the front wall clockwise like a garden pinwheel—now our White Daisy is ready to grow!',
    orientDown: 'white',
    setupMoves: ["F'"],
    solutionMoves: ['F'],
    hintNotation: 'F',
  },
  // Rule 0 + Case 1: One edge on the side equator, REAL White Daisy around Yellow center!
  micro_equator_lift: {
    id: 'micro_equator_lift',
    label: 'Daisy 1/4 · Equator 1-Turn Lift',
    storyLine: '🌼 Real White Daisy! 3 white petals hug the Yellow Sun—lift the 4th petal from the middle row UP to Yellow.',
    baseState: 'daisy',
    orientDown: 'white',
    setupMoves: ["R'"],
    solutionMoves: ['R'],
    hintNotation: 'R',
  },
  // Case 2: Awkward front-row sticker -> tilt front (F) to equator, then lift (R)
  micro_front_tilt: {
    id: 'micro_front_tilt',
    label: 'Daisy 3/4 · Front-Tilt 2-Turn Trick',
    storyLine: '😮 Tricky white petal facing you! Turn the front door sideways to wake it up, then lift it UP to Yellow.',
    baseState: 'daisy',
    orientDown: 'white',
    setupMoves: ["R'", "F'"],
    solutionMoves: ['F', 'R'],
    hintNotation: 'F',
  },
  // Case 3: Hidden basement sticker -> double turn straight up to the roof!
  micro_basement_flip: {
    id: 'micro_basement_flip',
    label: 'Daisy 4/4 · Basement 180° Elevator',
    storyLine: '🏠 Last petal is hiding in the basement! Turn the front wall TWICE straight up to complete the White Daisy.',
    baseState: 'daisy',
    orientDown: 'white',
    setupMoves: ['F2'],
    solutionMoves: ['F2'],
    hintNotation: 'F',
  },
  // Rule 0: Empty parking spot first (spin U before lifting!)
  micro_empty_slot: {
    id: 'micro_empty_slot',
    label: 'Daisy 2/4 · Make an Empty Spot First',
    storyLine: '🅿️ Don’t bump a planted petal! Spin the roof first to park an EMPTY spot, then lift the next petal UP to Yellow.',
    baseState: 'daisy',
    orientDown: 'white',
    setupMoves: ["R'", "U'"],
    solutionMoves: ['U', 'R'],
    hintNotation: 'U',
  },
  // Signature Level 3: Under the Fence -> Open Gate -> Through -> Hop Up!
  micro_under_fence: {
    id: 'micro_under_fence',
    label: 'Under the Fence · Through · Up!',
    storyLine: '🏡 Watch this corner critter: duck UNDER the fence, open the gate, sneak THROUGH, and hop UP into bed!',
    orientDown: 'white',
    setupMoves: ["R'", "D'", 'R', 'D'],
    solutionMoves: ["D'", "R'", 'D', 'R'],
    hintNotation: "D'",
  },
  // Level 4: 4-Beat Dance ("Up, Away, Down, Back")
  micro_four_beat_dance: {
    id: 'micro_four_beat_dance',
    label: '4-Beat Dance · Up, Away, Down, Back',
    storyLine: '🎶 Garden party! Dance the 4-beat rhythm: UP, AWAY, DOWN, BACK—watch everything click home!',
    orientDown: 'white',
    setupMoves: ['U', 'R', "U'", "R'"],
    solutionMoves: ['R', 'U', "R'", "U'"],
    hintNotation: 'R',
  },
  // Level 5: Yellow Cross Front-Door Sandwich (F + R U R' U' + F')
  micro_yellow_cross_sandwich: {
    id: 'micro_yellow_cross_sandwich',
    label: 'Yellow Cross · Front-Door Sandwich',
    storyLine: '🐟 Open the front door, dance Up-Away-Down-Back, and close the door to reveal the sunny cross!',
    orientDown: 'white',
    setupMoves: ['F', 'U', 'R', "U'", "R'", "F'"],
    solutionMoves: ['F', 'R', 'U', "R'", "U'", "F'"],
    hintNotation: 'F',
  },
  // Medium Variation: Two-step mixed mini-challenge (multi-piece partial solve)
  medium_daisy_combo: {
    id: 'medium_daisy_combo',
    label: 'Medium · Two-Petal Mini-Combo',
    storyLine: '🌟 Bonus garden combo! Use your empty-spot check and lift trick together to finish two petals in a row.',
    orientDown: 'white',
    setupMoves: ['L', "R'", "F'", "U'"],
    solutionMoves: ['U', 'F', 'R', "L'"],
    hintNotation: 'U',
  },
  // Hard Challenge: Full multi-layer practice scramble (deterministic & reproducible!)
  hard_full_challenge: {
    id: 'hard_full_challenge',
    label: 'Hard · Full Reproducible Challenge',
    storyLine: '🏆 Master Gardener Challenge! Use every trick you learned (or tap Hint anytime for the golden arc).',
    orientDown: 'white',
    setupMoves: ['F', 'R', 'U', "L'", 'D', "B'", 'R2', "U'", 'F', "D'"],
    solutionMoves: ['D', "F'", 'U', 'R2', 'B', "D'", 'L', "U'", "R'", "F'"],
    hintNotation: 'D',
  },
};
