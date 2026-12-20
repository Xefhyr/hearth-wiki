import React, { useState, useMemo } from 'react';
import {
  Search,
  BookOpen,
  Flame,
  Shield,
  Sword,
  Compass,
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
  CheckCircle2,
  Layers,
  Home,
  Wrench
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
} from "./data/hearthV4.js";

// ==========================================
// DATA: CORE RULES
// ==========================================
const CORE_RULES = [
  {
    id: 'resolution',
    title: 'Resolution & Degrees of Success',
    summary: '2d10 + Attribute + Skill Rank against calibrated TNs.',
    traits: ['NO-BLANK'],
    content: [
      {
        heading: 'Core Dice Formula',
        body: 'Roll 2d10 + Attribute (Might, Reflex, Wits, Spirit) + Skill Rank against a calibrated Target Number (TN).'
      },
      {
        heading: 'Calibrated TN Ladder',
        table: {
          headers: ['Difficulty', 'TN', 'Example Use'],
          rows: [
            ['Easy', '9', 'Clear tracks in soft mud, calm camp prep'],
            ['Standard', '12', 'Default Rig check, basic Rite-Weaving utility'],
            ['Challenging', '14', 'Volatile organ extraction, harried climb'],
            ['Hard', '16', 'Direct ambush intercept, thick brush sniping'],
            ['Near Impossible', '19', 'Soloing an Apex edge without Prep Leverage']
          ]
        }
      },
      {
        heading: 'Degrees of Success',
        bullets: [
          'Miss (< TN): Action fails to achieve its clean intent; triggers backlash, Usable Dregs (on Harvest), or Cycle friction.',
          'Success (≥ TN): Clean intent achieved.',
          'Strong Success (≥ TN + 5): Triggers weapon/trap Strong riders, ignores partial brush cover, or upgrades threat.',
          'Exceptional Success (≥ TN + 10): Peak execution; maximum extraction or severe wound escalation.'
        ]
      }
    ]
  },
  {
    id: 'attrition',
    title: 'Heart Dice, Strain & Wounds',
    summary: 'Distinct attrition tracks: Nerve (Strain) vs. Physical Trauma (Wounds).',
    traits: ['CYCLE'],
    content: [
      {
        heading: 'Heart Dice (Pool: 3 + Spirit)',
        bullets: [
          'Spend 1 Heart Die (d6) to boost a high-stakes roll, fuel Rite-Weaving Modifiers, or perform a Heart-Die Tempo Bend.',
          'Rolling a 1: Adds +1 Strain (nerve strain, magical backlash, or gear fatigue).',
          'Rolling a 6 (Risky Check): Logs +1 Spark directly onto the matching tool or Mastery Track.'
        ]
      },
      {
        heading: 'Strain Track (0–7)',
        bullets: [
          '3 Strain: -1 penalty on precision/nerve rolls (can still push recklessly).',
          '5 Strain: -2 penalty; minor tremors or tunnel vision.',
          '7 Strain: Collapse / Nerve Break until stabilized at a Hearth.'
        ]
      },
      {
        heading: 'Wound Escalation Ladder',
        bullets: [
          '3 Minor Wounds → escalate to 1 Major Wound.',
          '1 Major Wound → alters capability (limping, off-hand penalty, bleeding).',
          '1 Critical Wound → severe trauma; next hit pushes to Dying.',
          'Dying → cascading death saves; Field Poultices stabilize bleeding but do not reset Strain.'
        ]
      }
    ]
  },
  {
    id: 'effort-tempo',
    title: 'Effort & Tempo',
    summary: '2-Effort turn budget, Commit-to-Chain, and the Tempo Deck.',
    traits: ['2-TILE ARC', 'OFF-BALANCE'],
    content: [
      {
        heading: '2-Effort Turn Budget',
        bullets: [
          'Each hunter turn grants 2 Effort (◆ ◆) plus 1 free pivot of 4-way facing or brief callout.',
          '1 Effort = 1 Beat: Move (up to Speed; 1 in mud/brush/deep water), Strike (1 Swing-Path attack), Interact/Rig/Apply, or Brace/Watch.',
          'Commit-to-Chain (3 Effort Now): Take a 3rd beat by borrowing 1 Effort from your next Tempo card (or taking +1 Strain if it is your last card of the round).',
          'Heart-Die Tempo Bend: Spend 1 [HD] out of turn to intercept a monster’s telegraph with a single 1-Effort beat.'
        ]
      },
      {
        heading: 'Tempo Deck Allocation',
        bullets: [
          'Slow / Heavy Actors (e.g., 2×2 Apex Rim): 1 card.',
          'Normal Hunters: 2 cards.',
          'Swift / Harrier (High Reflex): 3 cards.',
          'Flip 1 card at a time. Spend 1 [HD] to Contest/Swap a flipped card with your next card in the deck.'
        ]
      }
    ]
  },
  {
    id: 'threat-scaling',
    title: 'Threat Scaling (HPR vs. MTR)',
    summary: 'Compare Hunter Power Rating against Monster Threat Rating—no flat CR.',
    traits: ['BLEND', 'DURABILITY'],
    content: [
      {
        heading: 'Hunter Power Rating (HPR)',
        bullets: [
          'Benchmarks: 3–5 Fresh / Vertical Slice · 6–10 Seasoned · 11+ Veteran / Mythic.',
          'Action & Tempo: Tempo card count + 1 per reliable Interrupt / action-compression feature.',
          'Reliability Floor: Highest Track coverage + 1 per consistent Heart-Die insulator.',
          'Attrition Buffer: Durability ceiling (2 = +0, 3 = +1, 4 = +2) + 1 per active Blend/Mark altering fail-states.'
        ]
      },
      {
        heading: 'Monster Threat Rating (MTR)',
        bullets: [
          'Defense TN Band: 12–13 (+2), 14–15 (+4), 16+ (+6).',
          'Tempo & Floor: Active card count + 2 if protected by Minimum Tempo Floor or Thrash reaction.',
          'Footprint & Reach: 1×1 (+1), 2×2 (+3), multi-lane sweeps (+1).',
          'Edge Density: +1 per hidden Edge requiring Inspect, Harvest, or Rig counters.'
        ]
      },
      {
        heading: 'Prep Delta Table (MTR − Party Avg HPR)',
        table: {
          headers: ['Delta', 'Table Feel', 'GM Tuning Note'],
          rows: [
            ['−2 or lower', 'Clearing / Skirmish', 'Use for non-kill objectives, escorts, or draining supplies.'],
            ['0 (Peer)', 'Grinder', 'Fair exchange; tests Blends and Cycle ticks.'],
            ['+1 to +2 (Default)', 'Underdog Hunt', 'Requires scouting, traps, or 2-Effort coordination.'],
            ['+3 or higher', 'Apex / Crisis', 'Needs Prep Ledger counters, terrain denial, or Hearth Scars.']
          ]
        }
      }
    ]
  },
  {
    id: 'hearth-rests',
    title: 'Hearth Rests & Retreats',
    summary: 'Time-budgeted recovery beside a fire, and mid-hunt retreat costs.',
    traits: ['CYCLE', 'DURABILITY'],
    content: [
      {
        heading: 'Time-Budgeted Recovery',
        table: {
          headers: ['Rest Length', 'Recovery', 'Prep & Repairs'],
          rows: [
            ['1 Watch (4 hrs)', 'Refill Heart Dice; reset Strain to 0', '1 focused prep slot/hunter; repair 1 Durability box'],
            ['2 Watches (8 hrs)', 'All 1-Watch recovery', '+1 extra prep slot OR clear 1 Minor / stabilize 1 Major Wound (with Poultice)'],
            ['Overnight (12+ hrs)', 'Full reset; auto-clear 1 Minor Wound', 'Clear 2 Minor / stabilize 1 Major (with Poultice); repair all non-broken gear']
          ]
        }
      },
      {
        heading: 'Mid-Hunt Retreat Penalty',
        body: 'Pulling back to a Hearth mid-hunt grants full recovery and keeps all earned Prep Ledger checks, but advances the monster’s Cycle by +1 unless the party left a Ward or Bait distraction behind.'
      }
    ]
  }
];

// ==========================================
// COMPONENT: TRAIT CHIP
// ==========================================
function TraitChip({ label, onClick }) {
  const styles = {
    'RITE-WEAVING': 'bg-amber-950/80 text-amber-300 border-amber-700/70 hover:bg-amber-900',
    'BLEND': 'bg-orange-950/80 text-orange-300 border-orange-700/70 hover:bg-orange-900',
    'SPIRIT-TOUCHED': 'bg-purple-950/70 text-purple-300 border-purple-700/60 hover:bg-purple-900',
    'CYCLE': 'bg-red-950/70 text-red-300 border-red-800/70 hover:bg-red-900',
    'NO-BLANK': 'bg-emerald-950/70 text-emerald-300 border-emerald-800/70 hover:bg-emerald-900',
    'TREMORSENSE': 'bg-amber-950/60 text-amber-200 border-amber-700/50 hover:bg-amber-900',
    'FOULED': 'bg-lime-950/70 text-lime-300 border-lime-800/70 hover:bg-lime-900',
    'HOBBLED': 'bg-yellow-950/70 text-yellow-300 border-yellow-800/70 hover:bg-yellow-900'
  };
  const cls = styles[label] || 'bg-stone-800 text-stone-300 border-stone-600 hover:bg-stone-700';

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onClick(label);
      }}
      className={`inline-flex items-center px-2 py-0.5 text-[11px] font-mono font-semibold tracking-wide uppercase border rounded transition-colors cursor-pointer ${cls}`}
      title={`Inspect [${label}] trait`}
    >
      [{label}]
    </button>
  );
}

// ==========================================
// COMPONENT: RITE-WEAVING SPELL BUILDER
// ==========================================
function SpellBuilder({ onTraitClick }) {
  const [root, setRoot] = useState('Cinder');
  const [shape, setShape] = useState('Base (1×1)');
  const [damage, setDamage] = useState('None');
  const [linger, setLinger] = useState('Instant');

  const roots = [
    { name: 'Cinder', desc: 'Heat, light, spark tinder, or Minor Ember sting' },
    { name: 'Gloom', desc: 'Cold, shadow, snuff flame, or dimness cloak' },
    { name: 'Bind', desc: 'Weight, stiffen hinge, or threaten Off-Balance' }
  ];
  const shapes = [
    { name: 'Base (1×1)', cost: 0 },
    { name: 'Arc (2-Tile Sweep)', cost: 1 },
    { name: 'Line (3-Tile Lance)', cost: 1 },
    { name: 'Anchor (Remote, 4 tiles)', cost: 1 }
  ];
  const damages = [
    { name: 'None', cost: 0 },
    { name: 'Scorch / Frostbite (Major on Strong)', cost: 1 },
    { name: 'Pin / Snare (Adds Hobbled)', cost: 1 }
  ];
  const lingers = [
    { name: 'Instant', cost: 0 },
    { name: 'Smolder / Rime (2 Rounds Hazard)', cost: 1 },
    { name: 'Scent-Trace (1 Watch)', cost: 1 }
  ];

  const totalRisk =
    (shapes.find((s) => s.name === shape)?.cost || 0) +
    (damages.find((d) => d.name === damage)?.cost || 0) +
    (lingers.find((l) => l.name === linger)?.cost || 0);

  return (
    <div className="mt-6 rounded-lg border border-amber-800/60 bg-stone-950/70 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <h4 className="font-serif text-lg text-amber-200 font-semibold">
            Rite-Weaving Spell Builder
          </h4>
        </div>
        <TraitChip label="RITE-WEAVING" onClick={onTraitClick} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        <div>
          <label className="block text-[11px] font-mono uppercase text-stone-400 mb-1">
            1. Root (1 Effort ◆)
          </label>
          <select
            value={root}
            onChange={(e) => setRoot(e.target.value)}
            className="w-full rounded bg-stone-900 border border-stone-700 px-3 py-2 text-sm text-stone-200 focus:outline-none focus:border-amber-500"
          >
            {roots.map((r) => (
              <option key={r.name} value={r.name}>{r.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-mono uppercase text-stone-400 mb-1">
            2. Shape (+1 Risk)
          </label>
          <select
            value={shape}
            onChange={(e) => setShape(e.target.value)}
            className="w-full rounded bg-stone-900 border border-stone-700 px-3 py-2 text-sm text-stone-200 focus:outline-none focus:border-amber-500"
          >
            {shapes.map((s) => (
              <option key={s.name} value={s.name}>{s.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-mono uppercase text-stone-400 mb-1">
            3. Damage / State (+1 Risk)
          </label>
          <select
            value={damage}
            onChange={(e) => setDamage(e.target.value)}
            className="w-full rounded bg-stone-900 border border-stone-700 px-3 py-2 text-sm text-stone-200 focus:outline-none focus:border-amber-500"
          >
            {damages.map((d) => (
              <option key={d.name} value={d.name}>{d.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-mono uppercase text-stone-400 mb-1">
            4. Linger (+1 Risk)
          </label>
          <select
            value={linger}
            onChange={(e) => setLinger(e.target.value)}
            className="w-full rounded bg-stone-900 border border-stone-700 px-3 py-2 text-sm text-stone-200 focus:outline-none focus:border-amber-500"
          >
            {lingers.map((l) => (
              <option key={l.name} value={l.name}>{l.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded border border-stone-800 bg-stone-900/90 p-3">
        <div className="text-sm text-stone-300">
          <span className="font-serif font-semibold text-amber-300">{root} Rite</span>
          {' '}· {shape}
          {damage !== 'None' && ` · ${damage}`}
          {linger !== 'Instant' && ` · ${linger}`}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-mono uppercase text-stone-400">Modifier Risk Cost:</span>
          <span className={`px-2.5 py-1 rounded font-mono text-xs font-bold ${
            totalRisk === 0
              ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
              : totalRisk === 1
              ? 'bg-amber-950 text-amber-300 border border-amber-700'
              : 'bg-red-950 text-red-300 border border-red-800'
          }`}>
            +{totalRisk} Risk
          </span>
        </div>
      </div>
      <p className="mt-2 text-xs text-stone-400">
        Pay each <strong className="text-stone-300">+1 Risk</strong> with{' '}
        <span className="text-amber-300">Nerve (+1 Strain)</span>,{' '}
        <span className="text-red-300">Blood (1 Heart Die)</span>, or{' '}
        <span className="text-orange-300">World (+1 Cycle / Visibility)</span>. Missing a modified cast adds +1 Strain (or 1 Focus Durability) and a folk-horror omen.
      </p>
    </div>
  );
}

// ==========================================
// MAIN APP COMPONENT
// ==========================================
export default function App() {
  const [activeSection, setActiveSection] = useState('core');
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedTrait, setSelectedTrait] = useState(null);
  const [expandedTracks, setExpandedTracks] = useState({ 'rite-weaving': true });
  const [monsterViews, setMonsterViews] = useState({ 'cinder-maw': 'A', khalu: 'A' });

  const navItems = [
    { id: 'core', label: 'Core Rules', icon: BookOpen },
    { id: 'masteries', label: 'Mastery Tracks', icon: Sparkles },
    { id: 'equipment', label: 'Equipment & Traps', icon: Shield },
    { id: 'settlements', label: 'Settlements', icon: Home },
    { id: 'monsters', label: 'Monster Dossiers', icon: Skull },
    { id: 'traits', label: 'Traits Glossary', icon: Tag }
  ];

  const handleTraitClick = (label) => {
    const found = TRAITS_DATA.find((t) => t.id === label.toUpperCase());
    if (found) setSelectedTrait(found);
  };

  const toggleTrack = (id) => {
    setExpandedTracks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const q = searchQuery.trim().toLowerCase();

  // Filtered datasets for instant search
  const filteredCore = useMemo(() => {
    if (!q) return CORE_RULES;
    return CORE_RULES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q) ||
        r.traits.some((t) => t.toLowerCase().includes(q)) ||
        JSON.stringify(r.content).toLowerCase().includes(q)
    );
  }, [q]);

  const filteredTracks = useMemo(() => {
    if (!q) return MASTERY_TRACKS;
    return MASTERY_TRACKS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) ||
        t.traits.some((tr) => tr.toLowerCase().includes(q)) ||
        t.nodes.some(
          (n) =>
            n.name.toLowerCase().includes(q) ||
            n.desc.toLowerCase().includes(q) ||
            n.req.toLowerCase().includes(q)
        )
    );
  }, [q]);

  const filteredTraps = useMemo(() => {
    if (!q) return TRAPS_TABLE;
    return TRAPS_TABLE.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.trigger.toLowerCase().includes(q) ||
        t.effect.toLowerCase().includes(q) ||
        t.clear.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredPackages = useMemo(() => {
    if (!q) return STARTING_PACKAGES;
    return STARTING_PACKAGES.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.weapon.toLowerCase().includes(q) ||
        p.kit.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredMonsters = useMemo(() => {
    if (!q) return MONSTERS;
    return MONSTERS.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.tag.toLowerCase().includes(q) ||
        m.traits.some((t) => t.toLowerCase().includes(q)) ||
        JSON.stringify(m.partA).toLowerCase().includes(q) ||
        JSON.stringify(m.partB).toLowerCase().includes(q)
    );
  }, [q]);

  const filteredTraits = useMemo(() => {
    if (!q) return TRAITS_DATA;
    return TRAITS_DATA.filter(
      (t) =>
        t.label.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.definition.toLowerCase().includes(q)
    );
  }, [q]);

  const totalSearchHits =
    filteredCore.length +
    filteredTracks.length +
    filteredTraps.length +
    filteredPackages.length +
    filteredMonsters.length +
    filteredTraits.length;

  return (
    <div className="min-h-screen bg-[#161412] text-stone-200 flex flex-col font-sans selection:bg-amber-800 selection:text-amber-100">
      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-30 border-b border-stone-800 bg-[#1c1916]/95 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded border border-stone-700 text-stone-300 hover:text-amber-300 hover:border-amber-700"
              aria-label="Toggle Navigation"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-amber-600 to-orange-900 flex items-center justify-center shadow-inner border border-amber-500/40">
                <Flame className="w-4 h-4 text-amber-100" />
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-serif text-lg sm:text-xl font-bold tracking-wide text-amber-100">
                  Hearth SRD / Wiki
                </h1>
                <span className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded-full bg-amber-950/90 text-amber-300 border border-amber-700/60">
                  v4.0 Draft
                </span>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-2">
            <div className="relative">
              <Search className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search rules, tracks, traits, monsters..."
                className="w-full pl-9 pr-8 py-1.5 text-sm rounded-md bg-stone-950 border border-stone-700 text-stone-200 placeholder-stone-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-600/40"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <a
            href="https://hearthrpg.net"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border border-stone-700 text-stone-300 hover:text-amber-200 hover:border-amber-700 transition-colors shrink-0"
          >
            <span>Back to hearthrpg.net</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </header>

      {/* ================= BODY LAYOUT ================= */}
      <div className="flex-1 flex max-w-[1440px] w-full mx-auto relative">
        {/* LEFT SIDEBAR */}
        <aside
          className={`${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0 fixed lg:sticky top-16 left-0 z-20 w-64 h-[calc(100vh-4rem)] bg-[#191613] border-r border-stone-800 transition-transform duration-200 flex flex-col`}
        >
          <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
            <div className="px-3 py-2 text-[10px] font-mono uppercase tracking-widest text-stone-500">
              Reference Index
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id && !q;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    setSearchQuery('');
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-amber-950/60 text-amber-200 border border-amber-800/60'
                      : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/60 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-stone-500'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-stone-800 text-[11px] text-stone-500 space-y-1">
            <div className="font-mono text-stone-400">Hearth SRD Prototype</div>
            <div>Click any <span className="text-amber-400 font-mono">[TRAIT]</span> chip to open its glossary definition.</div>
          </div>
        </aside>

        {/* Mobile backdrop */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 z-10 lg:hidden"
          />
        )}

        {/* MAIN CONTENT */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">
          {q && (
            <div className="mb-6 flex items-center justify-between border-b border-stone-800 pb-3">
              <p className="text-sm text-stone-400">
                Showing <strong className="text-amber-300">{totalSearchHits}</strong> matches for{' '}
                <span className="font-mono text-stone-200">"{searchQuery}"</span>
              </p>
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs font-mono text-amber-400 hover:underline"
              >
                Reset search
              </button>
            </div>
          )}

          {/* ---------- CORE RULES ---------- */}
          {(activeSection === 'core' || q) && filteredCore.length > 0 && (
            <section className="mb-10">
              <div className="flex items-center gap-2 mb-5 border-b border-stone-800 pb-2">
                <BookOpen className="w-5 h-5 text-amber-400" />
                <h2 className="font-serif text-2xl font-bold text-amber-100">Core Rules</h2>
              </div>

              <div className="space-y-6">
                {filteredCore.map((rule) => (
                  <article
                    key={rule.id}
                    className="rounded-lg border border-stone-800 bg-[#1e1b17] p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-amber-200">
                          {rule.title}
                        </h3>
                        <p className="text-sm text-stone-400 mt-0.5">{rule.summary}</p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {rule.traits.map((t) => (
                          <TraitChip key={t} label={t} onClick={handleTraitClick} />
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 space-y-4">
                      {rule.content.map((block, idx) => (
                        <div key={idx}>
                          <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400/90 mb-1.5">
                            {block.heading}
                          </h4>
                          {block.body && (
                            <p className="text-sm text-stone-300 leading-relaxed">{block.body}</p>
                          )}
                          {block.bullets && (
                            <ul className="space-y-1.5 text-sm text-stone-300 list-disc list-inside">
                              {block.bullets.map((b, i) => (
                                <li key={i} className="leading-relaxed">{b}</li>
                              ))}
                            </ul>
                          )}
                          {block.table && (
                            <div className="overflow-x-auto mt-2 rounded border border-stone-800">
                              <table className="w-full text-sm text-left">
                                <thead className="bg-stone-900 text-stone-400 text-xs font-mono uppercase">
                                  <tr>
                                    {block.table.headers.map((h) => (
                                      <th key={h} className="px-3 py-2 border-b border-stone-800">{h}</th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-800/70">
                                  {block.table.rows.map((row, ri) => (
                                    <tr key={ri} className="hover:bg-stone-800/30">
                                      {row.map((cell, ci) => (
                                        <td key={ci} className="px-3 py-2 text-stone-300">{cell}</td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* ---------- MASTERY TRACKS ---------- */}
          {(activeSection === 'masteries' || q) && filteredTracks.length > 0 && (
            <section className="mb-10">
              <div className="flex items-center gap-2 mb-5 border-b border-stone-800 pb-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <h2 className="font-serif text-2xl font-bold text-amber-100">Mastery Tracks</h2>
              </div>

              <div className="space-y-4">
                {filteredTracks.map((track) => {
                  const isOpen = !!expandedTracks[track.id] || !!q;
                  return (
                    <div
                      key={track.id}
                      className="rounded-lg border border-stone-800 bg-[#1e1b17] overflow-hidden"
                    >
                      <button
                        onClick={() => toggleTrack(track.id)}
                        className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left hover:bg-stone-800/40 transition-colors"
                      >
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[11px] font-mono uppercase text-amber-400">
                              {track.number}
                            </span>
                            <h3 className="font-serif text-xl font-semibold text-amber-100">
                              {track.name}
                            </h3>
                          </div>
                          <p className="text-sm text-stone-400 mt-0.5">{track.subtitle}</p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <div className="hidden sm:flex gap-1.5">
                            {track.traits.slice(0, 3).map((t) => (
                              <TraitChip key={t} label={t} onClick={handleTraitClick} />
                            ))}
                          </div>
                          {isOpen ? (
                            <ChevronDown className="w-5 h-5 text-stone-400" />
                          ) : (
                            <ChevronRight className="w-5 h-5 text-stone-400" />
                          )}
                        </div>
                      </button>

                      {isOpen && (
                        <div className="border-t border-stone-800 p-4 sm:p-5 bg-[#191613]/60">
                          <p className="text-xs text-stone-400 mb-4">
                            <strong className="text-amber-300 font-mono uppercase">Spark Trigger:</strong>{' '}
                            {track.sparkTrigger}
                          </p>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {track.nodes.map((node) => (
                              <div
                                key={`${track.id}-${node.tier}`}
                                className={`rounded-md border p-3.5 ${
                                  node.isBlend
                                    ? 'border-orange-800/70 bg-orange-950/20'
                                    : node.tier === 'T5'
                                    ? 'border-amber-600/60 bg-amber-950/20 md:col-span-2'
                                    : 'border-stone-800 bg-stone-900/60'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2 mb-1">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="font-mono text-xs font-bold px-1.5 py-0.5 rounded bg-stone-800 text-amber-300">
                                      {node.tier}
                                    </span>
                                    <span className="font-serif font-semibold text-stone-100">
                                      {node.name}
                                    </span>
                                    {node.isBlend && (
                                      <TraitChip label="BLEND" onClick={handleTraitClick} />
                                    )}
                                  </div>
                                  <span className="text-[11px] font-mono text-stone-400 shrink-0">
                                    {node.cost}
                                  </span>
                                </div>
                                <div className="text-[11px] font-mono text-stone-500 mb-1.5">
                                  Req: {node.req}
                                </div>
                                <p className="text-sm text-stone-300 leading-snug">{node.desc}</p>
                              </div>
                            ))}
                          </div>

                          {track.id === 'rite-weaving' && (
                            <SpellBuilder onTraitClick={handleTraitClick} />
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* ---------- EQUIPMENT & TRAPS ---------- */}
          {(activeSection === 'equipment' || q) &&
            (filteredPackages.length > 0 || filteredTraps.length > 0) && (
              <section className="mb-10">
                <div className="flex items-center gap-2 mb-5 border-b border-stone-800 pb-2">
                  <Shield className="w-5 h-5 text-amber-400" />
                  <h2 className="font-serif text-2xl font-bold text-amber-100">
                    Equipment & Traps
                  </h2>
                </div>

                {filteredPackages.length > 0 && (
                  <div className="mb-8">
                    <div className="flex items-center gap-2 mb-3">
                      <h3 className="font-serif text-xl font-semibold text-amber-200">
                        Starting Gear Packages
                      </h3>
                      <TraitChip label="DURABILITY" onClick={handleTraitClick} />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredPackages.map((pkg) => (
                        <div
                          key={pkg.name}
                          className="rounded-lg border border-stone-800 bg-[#1e1b17] p-4"
                        >
                          <h4 className="font-serif text-base font-semibold text-stone-100 mb-1">
                            {pkg.name}
                          </h4>
                          <p className="text-sm text-amber-300/90 mb-1">{pkg.weapon}</p>
                          <p className="text-sm text-stone-300 mb-2">{pkg.kit}</p>
                          <p className="text-xs font-mono text-stone-500">{pkg.modifier}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {filteredTraps.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      <h3 className="font-serif text-xl font-semibold text-amber-200">
                        Explicit Traps & Hazards
                      </h3>
                      <TraitChip label="OFF-BALANCE" onClick={handleTraitClick} />
                      <TraitChip label="HOBBLED" onClick={handleTraitClick} />
                      <TraitChip label="FOULED" onClick={handleTraitClick} />
                    </div>
                    <div className="overflow-x-auto rounded-lg border border-stone-800 bg-[#1e1b17]">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-stone-900 text-stone-400 text-xs font-mono uppercase">
                          <tr>
                            <th className="px-4 py-3 border-b border-stone-800">Trap / Hazard</th>
                            <th className="px-4 py-3 border-b border-stone-800">Trigger</th>
                            <th className="px-4 py-3 border-b border-stone-800">Effect (Success / Strong)</th>
                            <th className="px-4 py-3 border-b border-stone-800">Clear / Escape</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-800/70">
                          {filteredTraps.map((trap) => (
                            <tr key={trap.name} className="hover:bg-stone-800/30 align-top">
                              <td className="px-4 py-3 font-serif font-semibold text-amber-200 whitespace-nowrap">
                                {trap.name}
                              </td>
                              <td className="px-4 py-3 text-stone-300">{trap.trigger}</td>
                              <td className="px-4 py-3 text-stone-300">{trap.effect}</td>
                              <td className="px-4 py-3 text-stone-400 text-xs">{trap.clear}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </section>
            )}

          {/* ---------- SETTLEMENTS ---------- */}
          {(activeSection === 'settlements' || (q && 'settlements fire radius town deck smithy chapel'.includes(q))) && (
            <section className="mb-10">
              <div className="flex items-center gap-2 mb-5 border-b border-stone-800 pb-2">
                <Home className="w-5 h-5 text-amber-400" />
                <h2 className="font-serif text-2xl font-bold text-amber-100">
                  Settlements & Town Deck
                </h2>
              </div>

              <div className="mb-8">
                <h3 className="font-serif text-xl font-semibold text-amber-200 mb-3">
                  Fire Radius (0–3)
                </h3>
                <div className="overflow-x-auto rounded-lg border border-stone-800 bg-[#1e1b17]">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-stone-900 text-stone-400 text-xs font-mono uppercase">
                      <tr>
                        <th className="px-4 py-3 border-b border-stone-800">Radius</th>
                        <th className="px-4 py-3 border-b border-stone-800">State</th>
                        <th className="px-4 py-3 border-b border-stone-800">Mechanical & Ecological Effect</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-800/70">
                      {FIRE_RADIUS.map((fr) => (
                        <tr key={fr.level} className="hover:bg-stone-800/30">
                          <td className="px-4 py-3 font-mono font-bold text-amber-300">{fr.level}</td>
                          <td className="px-4 py-3 font-serif font-semibold text-stone-100">{fr.state}</td>
                          <td className="px-4 py-3 text-stone-300">{fr.effect}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-xl font-semibold text-amber-200 mb-3">
                  Building Archetype Cards (Status Track 1–3)
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {BUILDING_DECK.map((b) => (
                    <div
                      key={b.name}
                      className="rounded-lg border border-stone-800 bg-[#1e1b17] p-4"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-serif text-lg font-semibold text-amber-100">{b.name}</h4>
                        <span className="text-[11px] font-mono uppercase text-stone-400">
                          {b.focus}
                        </span>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex gap-2">
                          <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-stone-800 text-stone-300 shrink-0 h-fit">S1</span>
                          <span className="text-stone-300">{b.s1}</span>
                        </div>
                        <div className="flex gap-2">
                          <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-amber-950 text-amber-300 shrink-0 h-fit">S2</span>
                          <span className="text-stone-300">{b.s2}</span>
                        </div>
                        <div className="flex gap-2">
                          <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-orange-950 text-orange-300 shrink-0 h-fit">S3</span>
                          <span className="text-stone-300">{b.s3}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* ---------- MONSTER DOSSIERS ---------- */}
          {(activeSection === 'monsters' || q) && filteredMonsters.length > 0 && (
            <section className="mb-10">
              <div className="flex items-center gap-2 mb-5 border-b border-stone-800 pb-2">
                <Skull className="w-5 h-5 text-amber-400" />
                <h2 className="font-serif text-2xl font-bold text-amber-100">
                  Monster Dossiers
                </h2>
              </div>

              <div className="space-y-6">
                {filteredMonsters.map((m) => {
                  const view = monsterViews[m.id] || 'A';
                  return (
                    <article
                      key={m.id}
                      className="rounded-lg border border-stone-800 bg-[#1e1b17] overflow-hidden"
                    >
                      <div className="p-5 border-b border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <h3 className="font-serif text-2xl font-bold text-amber-100">{m.name}</h3>
                          <div className="flex items-center gap-2 flex-wrap mt-1">
                            <span className="text-xs text-stone-400">{m.tag}</span>
                            <span className="text-stone-600">·</span>
                            <span className="text-xs font-mono text-amber-300">{m.mtr}</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {m.traits.map((t) => (
                              <TraitChip key={t} label={t} onClick={handleTraitClick} />
                            ))}
                          </div>
                        </div>

                        {/* Part A / Part B Toggle */}
                        <div className="flex rounded-md border border-stone-700 bg-stone-950 p-1 shrink-0 self-start">
                          <button
                            onClick={() => setMonsterViews((prev) => ({ ...prev, [m.id]: 'A' }))}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                              view === 'A'
                                ? 'bg-amber-900/70 text-amber-100'
                                : 'text-stone-400 hover:text-stone-200'
                            }`}
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Part A (Player-Safe)
                          </button>
                          <button
                            onClick={() => setMonsterViews((prev) => ({ ...prev, [m.id]: 'B' }))}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                              view === 'B'
                                ? 'bg-red-950/90 text-red-200'
                                : 'text-stone-400 hover:text-stone-200'
                            }`}
                          >
                            <EyeOff className="w-3.5 h-3.5" />
                            Part B (GM Spoilers)
                          </button>
                        </div>
                      </div>

                      {view === 'A' ? (
                        <div className="p-5 space-y-4">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                            {m.partA.title}
                          </h4>
                          <p className="text-sm text-stone-300 italic border-l-2 border-amber-700 pl-3">
                            {m.partA.hook}
                          </p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <h5 className="text-xs font-mono uppercase text-stone-400 mb-2">
                                Field Clues & Tells
                              </h5>
                              <ul className="space-y-1.5 text-sm text-stone-300 list-disc list-inside">
                                {m.partA.clues.map((c, i) => (
                                  <li key={i}>{c}</li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h5 className="text-xs font-mono uppercase text-stone-400 mb-2">
                                Prep Ledger Prompts
                              </h5>
                              <ul className="space-y-1.5 text-sm text-stone-300 list-disc list-inside">
                                {m.partA.prepPrompts.map((p, i) => (
                                  <li key={i}>{p}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="p-5 bg-red-950/10 space-y-3 text-sm">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-red-400 flex items-center gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            {m.partB.title}
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="p-3 rounded border border-stone-800 bg-stone-900/70">
                              <div className="text-[11px] font-mono uppercase text-stone-500">Defense TN</div>
                              <div className="text-amber-200 font-semibold mt-0.5">{m.partB.defenseTN}</div>
                            </div>
                            <div className="p-3 rounded border border-stone-800 bg-stone-900/70">
                              <div className="text-[11px] font-mono uppercase text-stone-500">Footprint</div>
                              <div className="text-stone-200 mt-0.5">{m.partB.footprint}</div>
                            </div>
                          </div>
                          <div className="p-3 rounded border border-stone-800 bg-stone-900/70">
                            <div className="text-[11px] font-mono uppercase text-stone-500">Sensors & Range</div>
                            <div className="text-stone-300 mt-0.5">{m.partB.sensors}</div>
                          </div>
                          <div className="p-3 rounded border border-stone-800 bg-stone-900/70">
                            <div className="text-[11px] font-mono uppercase text-stone-500">
                              {m.partB.pits ? 'Pitfalls & Lair Traps' : 'Tactics & Herding'}
                            </div>
                            <div className="text-stone-300 mt-0.5">{m.partB.pits || m.partB.tactics}</div>
                          </div>
                          <div className="p-3 rounded border border-stone-800 bg-stone-900/70">
                            <div className="text-[11px] font-mono uppercase text-stone-500">
                              {m.partB.telegraph ? 'Telegraph Zone' : 'Vulnerabilities'}
                            </div>
                            <div className="text-stone-300 mt-0.5">{m.partB.telegraph || m.partB.vulnerabilities}</div>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* ---------- TRAITS GLOSSARY ---------- */}
          {(activeSection === 'traits' || q) && filteredTraits.length > 0 && (
            <section className="mb-10">
              <div className="flex items-center gap-2 mb-5 border-b border-stone-800 pb-2">
                <Tag className="w-5 h-5 text-amber-400" />
                <h2 className="font-serif text-2xl font-bold text-amber-100">Traits Glossary</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTraits.map((trait) => (
                  <div
                    key={trait.id}
                    className="rounded-lg border border-stone-800 bg-[#1e1b17] p-4"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <TraitChip label={trait.label} onClick={handleTraitClick} />
                      <span className="text-[11px] font-mono uppercase text-stone-500">
                        {trait.category}
                      </span>
                    </div>
                    <p className="text-sm text-stone-300 leading-relaxed">{trait.definition}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {q && totalSearchHits === 0 && (
            <div className="text-center py-16 text-stone-500">
              <Search className="w-8 h-8 mx-auto mb-3 opacity-40" />
              <p className="font-serif text-lg text-stone-300">No entries match "{searchQuery}"</p>
              <p className="text-sm mt-1">Try searching for Rite-Weaving, Tremorsense, Khalu, or Pitfall.</p>
            </div>
          )}

          {/* ================= FOOTER ================= */}
          <footer className="mt-12 pt-6 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-500">
            <div>Prototype for <span className="text-amber-400/90 font-mono">hearthrpg.net</span> SRD</div>
            <div>Hearth v4.0 Draft · Folk-Horror Hunting TTRPG</div>
          </footer>
        </main>
      </div>

      {/* ================= TRAIT SLIDE-OVER DRAWER ================= */}
      {selectedTrait && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => setSelectedTrait(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <div className="relative z-10 w-full max-w-sm bg-[#1c1916] border-l border-stone-700 p-6 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between border-b border-stone-800 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-amber-400" />
                <span className="font-mono text-xs uppercase text-stone-400">Trait Definition</span>
              </div>
              <button
                onClick={() => setSelectedTrait(null)}
                className="p-1 rounded hover:bg-stone-800 text-stone-400 hover:text-stone-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-3 flex items-center gap-2">
              <span className="px-2.5 py-1 rounded font-mono text-sm font-bold bg-amber-950/90 text-amber-300 border border-amber-700/70">
                [{selectedTrait.label}]
              </span>
              <span className="text-xs font-mono uppercase text-stone-500">
                {selectedTrait.category}
              </span>
            </div>

            <p className="text-sm text-stone-200 leading-relaxed flex-1">
              {selectedTrait.definition}
            </p>

            <div className="pt-4 border-t border-stone-800 flex justify-end">
              <button
                onClick={() => {
                  setActiveSection('traits');
                  setSearchQuery('');
                  setSelectedTrait(null);
                }}
                className="text-xs font-mono text-amber-400 hover:text-amber-300 hover:underline"
              >
                Open full Traits Glossary →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}