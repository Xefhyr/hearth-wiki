export const SYNC_META = {
  game: "Hearth",
  version: "v4.0 Draft",
  canonStatus: "notebook-synced",
  notebookId: "ee0479dc-21f0-4110-90a3-548949f3e3b3",
  lastSynced: "2026-12-20",
  sourceRefs: [
    "01 - Hearth Basic Rulebook (v4.0 Draft)",
    "05 - Starting Gear & Barter (v4.0)",
    "20 - 13-Track Mastery Folio & Blend Matrix (v4.0)",
  ],
  notes:
    "2-Effort economy, Durability 2-4, Strain 0-7, No-Blank Dregs, 13-track feat pools, Cross-Track Blend Matrix, Fire Radius 0-3, Guild Charters.",
};

export const CORE_RULES = {
  resolution: "2d10 + Attribute + Skill Rank; Strong Success at TN + 5",
  effortBudget: {
    turnEffort: 2,
    freePivot: "1 free 4-way facing pivot or brief callout",
    commitToChain: "3 Effort total by borrowing 1 from next Tempo card (or +1 Strain on last card)",
    tempoBend: "Spend 1 Heart Die out of turn to intercept a telegraph with a 1-Effort beat",
  },
  attrition: {
    strainRange: "0-7",
    durabilityBoxes: "2-4",
    zeroStates: {
      Notched: "-1 to checks",
      Snapped: "Unusable (requires Basic Charter repair)",
      Fractured: "-1 to checks and no push",
    },
  },
  explorationVerbs: [
    { verb: "Inspect", attr: "Wits", role: "Read spoor, slicks, structural stress, or edges" },
    { verb: "Harvest", attr: "Wits or Might", role: "Gather resins, herbs, fuel, or carve monster parts" },
    { verb: "Rig", attr: "Wits (Reflex under pressure)", role: "Set anchors, snares, trip-lines, or undercut lips" },
    { verb: "Ward", attr: "Spirit", role: "Lay chalk, salt, or smoke thresholds to stall Cycle" },
    { verb: "Lie Low", attr: "Reflex or Spirit", role: "Hold silence, cover, or lantern discipline" },
  ],
  tnLadder: [
    { label: "Easy", tn: 9 },
    { label: "Standard", tn: 12 },
    { label: "Challenging", tn: 14 },
    { label: "Hard", tn: 16 },
    { label: "Near Impossible", tn: 19 },
  ],
  rests: {
    watch1: "4 hrs: Refill Heart Dice, reset Strain to 0, 1 focused prep slot per hunter",
    watch2: "8 hrs: 1-Watch recovery + 1 extra prep slot or clear 1 Minor / stabilize 1 Major with Field Poultice",
    overnight: "12+ hrs: Full reset + clear 1 Minor automatically (or 2 Minor / 1 Major stabilized) + 1 re-mark/outfitting check",
    retreatPenalty: "Mid-hunt retreat preserves Prep Ledger checks but advances Cycle +1 unless warded/baited",
  },
};

export const MASTERIES = [
  {
    id: "twin-fang",
    name: "Twin-Fang / Dueling",
    family: "Steel & Line",
    traits: ["COMBAT", "COMBO"],
    domain: "Paired blades, main-gauche/parrying daggers, light clubs, single-target tempo weaving",
    sparkTrigger: "6 on a Heart Die when attacking, feinting, or parrying with paired/light weapons vs. one target",
    offGridVerb: "Concealed Draw / Duelist's Eye",
    gridPayoff: "Weave & Expose",
    ranks: {
      1: "Off-Hand Feint, Hidden-Edge Parley",
      2: "Cross-Guard Parry, Quick-Step",
      3: "Twin-Weave (Blends: Bladework -> Mirror-Flurry; Thievery -> Alley-Fang)",
      4: "Riposte Ladder",
      5: "Unanswered Tempo",
    },
  },
  {
    id: "thievery",
    name: "Thievery / Lock-Craft",
    family: "Subterfuge & Civic",
    traits: ["STEALTH", "UTILITY", "CHASSIS"],
    domain: "Locks, latches, traps/mechanisms, sleight of hand, silent ingress, contraband stashes",
    sparkTrigger: "6 on a Heart Die picking locks, disarming mechanisms, slipping caches, or moving unseen",
    offGridVerb: "Bypass & Pocket",
    gridPayoff: "Saboteur's Touch",
    ranks: {
      1: "Pick & Tumbler, Light Fingers",
      2: "Silent Hinge, Hair-Trigger Disarm",
      3: "False Bottom (Blends: Snarewright -> Trip-Lock; Twin-Fang -> Alley-Fang)",
      4: "Ghost-Chassis (Resistance: Snare/Pin)",
      5: "Master Key",
    },
  },
  {
    id: "speechcraft",
    name: "Speechcraft / Parley",
    family: "Subterfuge & Civic",
    traits: ["SOCIAL", "CIVIC", "CHASSIS"],
    domain: "Bargaining, faction mediation, rumor verification, crowd de-escalation, Charter leverage",
    sparkTrigger: "6 on a Heart Die mediating factions, negotiating barter, calming crowds, or uncovering lies",
    offGridVerb: "Read the Room & Broker",
    gridPayoff: "Hearth-Voice",
    ranks: {
      1: "Straight Bargain, Soften the Threshold",
      2: "Cross-Examine, Steady Call",
      3: "Two-Way Ledger (Blends: Hearth-Keeper -> Council-Fire; Ward-Lore -> Oath-Binder)",
      4: "Iron-Nerve Chassis (Resistance: Fear/Panic/Strain)",
      5: "Voice of the Hearth",
    },
  },
  {
    id: "lore-fieldcraft",
    name: "Lore & Fieldcraft",
    family: "Subterfuge & Civic",
    traits: ["EXPLORATION", "KNOWLEDGE", "CHASSIS"],
    domain: "Ruins, ecology, monster taxonomy, legal/guild charters, cartography, rumor verification",
    sparkTrigger: "6 on a Heart Die inspecting signs, translating records, identifying ecology, or mapping terrain",
    offGridVerb: "Chart & Verify",
    gridPayoff: "Field-Read",
    ranks: {
      1: "Track & Taxonomy, Charter-Literate",
      2: "Safe-Lane Survey, Weather-Wise",
      3: "Anatomy Call (Blends: Hawkeye -> Scholar's Eye; Bone-Smith -> Catalog-Cut)",
      4: "Hardened Traveller (Resistance: Exposure/Cold/Rot)",
      5: "Living Almanac",
    },
  },
];

export const BLEND_MATRIX = [
  { pair: ["Bladework", "Shield-Craft"], blend: "Threshold Bastion" },
  { pair: ["Bladework", "Apothecary"], blend: "Venom-Edge" },
  { pair: ["Bladework", "Twin-Fang"], blend: "Mirror-Flurry" },
  { pair: ["Polearm", "Shield-Craft"], blend: "Hedge-Wall" },
  { pair: ["Polearm", "Snarewright"], blend: "Harpoon-Line" },
  { pair: ["Polearm", "Torch-Bearer"], blend: "Pike-and-Flare" },
  { pair: ["Shield-Craft", "Ward-Lore"], blend: "Ward-Bulwark" },
  { pair: ["Shield-Craft", "Hearth-Keeper"], blend: "Oath-Shield" },
  { pair: ["Felling", "Hawkeye"], blend: "Executioner's Sight" },
  { pair: ["Felling", "Bone-Smith"], blend: "Bone-Cleaver" },
  { pair: ["Felling", "Rite-Weaving"], blend: "Blood-Oath Cut" },
  { pair: ["Piercing Wind", "Hawkeye"], blend: "Distilled Sight" },
  { pair: ["Piercing Wind", "Torch-Bearer"], blend: "Cinder-Shaft" },
  { pair: ["Piercing Wind", "Rite-Weaving"], blend: "Rite-Arrow" },
  { pair: ["Snarewright", "Apothecary"], blend: "Pitch-Gin" },
  { pair: ["Snarewright", "Rite-Weaving"], blend: "Mire-Snare" },
  { pair: ["Snarewright", "Thievery"], blend: "Trip-Lock" },
  { pair: ["Hawkeye", "Rite-Weaving"], blend: "Omen-Glass" },
  { pair: ["Hawkeye", "Lore & Fieldcraft"], blend: "Scholar's Eye" },
  { pair: ["Torch-Bearer", "Rite-Weaving"], blend: "Hearth-Coal" },
  { pair: ["Apothecary", "Rite-Weaving"], blend: "Distilled Casting" },
  { pair: ["Ward-Lore", "Hearth-Keeper"], blend: "Hearth-Vow" },
  { pair: ["Ward-Lore", "Speechcraft"], blend: "Oath-Binder" },
  { pair: ["Bone-Smith", "Hearth-Keeper"], blend: "Kiln-Rivet" },
  { pair: ["Bone-Smith", "Rite-Weaving"], blend: "Ossuary-Rite" },
  { pair: ["Bone-Smith", "Lore & Fieldcraft"], blend: "Catalog-Cut" },
  { pair: ["Hearth-Keeper", "Rite-Weaving"], blend: "Ember-Tithe" },
  { pair: ["Hearth-Keeper", "Speechcraft"], blend: "Council-Fire" },
  { pair: ["Twin-Fang", "Thievery"], blend: "Alley-Fang" },
];

export const COMBOS = {
  rule: "One combo window per exchange; no free extra attacks; respect Minimum Tempo Floor.",
  dueling: ["Weave & Expose", "Riposte Ladder", "Pinning Tempo"],
  heavyMultiTarget: ["Cleaving Momentum", "Sundering Sweep", "Line-Breaker Surge"],
};

export const RITE_WEAVING = {
  roots: ["Cinder", "Gloom", "Bind"],
  modifiers: ["Shape", "Damage/State", "Effect", "Linger"],
  riskCost: "+1 per modifier paid via Strain, Heart Dice, Cycle/Visibility, or Parts/Dregs (Distilled Casting)",
  backlash: "Strain, Durability wear, or a folk-horror omen",
};

export const EQUIPMENT = {
  startingPackages: [
    "Apothecary / Field Medic (Bram)",
    "Bow-Hunter / Scout (Nock)",
    "Line-Breaker / Warden (Marta)",
    "Rite-Weaver / Hedge-Mage (Optional)",
  ],
  weapons: [
    { name: "Long Blade", durability: 3, traits: ["BLADEWORK", "HEAVY"] },
    { name: "Shortbow", durability: 3, traits: ["PIERCING WIND"] },
    { name: "Hatchet", durability: 2, traits: ["LIGHT", "TOOL"] },
    { name: "Paired Daggers / Main-Gauche", durability: 2, traits: ["TWIN-FANG", "LIGHT"] },
    { name: "Spear / Billhook", durability: 3, traits: ["POLEARM"] },
    { name: "Great-Axe / Maul", durability: 4, traits: ["FELLING", "HEAVY"] },
  ],
  shieldsAndFoci: [
    { name: "Buckler", durability: 2, traits: ["SHIELD"] },
    { name: "Kite / Standard Shield", durability: 3, traits: ["SHIELD"] },
    { name: "Barricade Shield", durability: 4, traits: ["SHIELD"] },
    { name: "Physical Focus", durability: 2, traits: ["FOCUS"] },
  ],
  modifiers: ["Cinder-Tipped", "Weighted", "Whip-Spined", "Quick-Draw", "Bitter-Vial"],
  traps: ["Trip-Line / Snare", "Logging-Chain Pit", "Pitch-Gin (Blend)"],
  coatingsAndRemedies: ["Pitch-Smoke / Resin Bundle", "Blade Oil", "Field Poultice", "Hearth Broth"],
  dregs: ["Cracked Gland / Tainted Grease", "Split Quill / Bone-Grit", "Fouled Pitch / Marrow"],
};

export const SETTLEMENTS = {
  fireRadius: [
    { radius: 0, name: "Smothered", note: "No departure Cycle insulation; harsher Scars & backlash" },
    { radius: 1, name: "Candle-Ring", note: "Default hamlet; Basic Charter; unmounted parts can spoil" },
    { radius: 2, name: "Banked Hearth", note: "Safe volatile storage; unlocks Beasts-Craft Charters" },
    { radius: 3, name: "Beacon", note: "Adjacent Cycle suppression; unlocks Masterwork Charters" },
  ],
  charters: [
    { rank: 1, name: "Basic", gate: "Radius 1+" },
    { rank: 2, name: "Beasts-Craft", gate: "Radius 2+" },
    { rank: 3, name: "Masterwork", gate: "Radius 3" },
  ],
  scarCap: 2,
};

export const MONSTERS = [
  {
    id: "cinder-maw",
    name: "Cinder-Maw",
    partA: {
      sensors: "Tremorsense (Precise 0-3 tiles / Imprecise 4-8 tiles)",
      footprint: "2x2 Rim (tails/tendrils do not block; use Telegraph markers)",
      pits: "3 pre-set at start; +1-2 via 1-beat end-of-round Cracking telegraph",
    },
    partB: {
      note: "Keep Combat Card toggles hidden until revealed at the table.",
    },
  },
];

export const TRAITS = [
  "COMBAT",
  "COMBO",
  "STEALTH",
  "UTILITY",
  "CHASSIS",
  "SOCIAL",
  "CIVIC",
  "EXPLORATION",
  "KNOWLEDGE",
  "WEAPON",
  "SHIELD",
  "FOCUS",
  "TRAP",
  "RIG",
  "COATING",
  "REMEDY",
  "DREG",
];