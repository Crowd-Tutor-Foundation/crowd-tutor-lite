import { GUELPH_FRANCHISE_DEMO } from './guelphFranchiseSample.js';
import { DBT_SKILLS_DEMO } from './dbtSkillsSample.js';
import { ROCKETS_GRADE4_DEMO } from './rocketsSample.js';
import { MOON_LANDING_DEMO } from './moonLandingSample.js';
import { MCDONALDS_ONBOARDING_DEMO } from './mcdonaldsSample.js';
import { RED_MEAT_ETHICS_DEMO } from './redMeatSample.js';
import { RUBIKS_CUBE_DEMO } from './rubiksSample.js';

export const DEMO_REGISTRY = {
  wyndham: {
    slug: 'wyndham',
    badge: 'Featured Documentary Demo · en-CA',
    description:
      "Walk John Galt's 1827 radial fan through power struggles, disputed founding myths, and downtown's underground tunnel rumours—backed by verified sources and zero-hint recursive scaffolding.",
    ctaLabel: 'Play Downtown Guelph Demo',
    pkg: GUELPH_FRANCHISE_DEMO,
  },
  dbt: {
    slug: 'dbt',
    badge: 'Skills Practice Demo · Zero-Login & Private',
    description:
      'Practice Wise Mind, STOP, TIPP, Check the Facts, and DEAR MAN in everyday high-stress moments—with audio read-aloud, zero judgment, and gentle step-down support.',
    ctaLabel: 'Play DBT Skills Demo',
    pkg: DBT_SKILLS_DEMO,
  },
  rockets: {
    slug: 'rockets',
    badge: 'Grade 4 Space Science · Interactive Imagineer Demo',
    description:
      'Discover what rockets are, label all 5 main parts on a cutaway diagram, watch verified science clips, and launch your own satellite to space in the Thrust Simulator!',
    ctaLabel: 'Play Rockets Demo (Grade 4)',
    pkg: ROCKETS_GRADE4_DEMO,
  },
  'moon-landing': {
    slug: 'moon-landing',
    badge: 'Cold War Thriller · Media Literacy & Forensics',
    description:
      'Step into the Archive Desk to investigate the Space Race, 1960s engineering limits, the 1976 hoax spark, viral photo claims, and why smart people still doubt official stories.',
    ctaLabel: 'Play Moon Landing Investigation',
    pkg: MOON_LANDING_DEMO,
  },
  mcdonalds: {
    slug: 'mcdonalds',
    badge: 'New-Hire Onboarding · First Friday Rush',
    description:
      'Step into your first Friday shift: lock down food safety & allergen protocols, master burger assembly & drive-thru rhythm, beat the Lunch Rush Simulator, and practice calm guest recovery.',
    ctaLabel: 'Play First Friday Rush (Crew Training)',
    pkg: MCDONALDS_ONBOARDING_DEMO,
  },
  'red-meat': {
    slug: 'red-meat',
    badge: 'International Task Force · Sustainability, Health & Ethics',
    description:
      'Serve on a global commission hearing five contested dockets: land/water math, cultural backlash, the Mediterranean diet, pig & cow cognition, and pasture-raised counterarguments.',
    ctaLabel: 'Play Commission on the Future Plate',
    pkg: RED_MEAT_ETHICS_DEMO,
  },
  rubiks: {
    slug: 'rubiks',
    badge: '3D Play & Pedagogy · Teach a 3-Year-Old',
    description:
      'Learn the Rubik’s Cube inside an interactive 3D engine with 3 switchable stories (Garden & Elevator, Animal Hide & Seek, Rhythm & Arrows), custom storybook art, and "Under the Fence → Through → Up!".',
    ctaLabel: 'Play Little Hands, Big Cube',
    pkg: RUBIKS_CUBE_DEMO,
  },
};

/**
 * Resolve an optional hidden/targeted demo slug from `?demo=<slug>` or `#/demo/<slug>`.
 * Defaults to the primary `wyndham` demo when no matching slug is present.
 */
export function resolveFeaturedDemo(search = '', hash = '', pathname = '') {
  try {
    const params = new URLSearchParams(search || '');
    const querySlug = (params.get('demo') || '').trim().toLowerCase();
    if (querySlug && DEMO_REGISTRY[querySlug]) {
      return DEMO_REGISTRY[querySlug];
    }
    const hashMatch = String(hash || '').match(/^#\/demo\/([a-z0-9_-]+)/i);
    const hashSlug = hashMatch ? hashMatch[1].toLowerCase() : '';
    if (hashSlug && DEMO_REGISTRY[hashSlug]) {
      return DEMO_REGISTRY[hashSlug];
    }
    const pathSlug = String(pathname || '')
      .replace(/^\/+|\/+$/g, '')
      .split('/')[0]
      .toLowerCase();
    if (pathSlug && DEMO_REGISTRY[pathSlug]) {
      return DEMO_REGISTRY[pathSlug];
    }
  } catch {
    // Fall back to default featured demo
  }
  return DEMO_REGISTRY.wyndham;
}
