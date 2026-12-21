import React, { useState, useMemo } from 'react';
import {
  Search,
  BookOpen,
  Flame,
  Shield,
  Skull,
  Tag,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  ExternalLink,
  Sparkles,
  AlertTriangle,
  Eye,
  EyeOff,
  Home,
} from 'lucide-react';
import {
  SYNC_META,
  CORE_RULES,
  MASTERIES,
  BLEND_MATRIX,
  COMBOS,
  RITE_WEAVING,
  EQUIPMENT,
  SETTLEMENTS,
  MONSTERS,
  TRAITS,
} from './data/hearthV4.js';

// ==========================================
// DATA NORMALIZATION (v4.0 MODULE -> UI)
// ==========================================
const TRAIT_META = {
  COMBAT: { category: 'Combat', definition: 'Applies to direct engagement and tempo exchanges.' },
  COMBO: { category: 'Combat', definition: 'Part of a combo window; max 1 combo per exchange and no free extra attacks.' },
  STEALTH: { category: 'Exploration', definition: 'Covers silent movement, concealment, and bypassing observation.' },
  UTILITY: { category: 'Exploration', definition: 'Non-combat tool or field interaction.' },
  CHASSIS: { category: 'Progression', definition: 'Subject to the 1 Chassis + 1 Gear/Charter/Ward stacking cap.' },
  SOCIAL: { category: 'Civic', definition: 'Parley, leverage, and faction mediation.' },
  CIVIC: { category: 'Civic', definition: 'Tied to settlements, charters, or public standing.' },
  EXPLORATION: { category: 'Exploration', definition: 'Scouting, travel, and site inspection.' },
  KNOWLEDGE: { category: 'Exploration', definition: 'Lore, taxonomy, and hazard identification.' },
  WEAPON: { category: 'Gear', definition: 'Defines Swing-Path geometry, Durability boxes, and modifier slots.' },
  SHIELD: { category: 'Gear', definition: 'Provides facing mitigation and can absorb remaining Telegraph/Thrash blows at 0 Durability.' },
  FOCUS: { category: 'Occult', definition: 'Channels Cinder/Gloom/Bind Roots without consuming the default 1-Modifier slot.' },
  TRAP: { category: 'Hazards', definition: 'Deployable or environmental mechanism with explicit trigger and clear costs.' },
  RIG: { category: 'Hazards', definition: 'Field-rigged anchor, line, or timber setup.' },
  COATING: { category: 'Gear', definition: 'Temporary oil or resin applied to steel or ammo.' },
  REMEDY: { category: 'Recovery', definition: 'Field poultice or hearth broth used to stabilize or clear attrition.' },
  DREG: { category: 'Salvage', definition: 'No-Blank salvage usable for Prep Fuel, Mark/Synthesis/Modifier sockets, or Leverage.' },
  'RITE-WEAVING': { category: 'Occult', definition: 'Low-fantasy Root + Modifier casting priced in Risk and Fire Radius backlash.' },
  BLEND: { category: 'Progression', definition: 'Cross-track synthesis combining prerequisites across two mastery tracks.' },
  TREMORSENSE: { category: 'Sensors', definition: 'Detects vibration through ground/crust rather than direct sight.' },
  FOULED: { category: 'State', definition: 'Suppresses slick/rain edges and impedes movement until cleared.' },
  HOBBLED: { category: 'State', definition: 'Halves movement speed (min 1) and blocks Sprint/Takeoff/Charge.' },
  'OFF-BALANCE': { category: 'State', definition: 'Lowers Defense TN and opens flanking or combo riders.' },
  DURABILITY: { category: 'Gear', definition: 'Wear track (2–4 boxes); reaching 0 triggers Notched, Snapped, or Fractured states.' },
};

const NORMALIZED_TRAITS = (TRAITS ?? []).map((t) =>
  typeof t === 'string'
    ? {
        id: t.toUpperCase(),
        label: t.toUpperCase(),
        category: TRAIT_META[t.toUpperCase()]?.category ?? 'Trait',
        definition: TRAIT_META[t.toUpperCase()]?.definition ?? 'Core v4.0 trait.',
      }
    : t
);

const NORMALIZED_CORE = Array.isArray(CORE_RULES)
  ? CORE_RULES
  : [
      {
        id: 'resolution-effort',
        title: 'Resolution & 2-Effort Economy',
        summary: CORE_RULES?.resolution ?? '',
        traits: ['COMBAT', 'UTILITY'],
        content: [
          {
            heading: 'Effort Budget',
            bullets: Object.entries(CORE_RULES?.effortBudget ?? {}).map(([k, v]) => `${k}: ${v}`),
          },
          {
            heading: 'Exploration Verbs',
            bullets: (CORE_RULES?.explorationVerbs ?? []).map(
              (v) => `${v.verb} (${v.attr}) — ${v.role}`
            ),
          },
          {
            heading: 'TN Ladder',
            table: {
              headers: ['Band', 'TN'],
              rows: (CORE_RULES?.tnLadder ?? []).map((row) => [row.label, String(row.tn)]),
            },
          },
        ],
      },
      {
        id: 'attrition-rests',
        title: 'Strain, Durability & Hearth Rests',
        summary: `Strain ${CORE_RULES?.attrition?.strainRange ?? '0-7'} · Durability ${
          CORE_RULES?.attrition?.durabilityBoxes ?? '2-4'
        }`,
        traits: ['CHASSIS', 'DURABILITY'],
        content: [
          {
            heading: 'Zero-Durability States',
            bullets: Object.entries(CORE_RULES?.attrition?.zeroStates ?? {}).map(
              ([state, effect]) => `${state}: ${effect}`
            ),
          },
          {
            heading: 'Rests & Retreats',
            bullets: Object.entries(CORE_RULES?.rests ?? {}).map(([k, v]) => `${k}: ${v}`),
          },
        ],
      },
    ];

const NORMALIZED_TRACKS = (MASTERIES ?? []).map((track, idx) => ({
  ...track,
  number: track.number ?? `Track ${idx + 1}`,
  subtitle: track.subtitle ?? track.family ?? '',
  traits: track.traits ?? [],
  sparkTrigger: track.sparkTrigger ?? 'Roll 6 on a Heart Die with matching tool/verb.',
  nodes:
    track.nodes ??
    Object.entries(track.ranks ?? {}).map(([tier, desc]) => ({
      tier: `R${tier}`,
      name: `Rank ${tier}`,
      cost: `${tier} Spark`,
      req: tier === '1' ? 'Starting / Core' : `Rank ${Number(tier) - 1}`,
      desc,
      isBlend: String(desc).includes('Blends:'),
    })),
}));

const NORMALIZED_PACKAGES = (EQUIPMENT?.startingPackages ?? []).map((pkg) =>
  typeof pkg === 'string'
    ? {
        name: pkg,
        weapon: 'See Starting Gear',
        kit: 'v4.0 Package',
        modifier: '1-Modifier default',
      }
    : pkg
);

const NORMALIZED_TRAPS = (EQUIPMENT?.traps ?? []).map((trap) =>
  typeof trap === 'string'
    ? {
        name: trap,
        trigger: 'Field / Prep Rig',
        effect: 'See Traps & Hazards',
        clear: 'Standard check / Effort',
      }
    : trap
);

const NORMALIZED_FIRE_RADIUS = (SETTLEMENTS?.fireRadius ?? []).map((fr) => ({
  level: fr.level ?? fr.radius ?? 0,
  state: fr.state ?? fr.name ?? 'Unknown',
  effect: fr.effect ?? fr.note ?? '',
}));

const BUILDING_DECK = [
  {
    name: 'The Smithy',
    focus: 'Steel & Frame',
    s1: 'Restore 1 Durability on a Watch rest.',
    s2: 'Raise a weapon/shield Durability cap (+1 box) or swap 1 Modifier.',
    s3: 'Forge a Signature Mark or unlock a 2nd Modifier slot on one item.',
  },
  {
    name: 'The Apothecary / Still',
    focus: 'Brews & Oils',
    s1: 'Craft 1× Field Poultice or basic oil per Watch.',
    s2: 'Turn Usable Dregs into targeted Coatings.',
    s3: 'Brew Distilled concoctions with no Strain penalty on first use.',
  },
  {
    name: 'The Chapel / Ward-Shed',
    focus: 'Thresholds & Rites',
    s1: 'Buy chalk/salt; standard Lie Low safety.',
    s2: 'Attune a Rite-Weaving focus to lower Backlash risk once per hunt.',
    s3: 'Start hunts with 1 warded departure (ignores first Cycle tick).',
  },
  {
    name: 'The Rigging Loft',
    focus: 'Traps & Gear',
    s1: 'Restock standard cord, stakes, and arrows.',
    s2: 'Pre-rig 1 armed Trap into your departure kit.',
    s3: 'Departure traps start chained or cost -1 Effort to arm on the grid.',
  },
];

const NORMALIZED_MONSTERS = (MONSTERS ?? []).map((m) => ({
  ...m,
  tag: m.tag ?? 'Dossier',
  mtr: m.mtr ?? 'v4.0',
  traits: m.traits ?? ['TREMORSENSE'],
  partA: {
    title: m.partA?.title ?? 'Part A — Hunt & Lair',
    hook: m.partA?.hook ?? m.partA?.footprint ?? '',
    clues: m.partA?.clues ?? (m.partA?.sensors ? [m.partA.sensors] : []),
    prepPrompts: m.partA?.prepPrompts ?? (m.partA?.pits ? [m.partA.pits] : []),
  },
  partB: {
    title: m.partB?.title ?? 'Part B — Combat Card',
    defenseTN: m.partB?.defenseTN ?? 'TN 14',
    footprint: m.partB?.footprint ?? m.partA?.footprint ?? '2×2',
    sensors: m.partB?.sensors ?? m.partA?.sensors ?? '',
    tactics: m.partB?.tactics ?? m.partB?.note ?? '',
  },
}));

// ==========================================
// COMPONENT: TRAIT CHIP
// ==========================================
function TraitChip({ label, onClick }) {
  const key = String(label).toUpperCase();
  const styles = {
    'RITE-WEAVING': 'bg-amber-950/80 text-amber-300 border-amber-700/70 hover:bg-amber-900',
    BLEND: 'bg-orange-950/80 text-orange-300 border-orange-700/70 hover:bg-orange-900',
    'SPIRIT-TOUCHED': 'bg-purple-950/70 text-purple-300 border-purple-700/60 hover:bg-purple-900',