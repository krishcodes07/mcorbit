export interface GameModeConfig {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  accentColor: string;
  image: string;
  imageAlt: string;
  aspectLabel: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  alt: string;
  spanClass: string;
  isPlaceholderRender: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface JoinStep {
  step: string;
  title: string;
  description: string;
  detail?: string;
}

export const SERVER_CONFIG = {
  name: "MCOrbit SMP",
  shortName: "MCOrbit",
  conceptLine: "MCOrbit — A World Beyond Ordinary.",
  domain: "mcorbit.bond",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://mcorbit.bond",
  ip: process.env.NEXT_PUBLIC_MC_SERVER_IP || "mcorbit.play.hosting",
  port: Number(process.env.MC_SERVER_PORT || 25565),
  discordUrl: "https://discord.gg/zuzF2N5Fmr",
  discordHandle: "discord.gg/zuzF2N5Fmr",
  game: "Minecraft: Java Edition",
  supportedVersionsFallback: "Java Edition (see live version)",
  bedrockConfirmed: false,
  bedrockNote:
    "Bedrock Edition compatibility is not confirmed on this page. Check the MCOrbit Discord for current crossplay details before connecting from console or mobile.",
  description:
    "Build your legacy, challenge your rivals and explore a world shaped by its community. Your next Minecraft adventure begins here.",
  disclaimer:
    "MCOrbit SMP is an independent community server and is not affiliated with, endorsed by, or associated with Mojang Studios or Microsoft.",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/#top" },
  { label: "Game Modes", href: "/#modes" },
  { label: "How to Join", href: "/#join" },
  { label: "Rules", href: "/rules" },
  { label: "Discord", href: SERVER_CONFIG.discordUrl, external: true },
] as const;

export const GAME_MODES: GameModeConfig[] = [
  {
    id: "survival",
    slug: "survival",
    name: "Survival",
    tagline: "Open-world progression shaped by players",
    description:
      "Explore, gather resources, build incredible bases, trade with players and create your own adventure.",
    highlights: [
      "Long-term player-built settlements and shared towns",
      "Resource gathering, trading, and cooperative builds",
      "Community-driven world exploration and seasonal events",
    ],
    accentColor: "#8BE04E",
    image: "/images/mode-survival.jpg",
    imageAlt:
      "MCOrbit Survival conceptual render showing a riverside spruce and stone settlement surrounded by misty pine peaks",
    aspectLabel: "Open World",
  },
  {
    id: "lifesteal",
    slug: "lifesteal",
    name: "Lifesteal",
    tagline: "High-stakes PvP where every heart counts",
    description:
      "Fight opponents, gain hearts and survive in a competitive multiplayer environment.",
    highlights: [
      "Eliminate rivals to claim an extra heart for your bar",
      "Calculated risk, alliances, and base defense",
      "Competitive multiplayer encounters with real stakes",
    ],
    accentColor: "#E06D4E",
    image: "/images/mode-lifesteal.jpg",
    imageAlt:
      "MCOrbit Lifesteal conceptual render showing a basalt fortress bridge lit by molten embers and torches",
    aspectLabel: "Competitive PvP",
  },
  {
    id: "oneblock",
    slug: "oneblock",
    name: "OneBlock",
    tagline: "Everything begins from a single block",
    description:
      "Start from a single block and build your world as you progress.",
    highlights: [
      "Mine the origin block to unlock expanding resource phases",
      "Transform empty sky into farms, storage halls, and bridges",
      "Solo or friend-assisted island progression",
    ],
    accentColor: "#D6F5A3",
    image: "/images/mode-oneblock.jpg",
    imageAlt:
      "MCOrbit OneBlock conceptual render showing a floating starter island suspended high above sunlit clouds",
    aspectLabel: "Sky Progression",
  },
  {
    id: "parkour",
    slug: "parkour",
    name: "Parkour",
    tagline: "Precision movement across sky-high trials",
    description:
      "Challenge your movement skills, overcome obstacles and complete exciting courses.",
    highlights: [
      "Technical jumps, momentum chains, and vertical climbs",
      "Checkpoints built for smooth retries and mastery",
      "Compete with friends for clean, consistent clears",
    ],
    accentColor: "#8BE04E",
    image: "/images/mode-parkour.jpg",
    imageAlt:
      "MCOrbit Parkour conceptual render showing suspended stone and emerald stepping platforms winding through golden clouds",
    aspectLabel: "Movement Trials",
  },
];

export const WHY_PILLARS = [
  {
    index: "01",
    title: "Multiple Ways to Play",
    body: "Switch effortlessly between laid-back Survival building, high-stakes Lifesteal PvP, methodical OneBlock progression, and skill-based Parkour courses under one address.",
  },
  {
    index: "02",
    title: "Community-Driven Multiplayer",
    body: "MCOrbit is built around players who actually stay—forming towns, trading resources, teaming up for challenges, and shaping the server culture together.",
  },
  {
    index: "03",
    title: "Competitive Challenges",
    body: "Test your combat instincts in Lifesteal or refine your timing across Parkour runs without leaving the main MCOrbit network.",
  },
  {
    index: "04",
    title: "Creative Building & Exploration",
    body: "From humble starter shelters and OneBlock platforms to ambitious Survival landmarks, the world rewards builders who take pride in their craft.",
  },
  {
    index: "05",
    title: "Community Events",
    body: "Join server-wide gatherings, seasonal activities, and Discord-coordinated adventures announced directly to the community.",
  },
  {
    index: "06",
    title: "Play Together With Friends",
    body: "Share the single server address with your squad, hop into multiplayer in seconds, and coordinate sessions via the MCOrbit Discord.",
  },
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "lobby",
    title: "Server Lobby",
    category: "Hub & Spawn",
    description:
      "Conceptual render of the central MCOrbit gateway where players branch out into Survival, Lifesteal, OneBlock, and Parkour.",
    image: "/images/gallery-lobby.jpg",
    alt: "MCOrbit Server Lobby conceptual artwork featuring darkstone arches and an emerald crystal courtyard",
    spanClass: "md:col-span-7 aspect-[16/10]",
    isPlaceholderRender: true,
  },
  {
    id: "builds",
    title: "Player Builds",
    category: "Survival Craft",
    description:
      "Conceptual render of alpine stone-and-timber player architecture overlooking pine valleys at dusk.",
    image: "/images/gallery-builds.jpg",
    alt: "Player-built stone and spruce observatory tower on a misty cliffside",
    spanClass: "md:col-span-5 aspect-[4/5] md:aspect-auto md:h-full",
    isPlaceholderRender: true,
  },
  {
    id: "survival-vista",
    title: "Survival Landscapes",
    category: "Exploration",
    description:
      "Conceptual render of riverfront outposts, wheat fields, and distant snowy ridges waiting to be settled.",
    image: "/images/mode-survival.jpg",
    alt: "Misty pine valley and riverside survival settlement at dusk",
    spanClass: "md:col-span-4 aspect-[4/3]",
    isPlaceholderRender: true,
  },
  {
    id: "lifesteal-arena",
    title: "Lifesteal Adventures",
    category: "Competitive",
    description:
      "Conceptual render of basalt battlements and torchlit bridges built for tense PvP encounters.",
    image: "/images/mode-lifesteal.jpg",
    alt: "Obsidian and basalt fortress bridge lit by torches and molten embers",
    spanClass: "md:col-span-4 aspect-[4/3]",
    isPlaceholderRender: true,
  },
  {
    id: "parkour-sky",
    title: "Parkour Courses",
    category: "Movement",
    description:
      "Conceptual render of suspended stone-brick and emerald course segments rising above the clouds.",
    image: "/images/mode-parkour.jpg",
    alt: "Floating voxel parkour platforms suspended high in golden-hour clouds",
    spanClass: "md:col-span-4 aspect-[4/3]",
    isPlaceholderRender: true,
  },
  {
    id: "community-night",
    title: "Community Moments",
    category: "Gatherings",
    description:
      "Conceptual render of players meeting around lantern-lit forest campfires and market stalls between adventures.",
    image: "/images/gallery-community.jpg",
    alt: "Lantern-lit forest campfire and amphitheater gathering area at night",
    spanClass: "md:col-span-12 aspect-[21/9]",
    isPlaceholderRender: true,
  },
];

export const JOIN_STEPS: JoinStep[] = [
  {
    step: "01",
    title: "Launch Minecraft",
    description:
      "Open Minecraft: Java Edition from your official launcher. Check the live status bar above for the currently detected server version.",
    detail: "Java Edition",
  },
  {
    step: "02",
    title: "Open Multiplayer",
    description:
      "From the main title screen, click Multiplayer and select Add Server (or Direct Connection for a quick jump).",
    detail: "Main Menu -> Multiplayer",
  },
  {
    step: "03",
    title: "Enter Server Address",
    description:
      "Set the server name to MCOrbit SMP and paste the official IP address into the Server Address field.",
    detail: "mcorbit.play.hosting",
  },
  {
    step: "04",
    title: "Connect & Begin",
    description:
      "Save the entry, select MCOrbit SMP from your server list, and click Join Server to enter the lobby.",
    detail: "Ready to Play",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "how-to-join",
    question: "How do I join MCOrbit?",
    answer:
      "Open Minecraft: Java Edition, go to Multiplayer, click Add Server, and enter mcorbit.play.hosting as the Server Address. Save and join to enter the MCOrbit lobby.",
  },
  {
    id: "versions",
    question: "Which Minecraft versions are supported?",
    answer:
      "MCOrbit currently reports its active Java Edition version directly through our live status tracker (for example Paper 1.21.11 when online). Check the live status bar at the top of the page or ask in Discord if you need compatibility help.",
  },
  {
    id: "game-modes",
    question: "What game modes are available?",
    answer:
      "MCOrbit features four core experiences: Survival for open-world building and trading, Lifesteal for competitive heart-stealing PvP, OneBlock for sky-island progression from a single block, and Parkour for movement challenges.",
  },
  {
    id: "free-to-play",
    question: "Is MCOrbit free to play?",
    answer:
      "Yes, joining and playing on MCOrbit is free once you own a valid copy of Minecraft. For details on any optional community perks or events, check the official MCOrbit Discord.",
  },
  {
    id: "bedrock",
    question: "Does MCOrbit support Bedrock Edition?",
    answer:
      "Bedrock Edition / Geyser crossplay support is not currently confirmed on the website. Please join our Discord community at discord.gg/zuzF2N5Fmr to confirm whether Bedrock connections are enabled and get the latest connection port if supported.",
  },
  {
    id: "support",
    question: "Where can I report a player or get help?",
    answer:
      "If you encounter rule-breakers, bugs, or connection issues, join the official MCOrbit Discord (discord.gg/zuzF2N5Fmr) and reach out to the staff team through the support or reporting channels.",
  },
];

export const SERVER_RULES = [
  {
    code: "R-01",
    title: "Respect Every Player",
    summary:
      "Harassment, hate speech, discrimination, doxxing, or sustained toxicity in chat or Discord is strictly prohibited.",
  },
  {
    code: "R-02",
    title: "Fair Play & Zero Unfair Modifications",
    summary:
      "Hacked clients, X-ray resource packs, auto-clickers, kill-aura, flight exploits, and gameplay-altering macros are not allowed. Cosmetic and performance mods (like Optifine/Sodium) are fine unless staff advise otherwise.",
  },
  {
    code: "R-03",
    title: "Respect Mode-Specific Boundaries",
    summary:
      "Competitive PvP and raiding belong in Lifesteal and designated arenas. Follow Survival land-claim, griefing, and trading etiquette posted in-game and on Discord.",
  },
  {
    code: "R-04",
    title: "No Exploits, Duping, or Lag Machines",
    summary:
      "Intentionally duplicating items, abusing server glitches, or building redstone lag contraptions hurts everyone's experience. Report bugs to staff on Discord instead of exploiting them.",
  },
  {
    code: "R-05",
    title: "Keep Chat Clean & Safe",
    summary:
      "Avoid spam, unapproved advertising of other servers, scamming, or sharing malicious links.",
  },
  {
    code: "R-06",
    title: "Staff Decisions & Appeals",
    summary:
      "If you witness a violation or believe a moderation action needs review, open a ticket in the official MCOrbit Discord with screenshots or clips when possible.",
  },
] as const;
