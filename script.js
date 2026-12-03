(() => {
  'use strict';

  /* ---------------------------------------------------------
     1. ZERO-TO-HERO 150-STAGE GAME CURRICULUM + 15 KINGDOMS
  --------------------------------------------------------- */
  const KINGDOMS = [
    {
      id: 1,
      name: "Kingdom I: Home Row Forest",
      subtitle: "Anchor your fingers on A S D F & J K L ;",
      badgeClass: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
      skyTop: "#064e3b",
      skyBottom: "#0f172a",
      groundColor: "#14532d",
      accentColor: "#34d399"
    },
    {
      id: 2,
      name: "Kingdom II: Top Row Sky Peaks",
      subtitle: "Soar upward to Q W E R T Y U I O P",
      badgeClass: "bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30",
      skyTop: "#0c4a6e",
      skyBottom: "#0f172a",
      groundColor: "#1e3a8a",
      accentColor: "#38bdf8"
    },
    {
      id: 3,
      name: "Kingdom III: Bottom Row Crystal Caves",
      subtitle: "Dive deep into Z X C V B N M & punctuation",
      badgeClass: "bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30",
      skyTop: "#4c1d95",
      skyBottom: "#090d16",
      groundColor: "#312e81",
      accentColor: "#c084fc"
    },
    {
      id: 4,
      name: "Kingdom IV: Whispering Wind Meadows",
      subtitle: "Smooth rhythm across everyday short words",
      badgeClass: "bg-teal-500/15 text-teal-600 dark:text-teal-400 border-teal-500/30",
      skyTop: "#115e59",
      skyBottom: "#0f172a",
      groundColor: "#134e4a",
      accentColor: "#2dd4bf"
    },
    {
      id: 5,
      name: "Kingdom V: Sunlit Canyon Bridges",
      subtitle: "Left & right hand coordination without pauses",
      badgeClass: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
      skyTop: "#78350f",
      skyBottom: "#0f172a",
      groundColor: "#451a03",
      accentColor: "#fbbf24"
    },
    {
      id: 6,
      name: "Kingdom VI: Shadow Spire Keep",
      subtitle: "Master Shift capitalization & clean punctuation",
      badgeClass: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30",
      skyTop: "#312e81",
      skyBottom: "#070b14",
      groundColor: "#1e1b4b",
      accentColor: "#818cf8"
    },
    {
      id: 7,
      name: "Kingdom VII: Runic Number Vaults",
      subtitle: "Digits 0–9 and essential symbols in action",
      badgeClass: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border-cyan-500/30",
      skyTop: "#155e75",
      skyBottom: "#070b14",
      groundColor: "#164e63",
      accentColor: "#22d3ee"
    },
    {
      id: 8,
      name: "Kingdom VIII: Frostbite Glacier Ridge",
      subtitle: "Sustained accuracy under rising speed pressure",
      badgeClass: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
      skyTop: "#1e3a8a",
      skyBottom: "#060a14",
      groundColor: "#172554",
      accentColor: "#60a5fa"
    },
    {
      id: 9,
      name: "Kingdom IX: Volcanic Ember Forge",
      subtitle: "High-combo phrases, quotes & rapid transitions",
      badgeClass: "bg-orange-500/15 text-orange-600 dark:text-orange-400 border-orange-500/30",
      skyTop: "#7c2d12",
      skyBottom: "#09090b",
      groundColor: "#431407",
      accentColor: "#fb923c"
    },
    {
      id: 10,
      name: "Kingdom X: Cyber Dragon Citadel",
      subtitle: "Grandmaster speed gauntlets & final boss arena",
      badgeClass: "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30",
      skyTop: "#450a0a",
      skyBottom: "#070b14",
      groundColor: "#1e1b4b",
      accentColor: "#fb7185"
    },
    {
      id: 11,
      name: "Kingdom XI: Astral Starlight Harbor",
      subtitle: "Constellation drills & steady dual-hand arcs",
      badgeClass: "bg-violet-500/15 text-violet-600 dark:text-violet-400 border-violet-500/30",
      skyTop: "#2e1065",
      skyBottom: "#070b14",
      groundColor: "#1e1b4b",
      accentColor: "#a78bfa"
    },
    {
      id: 12,
      name: "Kingdom XII: Emerald Jungle Sanctum",
      subtitle: "Precision bursts through dense word vines",
      badgeClass: "bg-lime-500/15 text-lime-600 dark:text-lime-400 border-lime-500/30",
      skyTop: "#1a2e05",
      skyBottom: "#070b14",
      groundColor: "#365314",
      accentColor: "#a3e635"
    },
    {
      id: 13,
      name: "Kingdom XIII: Crimson Sand Dunes",
      subtitle: "Endurance rhythm & clean error recovery",
      badgeClass: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
      skyTop: "#713f12",
      skyBottom: "#090d16",
      groundColor: "#422006",
      accentColor: "#facc15"
    },
    {
      id: 14,
      name: "Kingdom XIV: Obsidian Chrono Tower",
      subtitle: "High-speed accuracy runs & symbol precision",
      badgeClass: "bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-400 border-fuchsia-500/30",
      skyTop: "#4a044e",
      skyBottom: "#070b14",
      groundColor: "#2e1065",
      accentColor: "#e879f9"
    },
    {
      id: 15,
      name: "Kingdom XV: Infinity Mythic Summit",
      subtitle: "Ultimate typing mastery & supreme boss trials",
      badgeClass: "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30",
      skyTop: "#4c0519",
      skyBottom: "#05070f",
      groundColor: "#1e1b4b",
      accentColor: "#f43f5e"
    }
  ];

  const BASE_STAGES = [
    {
      id: 1,
      kingdomId: 1,
      isBoss: false,
      bossName: null,
      title: "Anchor Keys: F & J",
      keys: "F, J, Space",
      tip: "Place your Left Index on F and Right Index on J. Feel the bumps without looking!",
      minAcc: 85,
      targetWpm: 12,
      texts: [
        "fff jjj fjf jfj ff jj fj jf fff jjj fjf jfj",
        "fj jf ff jj fjf jfj fff jjj fj jf ff jj fjf"
      ]
    },
    {
      id: 2,
      kingdomId: 1,
      isBoss: false,
      bossName: null,
      title: "Left Grove: A S D F",
      keys: "A, S, D, F",
      tip: "Keep your left fingers resting on A (pinky), S (ring), D (middle), F (index).",
      minAcc: 85,
      targetWpm: 15,
      texts: [
        "asdf fdsa aass ddff asdf fdsa sad fad dad add",
        "dad sad fad asdf fdsa fads dads adds sad fad"
      ]
    },
    {
      id: 3,
      kingdomId: 1,
      isBoss: false,
      bossName: null,
      title: "Right Grove: J K L ;",
      keys: "J, K, L, ;",
      tip: "Rest right fingers on J (index), K (middle), L (ring), ; (pinky).",
      minAcc: 85,
      targetWpm: 16,
      texts: [
        "jkl; ;lkj jjkk ll;; jkl; ;lkj all fall lass",
        "ask all; fall lass; jkl; ;lkj all asks fall;"
      ]
    },
    {
      id: 4,
      kingdomId: 1,
      isBoss: false,
      bossName: null,
      title: "Forest Gate: G & H Reach",
      keys: "A S D F G H J K L ;",
      tip: "Reach slightly inward with your index fingers for G and H, then return to F and J.",
      minAcc: 88,
      targetWpm: 18,
      texts: [
        "fgf jhj asdfg hjkl; glad half hall dash flash",
        "a glad lad had a half glass; dad has a salad;"
      ]
    },
    {
      id: 5,
      kingdomId: 1,
      isBoss: false,
      bossName: null,
      title: "Home Row Cadence",
      keys: "Full Home Row",
      tip: "Keep a calm, steady beat across both hands without pausing between words.",
      minAcc: 88,
      targetWpm: 19,
      texts: [
        "ask a lad; dad had a salad; flash a glad flask",
        "gala hall; half a glass; fall back; ask dad;"
      ]
    },
    {
      id: 6,
      kingdomId: 2,
      isBoss: false,
      bossName: null,
      title: "Cloud Ascent: E & I",
      keys: "E, I + Home Row",
      tip: "Reach up from D to E and K to I, then snap back to the home row.",
      minAcc: 88,
      targetWpm: 20,
      texts: [
        "ded kik die lie side ride like fire idle seed",
        "she likes like ideas; fine side; five wide lakes"
      ]
    },
    {
      id: 7,
      kingdomId: 2,
      isBoss: false,
      bossName: null,
      title: "Windward Reach: R & U",
      keys: "R, U + E, I",
      tip: "Use your index fingers for R (left) and U (right) smoothly.",
      minAcc: 88,
      targetWpm: 21,
      texts: [
        "frf juj true rule sure rude dust rust use user",
        "true rules use sure fires; her red kite is due"
      ]
    },
    {
      id: 8,
      kingdomId: 2,
      isBoss: false,
      bossName: null,
      title: "Skyward Span: T & Y",
      keys: "T, Y + Top Row",
      tip: "Stretch gently with index fingers to T and Y without moving your whole hand.",
      minAcc: 89,
      targetWpm: 22,
      texts: [
        "ftf jyj try tiny tidyittyittyityityityityityity",
        "tiny tides try their luck; write your true story"
      ]
    },
    {
      id: 9,
      kingdomId: 2,
      isBoss: false,
      bossName: null,
      title: "Peak Horizon: Q, W, O, P",
      keys: "Q, W, O, P",
      tip: "Pinky and ring fingers handle Q, W, O, and P with light, quick taps.",
      minAcc: 90,
      targetWpm: 24,
      texts: [
        "qaq wsx olk p;/ quit work open poor poet power",
        "quiet poets write proper words to open power"
      ]
    },
    {
      id: 10,
      kingdomId: 2,
      isBoss: true,
      bossName: "🐉 Cyber Dragon Ignis",
      title: "BOSS: Cyber Dragon Ignis",
      keys: "Full Letters & Punctuation",
      tip: "Unleash combo strikes to defeat the Cyber Dragon and conquer the realm!",
      minAcc: 90,
      targetWpm: 26,
      texts: [
        "True touch typing mastery happens when your thoughts flow directly onto the screen without hesitation or looking down at the keys.",
        "Victory belongs to the calm and precise! Strike every letter true and vanquish the dragon."
      ]
    }
  ];

  const BOSS_NAMES = [
    "🌿 Root Guardian",
    "🦅 Storm Griffin",
    "💎 Crystal Golem",
    "🌪️ Gale Wyvern",
    "🌉 Canyon Titan",
    "🏰 Spire Phantom",
    "🔢 Cipher Hydra",
    "❄️ Glacier Colossus",
    "🔥 Magma Behemoth",
    "🐉 Cyber Dragon Ignis"
  ];

  const GAME_MODEL_CHALLENGES = [
    "⚔️ GAME MODEL STAGE 5: Strike true with combo rhythm and defeat the Guardian!",
    "⚡ GAME MODEL STAGE 10: Boss Showdown! Keep accuracy high to shatter enemy armor!",
    "🔥 GAME MODEL STAGE 15: Arcade Gauntlet! Chain combos for massive score bursts!",
    "🛡️ GAME MODEL STAGE 20: Final Realm Clash! Every clean keystroke powers your blade!"
  ];

  const EXTRA_DRILL_POOLS = [
    "steady rhythm builds lasting speed across every single line",
    "keep your fingers light and return to the home row keys",
    "precision unlocks higher combos and stronger strikes in battle",
    "type without looking down and trust your muscle memory",
    "smooth transitions between hands keep your streak alive",
    "focus on clean accuracy first and faster words will follow"
  ];

  const COMMON_WORDS = [
    "the", "be", "to", "of", "and", "a", "in", "that", "have", "it",
    "for", "not", "on", "with", "he", "as", "you", "do", "at", "this",
    "but", "his", "by", "from", "they", "we", "say", "her", "she", "or",
    "an", "will", "my", "one", "all", "would", "there", "their", "what", "so",
    "up", "out", "if", "about", "who", "get", "which", "go", "me", "when",
    "make", "can", "like", "time", "no", "just", "him", "know", "take", "people",
    "into", "year", "your", "good", "some", "could", "them", "see", "other", "than",
    "then", "now", "look", "only", "come", "its", "over", "think", "also", "back",
    "after", "use", "two", "how", "our", "work", "first", "well", "way", "even",
    "new", "want", "because", "any", "these", "give", "day", "most", "us", "learn"
  ];

  function buildHundredLevels() {
    const list = [];
    for (let stageNum = 1; stageNum <= 150; stageNum++) {
      const kingdomIndex = Math.floor((stageNum - 1) / 10);
      const kingdom = KINGDOMS[kingdomIndex % KINGDOMS.length];
      const isBoss = stageNum % 5 === 0;
      const gameModelIndex = Math.floor(stageNum / 5) - 1;
      const bossLabel = BOSS_NAMES[gameModelIndex % BOSS_NAMES.length];
      const baseTemplate = BASE_STAGES[(stageNum - 1) % BASE_STAGES.length];

      if (stageNum <= 10 && !isBoss) {
        list.push({
          ...baseTemplate,
          id: stageNum,
          kingdomId: kingdom.id,
          isBoss: false,
          bossName: null
        });
        continue;
      }

      const tier = Math.ceil(stageNum / 10);
      const minAcc = Math.min(96, 85 + Math.floor(stageNum / 18));
      const targetWpm = Math.min(85, 14 + Math.round(stageNum * 0.45));

      let texts = [...baseTemplate.texts];
      if (isBoss) {
        const promptLine = GAME_MODEL_CHALLENGES[gameModelIndex % GAME_MODEL_CHALLENGES.length];
        const drillLine = EXTRA_DRILL_POOLS[stageNum % EXTRA_DRILL_POOLS.length];
        texts = [
          `${promptLine} ${drillLine.charAt(0).toUpperCase() + drillLine.slice(1)}.`,
          `Game Model Battle #${gameModelIndex + 1}: Keep your combo streak alive and defeat ${bossLabel}!`
        ];
      } else if (kingdom.id === 4) {
        texts = [generateWords(14), generateWords(16)];
      } else if (kingdom.id === 5) {
        texts = [
          "across the canyon bridge we travel with steady rhythm",
          "calm fingers guide every word smoothly across the screen"
        ];
      } else if (kingdom.id === 6) {
        texts = [
          "Captain Nova and Knight Aria Guard the Shadow Spire.",
          "Every Capital Letter Uses the Opposite Shift Key!"
        ];
      } else if (kingdom.id === 7) {
        texts = [
          "Vault #108 unlocks at 08:45 with 250 runes and 99% power!",
          "Order 42 gems for $19 each; total = 798 gold coins."
        ];
      } else if (kingdom.id === 8) {
        texts = [
          "Across frozen ridges, steady rhythm beats frantic haste every single time.",
          "Frost cannot slow a disciplined typist who trusts muscle memory."
        ];
      } else if (kingdom.id === 9) {
        texts = [
          "Forge bright sparks with rapid accuracy: 'Stay sharp, strike true!'",
          "Hot streaks reward precision; keep your combo alive through every line."
        ];
      } else if (kingdom.id === 10 || isBoss) {
        const pA = EXTRA_DRILL_POOLS[stageNum % EXTRA_DRILL_POOLS.length];
        const pB = EXTRA_DRILL_POOLS[(stageNum + 2) % EXTRA_DRILL_POOLS.length];
        texts = [
          `${pA.charAt(0).toUpperCase() + pA.slice(1)}. ${pB.charAt(0).toUpperCase() + pB.slice(1)}!`,
          `Stage ${stageNum} Challenge: Master speed, rhythm, and 90%+ accuracy to claim victory.`
        ];
      }

      list.push({
        id: stageNum,
        kingdomId: kingdom.id,
        isBoss,
        bossName: isBoss ? bossLabel : null,
        title: isBoss
          ? `🎮 GAME MODEL LV.${stageNum}: ${bossLabel}`
          : `Stage ${stageNum}: ${kingdom.name.split(': ')[1]} (Tier ${tier})`,
        keys: baseTemplate.keys,
        tip: isBoss
          ? `Game Model Stage every 5 levels! Build high combos to defeat ${bossLabel}!`
          : `Stage ${stageNum} of 150 — aim for ${minAcc}%+ accuracy and ${targetWpm}+ WPM.`,
        minAcc,
        targetWpm,
        texts
      });
    }
    return list;
  }

  const LEVELS = buildHundredLevels();

  /* ---------------------------------------------------------
     2. MISSIONS DEFINITIONS
  --------------------------------------------------------- */
  const DAILY_MISSION_TEMPLATES = [
    { id: 'd_sessions_3', title: 'Daily Quest Runner', desc: 'Complete 3 game stages or sessions today', target: 3, xp: 60, type: 'dailySessions' },
    { id: 'd_acc_95', title: 'Sharpshooter Strike', desc: 'Finish a stage with 95%+ accuracy', target: 1, xp: 75, type: 'dailyAcc95' },
    { id: 'd_chars_200', title: 'Spellcaster Volume', desc: 'Cast 200 accurate keystrokes today', target: 200, xp: 50, type: 'dailyChars' },
    { id: 'd_wpm_25', title: 'Turbo Dash', desc: 'Reach 25+ WPM in any stage today', target: 1, xp: 80, type: 'dailyWpm25' }
  ];

  const CAREER_MISSION_TEMPLATES = [
    { id: 'c_lv3', title: 'Root Guardian Slayer', desc: 'Unlock Stage 4 (Home Row Mastery)', target: 4, xp: 120, type: 'unlockedLevel' },
    { id: 'c_lv50', title: 'Half-Century Runner', desc: 'Unlock Stage 51 in the 150-Stage Quest', target: 51, xp: 250, type: 'unlockedLevel' },
    { id: 'c_lv150', title: 'Mythic Summit Vanquisher', desc: 'Complete all 150 Quest Stages', target: 150, xp: 1500, type: 'completedLevels' },
    { id: 'c_sessions_10', title: 'Veteran Adventurer', desc: 'Complete 10 total typing sessions', target: 10, xp: 150, type: 'totalSessions' },
    { id: 'c_wpm_40', title: 'Lightning Blade', desc: 'Achieve 40+ WPM in a session', target: 40, xp: 250, type: 'bestWpm' }
  ];

  const PARAGRAPHS = [
    "Touch typing is a skill built on muscle memory rather than visual searching. When your fingers rest naturally on the home row, every key on the board becomes a predictable reach away. Focus on steady rhythm and clean accuracy first, and speed will follow effortlessly.",
    "Good software design values clarity, responsiveness, and thoughtful defaults. A calm workspace free from unnecessary clutter allows the mind to enter deep focus, turning repetitive practice into measurable daily mastery.",
    "Across quiet mountain valleys, morning fog drifts slowly through tall pine forests before the sun warms the granite peaks. Travelers along the ridge pause to listen to distant streams winding toward the coast."
  ];

  const AVATARS = ['🚀', '🦊', '🦉', '🐼', '🦁', '⚡', '🎯', '🌟'];

  const KEYBOARD_LAYOUT = [
    [
      { code: 'Backquote', label: '`', shift: '~', finger: 'Left Pinky', fClass: 'finger-pinky' },
      { code: 'Digit1', label: '1', shift: '!', finger: 'Left Pinky', fClass: 'finger-pinky' },
      { code: 'Digit2', label: '2', shift: '@', finger: 'Left Ring', fClass: 'finger-ring' },
      { code: 'Digit3', label: '3', shift: '#', finger: 'Left Middle', fClass: 'finger-middle' },
      { code: 'Digit4', label: '4', shift: '$', finger: 'Left Index', fClass: 'finger-index' },
      { code: 'Digit5', label: '5', shift: '%', finger: 'Left Index', fClass: 'finger-index' },
      { code: 'Digit6', label: '6', shift: '^', finger: 'Right Index', fClass: 'finger-index' },
      { code: 'Digit7', label: '7', shift: '&', finger: 'Right Index', fClass: 'finger-index' },
      { code: 'Digit8', label: '8', shift: '*', finger: 'Right Middle', fClass: 'finger-middle' },
      { code: 'Digit9', label: '9', shift: '(', finger: 'Right Ring', fClass: 'finger-ring' },
      { code: 'Digit0', label: '0', shift: ')', finger: 'Right Pinky', fClass: 'finger-pinky' },
      { code: 'Minus', label: '-', shift: '_', finger: 'Right Pinky', fClass: 'finger-pinky' },
      { code: 'Equal', label: '=', shift: '+', finger: 'Right Pinky', fClass: 'finger-pinky' },
      { code: 'Backspace', label: '⌫', width: 'w-16 sm:w-20', finger: 'Right Pinky', fClass: 'finger-pinky' }
    ],
    [
      { code: 'Tab', label: 'Tab', width: 'w-14 sm:w-16', finger: 'Left Pinky', fClass: 'finger-pinky' },
      { code: 'KeyQ', label: 'q', shift: 'Q', finger: 'Left Pinky', fClass: 'finger-pinky' },
      { code: 'KeyW', label: 'w', shift: 'W', finger: 'Left Ring', fClass: 'finger-ring' },
      { code: 'KeyE', label: 'e', shift: 'E', finger: 'Left Middle', fClass: 'finger-middle' },
      { code: 'KeyR', label: 'r', shift: 'R', finger: 'Left Index', fClass: 'finger-index' },
      { code: 'KeyT', label: 't', shift: 'T', finger: 'Left Index', fClass: 'finger-index' },
      { code: 'KeyY', label: 'y', shift: 'Y', finger: 'Right Index', fClass: 'finger-index' },
      { code: 'KeyU', label: 'u', shift: 'U', finger: 'Right Index', fClass: 'finger-index' },
      { code: 'KeyI', label: 'i', shift: 'I', finger: 'Right Middle', fClass: 'finger-middle' },
      { code: 'KeyO', label: 'o', shift: 'O', finger: 'Right Ring', fClass: 'finger-ring' },
      { code: 'KeyP', label: 'p', shift: 'P', finger: 'Right Pinky', fClass: 'finger-pinky' },
      { code: 'BracketLeft', label: '[', shift: '{', finger: 'Right Pinky', fClass: 'finger-pinky' },
      { code: 'BracketRight', label: ']', shift: '}', finger: 'Right Pinky', fClass: 'finger-pinky' },
      { code: 'Backslash', label: '\\', shift: '|', width: 'w-12 sm:w-14', finger: 'Right Pinky', fClass: 'finger-pinky' }
    ],
    [
      { code: 'CapsLock', label: 'Caps', width: 'w-16 sm:w-20', finger: 'Left Pinky', fClass: 'finger-pinky' },
      { code: 'KeyA', label: 'a', shift: 'A', finger: 'Left Pinky', fClass: 'finger-pinky' },
      { code: 'KeyS', label: 's', shift: 'S', finger: 'Left Ring', fClass: 'finger-ring' },
      { code: 'KeyD', label: 'd', shift: 'D', finger: 'Left Middle', fClass: 'finger-middle' },
      { code: 'KeyF', label: 'f', shift: 'F', bump: true, finger: 'Left Index', fClass: 'finger-index' },
      { code: 'KeyG', label: 'g', shift: 'G', finger: 'Left Index', fClass: 'finger-index' },
      { code: 'KeyH', label: 'h', shift: 'H', finger: 'Right Index', fClass: 'finger-index' },
      { code: 'KeyJ', label: 'j', shift: 'J', bump: true, finger: 'Right Index', fClass: 'finger-index' },
      { code: 'KeyK', label: 'k', shift: 'K', finger: 'Right Middle', fClass: 'finger-middle' },
      { code: 'KeyL', label: 'l', shift: 'L', finger: 'Right Ring', fClass: 'finger-ring' },
      { code: 'Semicolon', label: ';', shift: ':', finger: 'Right Pinky', fClass: 'finger-pinky' },
      { code: 'Quote', label: "'", shift: '"', finger: 'Right Pinky', fClass: 'finger-pinky' },
      { code: 'Enter', label: 'Enter', width: 'w-20 sm:w-24', finger: 'Right Pinky', fClass: 'finger-pinky' }
    ],
    [
      { code: 'ShiftLeft', label: 'Shift', width: 'w-20 sm:w-24', finger: 'Left Pinky', fClass: 'finger-pinky' },
      { code: 'KeyZ', label: 'z', shift: 'Z', finger: 'Left Pinky', fClass: 'finger-pinky' },
      { code: 'KeyX', label: 'x', shift: 'X', finger: 'Left Ring', fClass: 'finger-ring' },
      { code: 'KeyC', label: 'c', shift: 'C', finger: 'Left Middle', fClass: 'finger-middle' },
      { code: 'KeyV', label: 'v', shift: 'V', finger: 'Left Index', fClass: 'finger-index' },
      { code: 'KeyB', label: 'b', shift: 'B', finger: 'Left Index', fClass: 'finger-index' },
      { code: 'KeyN', label: 'n', shift: 'N', finger: 'Right Index', fClass: 'finger-index' },
      { code: 'KeyM', label: 'm', shift: 'M', finger: 'Right Index', fClass: 'finger-index' },
      { code: 'Comma', label: ',', shift: '<', finger: 'Right Middle', fClass: 'finger-middle' },
      { code: 'Period', label: '.', shift: '>', finger: 'Right Ring', fClass: 'finger-ring' },
      { code: 'Slash', label: '/', shift: '?', finger: 'Right Pinky', fClass: 'finger-pinky' },
      { code: 'ShiftRight', label: 'Shift', width: 'w-20 sm:w-24', finger: 'Right Pinky', fClass: 'finger-pinky' }
    ],
    [
      { code: 'Space', label: 'Space', width: 'w-64 sm:w-96', finger: 'Either Thumb', fClass: 'finger-thumb' }
    ]
  ];

  /* ---------------------------------------------------------
     3. WEB AUDIO SYNTHESIZER
  --------------------------------------------------------- */
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.enabled = JSON.parse(localStorage.getItem('typeflow_sound') ?? 'true');
    }
    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    }
    playClick(isSpace = false) {
      if (!this.enabled) return;
      try {
        this.ensureContext();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(isSpace ? 140 : 230 + Math.random() * 30, now);
        osc.frequency.exponentialRampToValueAtTime(55, now + 0.032);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.038);
      } catch (e) {}
    }
    playError() {
      if (!this.enabled) return;
      try {
        this.ensureContext();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(135, now);
        osc.frequency.linearRampToValueAtTime(85, now + 0.09);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
      } catch (e) {}
    }
    playPowerBlast() {
      if (!this.enabled) return;
      try {
        this.ensureContext();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.18);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.24);
      } catch (e) {}
    }
    playSuccessFanfare() {
      if (!this.enabled) return;
      try {
        this.ensureContext();
        if (!this.ctx) return;
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
          const now = this.ctx.currentTime + idx * 0.075;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);
          gain.gain.setValueAtTime(0.11, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + 0.27);
        });
      } catch (e) {}
    }
  }

  const sound = new SoundEngine();

  /* ---------------------------------------------------------
     4. MULTI-USER ACCOUNT & PROGRESS STORAGE
  --------------------------------------------------------- */
  const STORAGE_USERS_KEY = 'typeflow_academy_users_v2';
  const STORAGE_ACTIVE_USER_KEY = 'typeflow_academy_active_user_v2';

  function getTodayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function createDefaultUser(username, avatar = '🚀', pin = '') {
    return {
      username,
      avatar,
      pin,
      xp: 0,
      unlockedLevel: 1,
      levelStars: {},
      streak: 1,
      lastActiveDate: getTodayKey(),
      dailyDate: getTodayKey(),
      dailyStats: {
        dailySessions: 0,
        dailyAcc95: 0,
        dailyChars: 0,
        dailyWpm25: 0
      },
      claimedMissions: [],
      history: []
    };
  }

  function loadAllUsers() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_USERS_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function saveAllUsers(usersObj) {
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(usersObj));
  }

  function ensureUserDailyReset(user) {
    const today = getTodayKey();
    if (user.dailyDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      user.streak = (user.lastActiveDate === yesterday) ? (user.streak || 1) + 1 : 1;
      user.dailyDate = today;
      user.lastActiveDate = today;
      user.dailyStats = {
        dailySessions: 0,
        dailyAcc95: 0,
        dailyChars: 0,
        dailyWpm25: 0
      };
      user.claimedMissions = (user.claimedMissions || []).filter(id => !id.startsWith('d_'));
    }
  }

  function renderAvatarPicker() {
    if (!els.avatarOptions) return;
    els.avatarOptions.innerHTML = '';

    AVATARS.forEach((av) => {
      const isSelected = state.selectedAvatar === av;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = av;
      btn.className = isSelected
        ? 'w-11 h-11 rounded-2xl text-xl bg-sky-500 text-white shadow-md ring-2 ring-sky-400 transition cursor-pointer'
        : 'w-11 h-11 rounded-2xl text-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer';
      btn.addEventListener('click', () => {
        state.selectedAvatar = av;
        renderAvatarPicker();
      });
      els.avatarOptions.appendChild(btn);
    });
  }

  function renderSavedProfiles() {
    if (!els.savedProfilesSection || !els.savedProfilesList) return;
    const usersObj = loadAllUsers();
    const profiles = Object.values(usersObj);

    if (profiles.length === 0) {
      els.savedProfilesSection.classList.add('hidden');
      els.savedProfilesList.innerHTML = '';
      return;
    }

    els.savedProfilesSection.classList.remove('hidden');
    els.savedProfilesList.innerHTML = '';

    profiles.forEach((u) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'w-full text-left p-3 rounded-2xl bg-slate-50 dark:bg-slate-850 hover:bg-sky-500/10 border border-slate-200 dark:border-slate-800 hover:border-sky-400 transition flex items-center justify-between gap-2 cursor-pointer';
      card.innerHTML = `
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="text-2xl leading-none">${escapeHtml(u.avatar || '🚀')}</span>
          <div class="min-w-0">
            <div class="text-sm font-bold text-slate-900 dark:text-white truncate">${escapeHtml(u.username)}</div>
            <div class="text-[11px] font-mono text-slate-500 dark:text-slate-400">Lv.${u.unlockedLevel || 1} • ${u.xp || 0} XP</div>
          </div>
        </div>
        <span class="text-xs font-bold text-sky-500">${u.pin ? '🔒' : '🔑'}</span>
      `;
      card.addEventListener('click', () => {
        setAuthTab('login');
        els.authUsername.value = u.username;
        els.authPin.value = '';
        els.authPin.focus();
        showAuthError(`Enter password / PIN for ${u.username} to open the account.`);
      });
      els.savedProfilesList.appendChild(card);
    });
  }

  /* ---------------------------------------------------------
     5. APPLICATION RUNTIME STATE
  --------------------------------------------------------- */
  const state = {
    currentUser: null,
    authTab: 'signup',
    selectedAvatar: AVATARS[0],
    activeView: 'practice',
    selectedKingdomFilter: 0,
    selectedPhaseFilter: 0,

    mode: 'level',
    currentLevelId: 1,
    goalType: 'time',
    timeLimit: 30,
    wordLimit: 25,
    customText: "Practice makes progress. Keep your eyes on the screen and let your fingers learn the rhythm of every key.",

    targetText: '',
    charStates: [],
    cursorIndex: 0,
    started: false,
    finished: false,
    startTime: null,
    timerInterval: null,
    elapsedSeconds: 0,

    totalKeystrokes: 0,
    correctKeystrokes: 0,
    mistakeCount: 0,
    keyMistakes: {},

    hearts: 3,
    maxHearts: 3,
    shields: 1,
    combo: 0,
    maxCombo: 0,
    score: 0,
    powerCharge: 0,
    bossHpPct: 100,
    heroProgress: 0,
    particles: [],
    projectiles: [],
    slashFlash: 0,
    bgScroll: 0,

    isFallingGameMode: false,
    fallingGameActive: false,
    fallingLetters: [],
    fallingLasers: [],
    fallingBlasted: 0,
    fallingWave: 1,
    fallingSpawnTimer: 0,
    fallingPool: 'asdfjkl;',

    showKeyboard: JSON.parse(localStorage.getItem('typeflow_show_kb') ?? 'true'),
    theme: localStorage.getItem('typeflow_theme') || 'dark'
  };

  /* ---------------------------------------------------------
     6. DOM REFERENCES
  --------------------------------------------------------- */
  const els = {
    html: document.documentElement,
    hiddenInput: document.getElementById('hidden-input'),

    authScreen: document.getElementById('auth-screen'),
    savedProfilesSection: document.getElementById('saved-profiles-section'),
    savedProfilesList: document.getElementById('saved-profiles-list'),
    tabSignup: document.getElementById('tab-signup'),
    tabLogin: document.getElementById('tab-login'),
    authForm: document.getElementById('auth-form'),
    authUsername: document.getElementById('auth-username'),
    avatarPickerGroup: document.getElementById('avatar-picker-group'),
    avatarOptions: document.getElementById('avatar-options'),
    authPin: document.getElementById('auth-pin'),
    authError: document.getElementById('auth-error'),
    authSubmitBtn: document.getElementById('auth-submit-btn'),
    btnGuestLogin: document.getElementById('btn-guest-login'),

    appShell: document.getElementById('app-shell'),
    navPractice: document.getElementById('nav-practice'),
    navLevels: document.getElementById('nav-levels'),
    navMissions: document.getElementById('nav-missions'),
    navLevelBadge: document.getElementById('nav-level-badge'),
    navMissionBadge: document.getElementById('nav-mission-badge'),

    headerAvatar: document.getElementById('header-avatar'),
    headerUsername: document.getElementById('header-username'),
    headerRank: document.getElementById('header-rank'),
    headerXpBar: document.getElementById('header-xp-bar'),
    headerXpText: document.getElementById('header-xp-text'),
    btnLogout: document.getElementById('btn-logout'),

    viewPractice: document.getElementById('view-practice'),
    viewLevels: document.getElementById('view-levels'),
    viewMissions: document.getElementById('view-missions'),

    modeBtns: document.querySelectorAll('.mode-btn'),
    levelQuickControls: document.getElementById('level-quick-controls'),
    btnPrevLevel: document.getElementById('btn-prev-level'),
    btnOpenLevelMap: document.getElementById('btn-open-level-map'),
    activeLevelNum: document.getElementById('active-level-num'),
    btnNextLevel: document.getElementById('btn-next-level'),
    standardOptions: document.getElementById('standard-options'),
    goalTypeBtns: document.querySelectorAll('.goaltype-btn'),
    goalValues: document.getElementById('goal-values'),
    btnEditCustom: document.getElementById('btn-edit-custom'),

    lessonCoachBanner: document.getElementById('lesson-coach-banner'),
    lessonBadge: document.getElementById('lesson-badge'),
    lessonTitle: document.getElementById('lesson-title'),
    lessonTip: document.getElementById('lesson-tip'),
    lessonGoalText: document.getElementById('lesson-goal-text'),

    hudHearts: document.getElementById('hud-hearts'),
    hudShieldPill: document.getElementById('hud-shield-pill'),
    hudComboBadge: document.getElementById('hud-combo-badge'),
    hudScoreBadge: document.getElementById('hud-score-badge'),
    hudPowerBar: document.getElementById('hud-power-bar'),
    btnPowerSurge: document.getElementById('btn-power-surge'),
    arcadeStageBanner: document.getElementById('arcade-stage-banner'),
    arenaKingdomBadge: document.getElementById('arena-kingdom-badge'),
    arenaModeTag: document.getElementById('arena-mode-tag'),
    arenaBossHud: document.getElementById('arena-boss-hud'),
    arenaBossName: document.getElementById('arena-boss-name'),
    arenaBossHpBar: document.getElementById('arena-boss-hp-bar'),
    arenaBossHpText: document.getElementById('arena-boss-hp-text'),
    arcadeCanvas: document.getElementById('arcade-canvas'),

    fallingGameStage: document.getElementById('falling-game-stage'),
    fallingArenaBox: document.getElementById('falling-arena-box'),
    fallingGameCanvas: document.getElementById('falling-game-canvas'),
    gameStartOverlay: document.getElementById('game-start-overlay'),
    gameFirstKeyBadge: document.getElementById('game-first-key-badge'),
    gameBlastedCount: document.getElementById('game-blasted-count'),
    gameWaveNum: document.getElementById('game-wave-num'),
    gameStagePrompt: document.getElementById('game-stage-prompt'),

    typingContainer: document.getElementById('typing-container'),
    focusOverlay: document.getElementById('focus-overlay'),
    textDisplay: document.getElementById('text-display'),
    progressBar: document.getElementById('progress-bar'),
    statusIndicator: document.getElementById('status-indicator'),
    statusText: document.getElementById('status-text'),
    btnRestart: document.getElementById('btn-restart'),

    activeMissionPill: document.getElementById('active-mission-pill'),
    miniMissionText: document.getElementById('mini-mission-text'),
    miniMissionProgress: document.getElementById('mini-mission-progress'),

    statWpm: document.getElementById('stat-wpm'),
    statAccuracy: document.getElementById('stat-accuracy'),
    statTimeLabel: document.getElementById('stat-time-label'),
    statTime: document.getElementById('stat-time'),
    statErrors: document.getElementById('stat-errors'),
    statWordCounter: document.getElementById('stat-word-counter'),

    keyboardSection: document.getElementById('keyboard-section'),
    virtualKeyboard: document.getElementById('virtual-keyboard'),
    nextKeyBadge: document.getElementById('next-key-badge'),
    fingerHint: document.getElementById('finger-hint'),

    btnSound: document.getElementById('btn-sound'),
    iconSoundOn: document.getElementById('icon-sound-on'),
    iconSoundOff: document.getElementById('icon-sound-off'),
    btnKeyboardToggle: document.getElementById('btn-keyboard-toggle'),
    iconKbToggle: document.getElementById('icon-kb-toggle'),
    btnTheme: document.getElementById('btn-theme'),
    iconSun: document.getElementById('icon-sun'),
    iconMoon: document.getElementById('icon-moon'),
    btnHistory: document.getElementById('btn-history'),
    historyBadge: document.getElementById('history-badge'),

    levelsGrid: document.getElementById('levels-grid'),
    btnBackLevels: document.getElementById('btn-back-to-studio-from-levels'),
    dailyStreakPill: document.getElementById('daily-streak-pill'),
    milestoneXpPill: document.getElementById('milestone-xp-pill'),
    dailyMissionsList: document.getElementById('daily-missions-list'),
    careerMissionsList: document.getElementById('career-missions-list'),
    btnBackMissions: document.getElementById('btn-back-to-studio-from-missions'),

    toastBanner: document.getElementById('toast-banner'),
    toastIcon: document.getElementById('toast-icon'),
    toastTitle: document.getElementById('toast-title'),
    toastDesc: document.getElementById('toast-desc'),

    summaryModal: document.getElementById('summary-modal'),
    sumStatusBadge: document.getElementById('sum-status-badge'),
    sumHeading: document.getElementById('sum-heading'),
    sumLevelReward: document.getElementById('sum-level-reward'),
    sumStars: document.getElementById('sum-stars'),
    sumLevelMsg: document.getElementById('sum-level-msg'),
    sumXpGained: document.getElementById('sum-xp-gained'),
    sumWpm: document.getElementById('sum-wpm'),
    sumAccuracy: document.getElementById('sum-accuracy'),
    sumChars: document.getElementById('sum-chars'),
    sumMistakes: document.getElementById('sum-mistakes'),
    sumDuration: document.getElementById('sum-duration'),
    sumWeakKeys: document.getElementById('sum-weak-keys'),
    btnCloseSummary: document.getElementById('btn-close-summary'),
    btnSummaryNext: document.getElementById('btn-summary-next'),
    btnSummaryRepeat: document.getElementById('btn-summary-repeat'),

    customModal: document.getElementById('custom-modal'),
    customTextarea: document.getElementById('custom-textarea'),
    customError: document.getElementById('custom-error'),
    btnCloseCustom: document.getElementById('btn-close-custom'),
    btnCancelCustom: document.getElementById('btn-cancel-custom'),
    btnSaveCustom: document.getElementById('btn-save-custom'),

    historyModal: document.getElementById('history-modal'),
    histUserTitle: document.getElementById('hist-user-title'),
    histBestWpm: document.getElementById('hist-best-wpm'),
    histAvgWpm: document.getElementById('hist-avg-wpm'),
    histAvgAcc: document.getElementById('hist-avg-acc'),
    trendChart: document.getElementById('trend-chart'),
    historyList: document.getElementById('history-list'),
    btnCloseHistory: document.getElementById('btn-close-history'),
    btnDoneHistory: document.getElementById('btn-done-history'),
    btnClearHistory: document.getElementById('btn-clear-history')
  };

  const charToKeyObj = {};
  const codeToKeyEl = {};

  /* ---------------------------------------------------------
     7. 15-KINGDOM 150-STAGE ADVENTURE SAGA MAP RENDERING
  --------------------------------------------------------- */
  function renderKingdomFilterBar() {
    const bar = document.getElementById('kingdom-filter-bar');
    if (!bar) return;
    bar.innerHTML = '';

    const phaseDefs = [
      { id: 0, label: 'All 3 Phases (1–150)' },
      { id: 1, label: 'Phase 1 / Gattam 1 (1–50)' },
      { id: 2, label: 'Phase 2 / Gattam 2 (51–100)' },
      { id: 3, label: 'Phase 3 / Gattam 3 (101–150)' }
    ];

    phaseDefs.forEach((p) => {
      const active = state.selectedPhaseFilter === p.id;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = p.label;
      btn.className = active
        ? 'px-3.5 py-2 rounded-xl text-xs font-extrabold bg-indigo-500 text-white shadow-xs whitespace-nowrap cursor-pointer'
        : 'px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20 hover:bg-indigo-500/20 whitespace-nowrap cursor-pointer';
      btn.addEventListener('click', () => {
        state.selectedPhaseFilter = p.id;
        state.selectedKingdomFilter = 0;
        renderLevelsMapView();
      });
      bar.appendChild(btn);
    });

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.textContent = 'All Kingdoms';
    allBtn.className = state.selectedKingdomFilter === 0 && state.selectedPhaseFilter === 0
      ? 'px-3.5 py-2 rounded-xl text-xs font-extrabold bg-sky-500 text-white shadow-xs whitespace-nowrap cursor-pointer'
      : 'px-3.5 py-2 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-sky-400 whitespace-nowrap cursor-pointer';
    allBtn.addEventListener('click', () => {
      state.selectedKingdomFilter = 0;
      state.selectedPhaseFilter = 0;
      renderLevelsMapView();
    });
    bar.appendChild(allBtn);

    KINGDOMS.forEach((k) => {
      const startStage = (k.id - 1) * 10 + 1;
      const endStage = k.id * 10;
      const active = state.selectedKingdomFilter === k.id;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = `K${k.id} (${startStage}–${endStage})`;
      btn.className = active
        ? 'px-3.5 py-2 rounded-xl text-xs font-extrabold bg-sky-500 text-white shadow-xs whitespace-nowrap cursor-pointer'
        : 'px-3.5 py-2 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-sky-400 whitespace-nowrap cursor-pointer';
      btn.addEventListener('click', () => {
        state.selectedKingdomFilter = k.id;
        state.selectedPhaseFilter = 0;
        renderLevelsMapView();
      });
      bar.appendChild(btn);
    });
  }

  function getStagePhase(stageId) {
    if (stageId <= 50) return 1;
    if (stageId <= 100) return 2;
    return 3;
  }

  function getTileVisualMeta(lvl) {
    if (lvl.id === 1) return { kind: 'icon', glyph: '⌨️' };
    if (lvl.id === 2) return { kind: 'keys', glyph: 'fj' };
    if (lvl.id === 3) return { kind: 'bar', glyph: '⎵' };
    if (lvl.id === 5) return { kind: 'keys', glyph: 'dk' };
    if (lvl.id === 9) return { kind: 'keys', glyph: 'sl' };
    if (lvl.id === 12) return { kind: 'keys', glyph: 'a;' };
    if (lvl.isBoss) return { kind: 'icon', glyph: '🎮' };
    if (lvl.title.toLowerCase().includes('review')) return { kind: 'icon', glyph: '🔍' };
    if (lvl.title.toLowerCase().includes('practice')) return { kind: 'icon', glyph: '⏱️' };
    if (lvl.title.toLowerCase().includes('play')) return { kind: 'icon', glyph: '🎈' };
    if (lvl.id === 16) return { kind: 'icon', glyph: '🏠' };
    if (lvl.id === 17 || lvl.id === 18) return { kind: 'icon', glyph: '🖐️' };
    const keyMatch = (lvl.keys || '').match(/[a-zA-Z;]/g);
    if (keyMatch && keyMatch.length <= 2) {
      return { kind: 'keys', glyph: keyMatch.join('').toLowerCase() };
    }
    return { kind: 'icon', glyph: '📘' };
  }

  function renderLevelsMapView() {
    renderKingdomFilterBar();
    const u = state.currentUser;
    const unlocked = u?.unlockedLevel || 1;
    const starsMap = u?.levelStars || {};
    const totalScore = u?.xp || 0;
    const completedCount = Object.values(starsMap).filter(s => s > 0).length;
    const progressPct = Math.round((completedCount / LEVELS.length) * 100);

    els.levelsGrid.innerHTML = '';

    const topBar = document.createElement('div');
    topBar.className = 'flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white/85 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 shadow-2xs';
    topBar.innerHTML = `
      <div class="flex items-center gap-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
        <span>🏆 <strong class="font-mono">${totalScore}</strong> Score</span>
        <span>📈 <strong class="font-mono">${progressPct}%</strong> Progress</span>
      </div>
      <div class="text-xs font-mono text-slate-500 dark:text-slate-400">
        Unlocked: Stage ${unlocked} / ${LEVELS.length}
      </div>
    `;
    els.levelsGrid.appendChild(topBar);

    let visibleKingdoms = state.selectedKingdomFilter === 0
      ? KINGDOMS
      : KINGDOMS.filter(k => k.id === state.selectedKingdomFilter);

    if (state.selectedPhaseFilter > 0) {
      visibleKingdoms = visibleKingdoms.filter((k) => {
        const kLevels = LEVELS.filter(l => l.kingdomId === k.id);
        return kLevels.some(l => getStagePhase(l.id) === state.selectedPhaseFilter);
      });
    }

    let placedGetStartedBadge = false;

    visibleKingdoms.forEach((kingdom) => {
      const allKingdomLevels = LEVELS.filter(l => l.kingdomId === kingdom.id);
      const kingdomLevels = state.selectedPhaseFilter > 0
        ? allKingdomLevels.filter(l => getStagePhase(l.id) === state.selectedPhaseFilter)
        : allKingdomLevels;
      if (kingdomLevels.length === 0) return;

      const phaseNum = getStagePhase(kingdomLevels[0].id);

      const sectionEl = document.createElement('div');
      sectionEl.className = 'rounded-2xl p-4 sm:p-6 bg-gradient-to-b from-slate-100/90 via-sky-50/70 to-sky-100/80 dark:from-slate-900/90 dark:via-slate-900/75 dark:to-slate-950/90 border border-slate-200/80 dark:border-slate-800 shadow-xs';

      const showGetStarted = !placedGetStartedBadge;
      if (showGetStarted) placedGetStartedBadge = true;

      sectionEl.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            ${showGetStarted ? '<div class="get-started-tag">Get started</div>' : ''}
            <div class="flex items-center gap-2">
              <span class="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Phase ${phaseNum} • ${kingdom.name}
              </span>
            </div>
          </div>
          <span class="text-xs font-mono text-slate-500 dark:text-slate-400">
            ${kingdom.subtitle}
          </span>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5"></div>
      `;

      const gridEl = sectionEl.querySelector('.grid');
      kingdomLevels.forEach((lvl) => {
        const isUnlocked = lvl.id <= unlocked;
        const stars = starsMap[lvl.id] || 0;
        const isCurrent = state.currentLevelId === lvl.id;
        const numLabel = String(lvl.id).padStart(2, '0');
        const meta = getTileVisualMeta(lvl);

        const card = document.createElement('button');
        card.type = 'button';
        card.disabled = !isUnlocked;
        card.className = `ed-tile ${
          !isUnlocked
            ? 'ed-tile-locked'
            : isCurrent
              ? 'ed-tile-active cursor-pointer'
              : 'ed-tile-unlocked hover:-translate-y-0.5 hover:border-sky-400 cursor-pointer'
        }`;

        const centerVisual = meta.kind === 'keys'
          ? `<span class="font-mono text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100">${escapeHtml(meta.glyph)}</span>`
          : meta.kind === 'bar'
            ? `<span class="inline-block w-11 h-2.5 rounded-xs border-b-2 border-x-2 border-slate-700 dark:border-slate-200"></span>`
            : `<span class="text-2xl sm:text-3xl leading-none">${meta.glyph}</span>`;

        card.innerHTML = `
          <div class="flex items-center justify-between w-full">
            <span class="font-mono text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">${numLabel}</span>
            <span class="text-xs text-slate-400">${!isUnlocked ? '🔒' : stars > 0 ? '⭐'.repeat(stars) : ''}</span>
          </div>
          <div class="flex flex-col items-center justify-center my-1">
            <div class="w-14 h-9 rounded-md border border-slate-300/80 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-800/80 flex items-center justify-center shadow-2xs">
              ${centerVisual}
            </div>
          </div>
          <div class="text-center text-xs font-medium text-slate-700 dark:text-slate-300 truncate w-full">
            ${escapeHtml(lvl.title.replace(/^Stage \d+:\s*/i, '').replace(/^🎮\s*GAME MODEL LV\.\d+:\s*/i, ''))}
          </div>
        `;

        if (isUnlocked) {
          card.addEventListener('click', () => {
            state.mode = 'level';
            state.currentLevelId = lvl.id;
            switchView('practice');
            renderControlsUI();
            resetSession(true);
            focusTypingArea();
          });
        }

        gridEl.appendChild(card);
      });

      els.levelsGrid.appendChild(sectionEl);
    });
  }

  function setAuthTab(tab) {
    state.authTab = tab;
    els.authError.classList.add('hidden');

    if (tab === 'signup') {
      els.tabSignup.className = 'flex-1 py-2.5 rounded-xl text-sm font-bold bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-xs transition';
      els.tabLogin.className = 'flex-1 py-2.5 rounded-xl text-sm font-semibold text-slate-500 dark:text-slate-400 transition';
      els.avatarPickerGroup.classList.remove('hidden');
      els.authSubmitBtn.textContent = 'Create Profile & Start →';
    } else {
      els.tabLogin.className = 'flex-1 py-2.5 rounded-xl text-sm font-bold bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-xs transition';
      els.tabSignup.className = 'flex-1 py-2.5 rounded-xl text-sm font-semibold text-slate-500 dark:text-slate-400 transition';
      els.avatarPickerGroup.classList.add('hidden');
      els.authSubmitBtn.textContent = 'Sign In to Profile →';
    }
  }

  function showAuthError(msg) {
    els.authError.textContent = msg;
    els.authError.classList.remove('hidden');
  }

  function persistCurrentUser() {
    if (!state.currentUser || state.currentUser.isGuest) return;
    const users = loadAllUsers();
    users[state.currentUser.username.toLowerCase()] = state.currentUser;
    saveAllUsers(users);
  }

  function loginUser(userObj) {
    ensureUserDailyReset(userObj);
    state.currentUser = userObj;

    if (!userObj.isGuest) {
      localStorage.setItem(STORAGE_ACTIVE_USER_KEY, userObj.username.toLowerCase());
      persistCurrentUser();
    } else {
      localStorage.removeItem(STORAGE_ACTIVE_USER_KEY);
    }

    state.currentLevelId = Math.min(LEVELS.length, userObj.unlockedLevel || 1);
    state.mode = 'level';

    els.authScreen.classList.add('hidden');
    els.appShell.classList.remove('hidden');

    updateUserHeaderUI();
    evaluateAllMissions(false);
    switchView('practice');
    renderControlsUI();
    resetSession(true);
    focusTypingArea();
  }

  function logoutUser() {
    clearInterval(state.timerInterval);
    state.currentUser = null;
    localStorage.removeItem(STORAGE_ACTIVE_USER_KEY);
    els.appShell.classList.add('hidden');
    els.authScreen.classList.remove('hidden');
    els.authUsername.value = '';
    els.authPin.value = '';
    els.authError.classList.add('hidden');
    renderSavedProfiles();
  }

  function getRankTitle(xp) {
    if (xp >= 1500) return 'Grandmaster';
    if (xp >= 800) return 'Speedster';
    if (xp >= 400) return 'Touch Typist';
    if (xp >= 150) return 'Apprentice';
    return 'Beginner';
  }

  function updateUserHeaderUI() {
    const u = state.currentUser;
    if (!u) return;

    els.headerAvatar.textContent = u.avatar || '🚀';
    els.headerUsername.textContent = u.username;
    els.headerRank.textContent = getRankTitle(u.xp || 0);

    const xp = u.xp || 0;
    const levelProgressPct = (xp % 200) / 2;
    els.headerXpBar.style.width = `${Math.min(100, levelProgressPct)}%`;
    els.headerXpText.textContent = `${xp} XP`;

    els.navLevelBadge.textContent = `Lv.${u.unlockedLevel || 1}`;
    els.historyBadge.textContent = (u.history || []).length;
  }

  /* ---------------------------------------------------------
     8. MISSIONS EVALUATION & RENDERING
  --------------------------------------------------------- */
  function getMissionCurrentValue(m) {
    const u = state.currentUser;
    if (!u) return 0;
    const daily = u.dailyStats || {};
    switch (m.type) {
      case 'dailySessions': return daily.dailySessions || 0;
      case 'dailyAcc95': return daily.dailyAcc95 || 0;
      case 'dailyChars': return daily.dailyChars || 0;
      case 'dailyWpm25': return daily.dailyWpm25 || 0;
      case 'unlockedLevel': return u.unlockedLevel || 1;
      case 'completedLevels':
        return Object.values(u.levelStars || {}).filter(stars => stars > 0).length;
      case 'totalSessions': return (u.history || []).length;
      case 'bestWpm':
        return (u.history || []).reduce((max, item) => Math.max(max, item.wpm || 0), 0);
      default: return 0;
    }
  }

  function evaluateAllMissions(notify = true) {
    const u = state.currentUser;
    if (!u) return;
    ensureUserDailyReset(u);
    u.claimedMissions = u.claimedMissions || [];

    let completedDailyCount = 0;
    DAILY_MISSION_TEMPLATES.forEach((m) => {
      const cur = getMissionCurrentValue(m);
      if (cur >= m.target) {
        completedDailyCount++;
        if (!u.claimedMissions.includes(m.id)) {
          u.claimedMissions.push(m.id);
          u.xp = (u.xp || 0) + m.xp;
          if (notify) {
            showToast('🎯', `Daily Mission: ${m.title}`, `+${m.xp} XP Reward Unlocked!`);
          }
        }
      }
    });

    CAREER_MISSION_TEMPLATES.forEach((m) => {
      const cur = getMissionCurrentValue(m);
      if (cur >= m.target && !u.claimedMissions.includes(m.id)) {
        u.claimedMissions.push(m.id);
        u.xp = (u.xp || 0) + m.xp;
        if (notify) {
          showToast('🏆', `Achievement: ${m.title}`, `+${m.xp} XP Bonus Earned!`);
        }
      }
    });

    const totalMissions = DAILY_MISSION_TEMPLATES.length;
    els.navMissionBadge.textContent = `${completedDailyCount}/${totalMissions}`;

    const nextDaily = DAILY_MISSION_TEMPLATES.find(m => getMissionCurrentValue(m) < m.target) || DAILY_MISSION_TEMPLATES[0];
    if (nextDaily) {
      const curVal = Math.min(nextDaily.target, getMissionCurrentValue(nextDaily));
      els.activeMissionPill.classList.remove('hidden');
      els.activeMissionPill.classList.add('md:flex');
      els.miniMissionText.textContent = nextDaily.title;
      els.miniMissionProgress.textContent = `(${curVal}/${nextDaily.target})`;
    }

    persistCurrentUser();
    updateUserHeaderUI();
  }

  function renderMissionsView() {
    const u = state.currentUser;
    if (!u) return;
    ensureUserDailyReset(u);

    els.dailyStreakPill.textContent = `Streak: ${u.streak || 1} Day${(u.streak || 1) === 1 ? '' : 's'}`;
    els.milestoneXpPill.textContent = `Total XP: ${u.xp || 0}`;

    const renderCard = (m) => {
      const cur = Math.min(m.target, getMissionCurrentValue(m));
      const pct = Math.min(100, Math.round((cur / m.target) * 100));
      const done = cur >= m.target || (u.claimedMissions || []).includes(m.id);

      return `
        <div class="p-4 rounded-2xl border ${
          done
            ? 'bg-emerald-500/5 border-emerald-500/30'
            : 'bg-slate-50 dark:bg-slate-850 border-slate-200 dark:border-slate-800'
        }">
          <div class="flex items-start justify-between gap-3 mb-2">
            <div>
              <div class="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>${escapeHtml(m.title)}</span>
                ${done ? '<span class="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-extrabold">Completed</span>' : ''}
              </div>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(m.desc)}</p>
            </div>
            <span class="px-2.5 py-1 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 font-mono font-extrabold text-xs whitespace-nowrap">
              +${m.xp} XP
            </span>
          </div>
          <div class="flex items-center gap-3">
            <div class="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div style="width:${pct}%" class="h-full bg-gradient-to-r from-sky-500 to-emerald-500 transition-all"></div>
            </div>
            <span class="text-xs font-mono font-bold text-slate-600 dark:text-slate-300">${cur}/${m.target}</span>
          </div>
        </div>
      `;
    };

    els.dailyMissionsList.innerHTML = DAILY_MISSION_TEMPLATES.map(renderCard).join('');
    els.careerMissionsList.innerHTML = CAREER_MISSION_TEMPLATES.map(renderCard).join('');
  }

  /* ---------------------------------------------------------
     9. VIEW SWITCHING & UI PREFERENCES
  --------------------------------------------------------- */
  function switchView(viewName) {
    state.activeView = viewName;

    els.viewPractice.classList.toggle('hidden', viewName !== 'practice');
    els.viewLevels.classList.toggle('hidden', viewName !== 'levels');
    els.viewMissions.classList.toggle('hidden', viewName !== 'missions');

    const activeNavClass = 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-xs transition flex items-center gap-1.5';
    const inactiveNavClass = 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition flex items-center gap-1.5';

    els.navPractice.className = viewName === 'practice' ? activeNavClass : inactiveNavClass;
    els.navLevels.className = viewName === 'levels' ? activeNavClass : inactiveNavClass;
    els.navMissions.className = viewName === 'missions' ? activeNavClass : inactiveNavClass;

    if (viewName === 'levels') {
      renderLevelsMapView();
    } else if (viewName === 'missions') {
      renderMissionsView();
    } else if (viewName === 'practice') {
      focusTypingArea();
    }
  }

  function applyTheme() {
    if (state.theme === 'dark') {
      els.html.classList.add('dark');
      els.iconSun.classList.remove('hidden');
      els.iconMoon.classList.add('hidden');
    } else {
      els.html.classList.remove('dark');
      els.iconSun.classList.add('hidden');
      els.iconMoon.classList.remove('hidden');
    }
    localStorage.setItem('typeflow_theme', state.theme);
  }

  function applySoundUI() {
    els.iconSoundOn.classList.toggle('hidden', !sound.enabled);
    els.iconSoundOff.classList.toggle('hidden', sound.enabled);
    localStorage.setItem('typeflow_sound', JSON.stringify(sound.enabled));
  }

  function applyKeyboardVisibility() {
    els.keyboardSection.classList.toggle('hidden', !state.showKeyboard);
    els.iconKbToggle.classList.toggle('text-sky-500', state.showKeyboard);
    els.iconKbToggle.classList.toggle('text-slate-400', !state.showKeyboard);
    localStorage.setItem('typeflow_show_kb', JSON.stringify(state.showKeyboard));
  }

  let toastTimeout = null;
  function showToast(icon, title, desc) {
    els.toastIcon.textContent = icon;
    els.toastTitle.textContent = title;
    els.toastDesc.textContent = desc;
    els.toastBanner.classList.remove('hidden');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      els.toastBanner.classList.add('hidden');
    }, 3600);
  }

  /* ---------------------------------------------------------
     10. LARGE VISUAL QWERTY KEYBOARD & FINGER MAPPING
  --------------------------------------------------------- */
  function buildVirtualKeyboard() {
    els.virtualKeyboard.innerHTML = '';

    KEYBOARD_LAYOUT.forEach((row) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'flex items-center justify-center gap-1 sm:gap-1.5 w-full';

      row.forEach((keyObj) => {
        const btn = document.createElement('div');
        btn.dataset.code = keyObj.code;

        const baseWidth = keyObj.width || 'flex-1 max-w-[68px]';
        btn.className = `keycap ${baseWidth} ${keyObj.fClass} h-11 sm:h-12 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700/90 text-slate-700 dark:text-slate-200 flex flex-col items-center justify-center relative shadow-2xs text-xs sm:text-sm font-bold`;

        if (keyObj.shift && keyObj.label.length === 1 && /[a-z]/.test(keyObj.label)) {
          btn.textContent = keyObj.label.toUpperCase();
          charToKeyObj[keyObj.label] = { code: keyObj.code, shift: false, finger: keyObj.finger };
          charToKeyObj[keyObj.shift] = { code: keyObj.code, shift: true, finger: keyObj.finger };
        } else if (keyObj.shift) {
          btn.innerHTML = `<span class="text-[10px] leading-none text-slate-400">${escapeHtml(keyObj.shift)}</span><span class="text-xs leading-tight">${escapeHtml(keyObj.label)}</span>`;
          charToKeyObj[keyObj.label] = { code: keyObj.code, shift: false, finger: keyObj.finger };
          charToKeyObj[keyObj.shift] = { code: keyObj.code, shift: true, finger: keyObj.finger };
        } else {
          btn.textContent = keyObj.label;
          if (keyObj.code === 'Space') {
            charToKeyObj[' '] = { code: 'Space', shift: false, finger: keyObj.finger };
          }
        }

        if (keyObj.bump) {
          const bump = document.createElement('span');
          bump.className = 'w-3 h-0.5 bg-slate-400 dark:bg-slate-500 rounded-full mt-0.5';
          btn.appendChild(bump);
        }

        codeToKeyEl[keyObj.code] = btn;
        rowEl.appendChild(btn);
      });

      els.virtualKeyboard.appendChild(rowEl);
    });
  }

  function getLetterPoolForStage(stageNum) {
    if (stageNum <= 5) return 'asdfjkl;';
    if (stageNum <= 10) return 'asdfjkl;eiru';
    if (stageNum <= 20) return 'asdfghjklqwertyuiop';
    if (stageNum <= 35) return 'asdfghjklqwertyuiopzxcvbnm';
    return 'asdfghjklqwertyuiopzxcvbnm1234567890';
  }

  function spawnFallingLetter(forceChar = null) {
    const w = els.fallingGameCanvas.width || 700;
    const padding = 56;
    const pool = state.fallingPool || 'asdfjkl;';
    const ch = forceChar || pool[Math.floor(Math.random() * pool.length)];
    const speedBase = 0.85 + Math.min(2.2, (state.currentLevelId / 150) * 1.6) + (state.fallingWave - 1) * 0.14;

    state.fallingLetters.push({
      id: Date.now() + Math.random(),
      char: ch,
      x: padding + Math.random() * Math.max(80, w - padding * 2),
      y: -26,
      vy: speedBase + Math.random() * 0.45,
      radius: 26,
      pulse: Math.random() * Math.PI * 2
    });
  }

  function setupFallingGameLevel(stageNum) {
    state.isFallingGameMode = true;
    state.fallingGameActive = false;
    state.fallingLetters = [];
    state.fallingLasers = [];
    state.fallingBlasted = 0;
    state.fallingWave = 1;
    state.fallingSpawnTimer = 0;
    state.fallingPool = getLetterPoolForStage(stageNum);

    els.fallingGameStage.classList.remove('hidden');
    els.gameStartOverlay.classList.remove('hidden');
    els.gameBlastedCount.textContent = '0';
    els.gameWaveNum.textContent = '1';

    const starterChar = state.fallingPool[0].toUpperCase();
    els.gameFirstKeyBadge.textContent = starterChar;
    els.gameStagePrompt.textContent = `Game Level ${stageNum}: Press "${starterChar}" to start the game & shoot falling letters!`;

    const rect = els.fallingArenaBox.getBoundingClientRect();
    const w = Math.max(320, Math.floor(rect.width || 700));
    els.fallingGameCanvas.width = w;
    els.fallingGameCanvas.height = Math.max(240, Math.floor(rect.height || 300));

    const previewChars = [
      state.fallingPool[0],
      state.fallingPool[1 % state.fallingPool.length],
      state.fallingPool[2 % state.fallingPool.length]
    ];
    previewChars.forEach((c, idx) => {
      state.fallingLetters.push({
        id: idx + 1,
        char: c,
        x: w * (0.28 + idx * 0.22),
        y: 68 + (idx % 2) * 32,
        vy: 0.95 + (stageNum / 150),
        radius: 26,
        pulse: idx
      });
    });

    highlightNextKeyOnKeyboard();
  }

  function renderFallingGameCanvas() {
    const canvas = els.fallingGameCanvas;
    if (!canvas || !state.isFallingGameMode) {
      requestAnimationFrame(renderFallingGameCanvas);
      return;
    }

    const rect = els.fallingArenaBox.getBoundingClientRect();
    if (rect.width > 0 && (canvas.width !== Math.floor(rect.width) || canvas.height !== Math.floor(rect.height))) {
      canvas.width = Math.floor(rect.width);
      canvas.height = Math.floor(rect.height);
    }

    const ctx = canvas.getContext('2d');
    const w = canvas.width || 700;
    const h = canvas.height || 300;

    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#070b18');
    bg.addColorStop(0.75, '#0f172a');
    bg.addColorStop(1, '#1e1b4b');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const dangerY = h - 42;
    ctx.strokeStyle = 'rgba(244, 63, 94, 0.35)';
    ctx.setLineDash([8, 8]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, dangerY);
    ctx.lineTo(w, dangerY);
    ctx.stroke();
    ctx.setLineDash([]);

    const cannonX = w / 2;
    const cannonY = h - 18;
    ctx.font = '28px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(state.currentUser?.avatar || '🚀', cannonX, cannonY);

    if (state.fallingGameActive && !state.finished) {
      state.fallingSpawnTimer++;
      const spawnInterval = Math.max(38, 76 - Math.floor(state.currentLevelId / 2) - state.fallingWave * 3);
      const maxOnScreen = Math.min(8, 4 + Math.floor(state.fallingWave / 2));

      if (state.fallingSpawnTimer >= spawnInterval && state.fallingLetters.length < maxOnScreen) {
        state.fallingSpawnTimer = 0;
        spawnFallingLetter();
      }

      for (let i = state.fallingLetters.length - 1; i >= 0; i--) {
        const item = state.fallingLetters[i];
        item.y += item.vy;
        item.pulse += 0.08;

        if (item.y + item.radius >= dangerY) {
          state.fallingLetters.splice(i, 1);
          state.mistakeCount++;
          state.combo = 0;
          if (state.shields > 0) state.shields--;
          else if (state.hearts > 1) state.hearts--;
          spawnArcadeParticles(item.x, dangerY, '#f43f5e', 10);
          sound.playError();
          updateArcadeHudUI();
          updateLiveMetricsUI();
        }
      }
    }

    const lowestTarget = state.fallingLetters.length > 0
      ? state.fallingLetters.reduce((best, cur) => (cur.y > best.y ? cur : best), state.fallingLetters[0])
      : null;

    state.fallingLetters.forEach((item) => {
      const isPrimary = lowestTarget && item.id === lowestTarget.id;
      const glowRadius = item.radius + Math.sin(item.pulse) * 2.5;

      ctx.save();
      ctx.beginPath();
      ctx.arc(item.x, item.y, glowRadius, 0, Math.PI * 2);
      ctx.fillStyle = isPrimary ? 'rgba(14, 165, 233, 0.25)' : 'rgba(99, 102, 241, 0.16)';
      ctx.fill();
      ctx.lineWidth = isPrimary ? 3 : 2;
      ctx.strokeStyle = isPrimary ? '#38bdf8' : '#818cf8';
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(item.char.toUpperCase(), item.x, item.y + 1);
      ctx.restore();
    });

    for (let i = state.fallingLasers.length - 1; i >= 0; i--) {
      const beam = state.fallingLasers[i];
      ctx.save();
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(cannonX, cannonY - 12);
      ctx.lineTo(beam.x, beam.y);
      ctx.stroke();
      ctx.restore();
      beam.life--;
      if (beam.life <= 0) state.fallingLasers.splice(i, 1);
    }

    requestAnimationFrame(renderFallingGameCanvas);
  }

  function handleFallingGameKeyDown(e) {
    if (e.key === 'Tab' || e.key === 'Escape') {
      e.preventDefault();
      resetSession(true);
      focusTypingArea();
      return;
    }
    if (state.finished || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key.length !== 1) return;
    e.preventDefault();

    const pressed = e.key.toLowerCase();

    if (!state.fallingGameActive) {
      state.fallingGameActive = true;
      els.gameStartOverlay.classList.add('hidden');
      if (!state.started) startTimer();
      els.gameStagePrompt.textContent = 'GAME ACTIVE! Press each falling letter key to blast it!';
    }

    state.totalKeystrokes++;

    const matchingIndices = [];
    state.fallingLetters.forEach((item, idx) => {
      if (item.char.toLowerCase() === pressed) matchingIndices.push(idx);
    });

    if (matchingIndices.length > 0) {
      matchingIndices.sort((a, b) => state.fallingLetters[b].y - state.fallingLetters[a].y);
      const hitIdx = matchingIndices[0];
      const targetObj = state.fallingLetters[hitIdx];
      state.fallingLetters.splice(hitIdx, 1);

      state.correctKeystrokes++;
      state.fallingBlasted++;
      state.combo++;
      if (state.combo > state.maxCombo) state.maxCombo = state.combo;

      const mult = getComboMultiplier();
      state.score += 25 * mult;
      state.powerCharge = Math.min(100, state.powerCharge + 6);

      const activeLvl = LEVELS.find(l => l.id === state.currentLevelId);
      if (activeLvl?.isBoss) {
        state.bossHpPct = Math.max(0, state.bossHpPct - 5 * mult);
      }

      state.fallingWave = 1 + Math.floor(state.fallingBlasted / 8);
      els.gameBlastedCount.textContent = state.fallingBlasted;
      els.gameWaveNum.textContent = state.fallingWave;

      state.fallingLasers.push({ x: targetObj.x, y: targetObj.y, life: 7 });
      spawnArcadeParticles(targetObj.x, targetObj.y, '#34d399', 10);

      const targetGoal = Math.max(12, Math.min(30, state.targetText.length || 20));
      state.cursorIndex = Math.min(state.targetText.length, Math.round((state.fallingBlasted / targetGoal) * state.targetText.length));
      renderTargetText();

      sound.playClick(pressed === ' ');
      flashVirtualKey(e.code, true);
      updateArcadeHudUI();
      updateLiveMetricsUI();
      highlightNextKeyOnKeyboard();

      if (state.fallingBlasted >= targetGoal) {
        state.cursorIndex = state.targetText.length;
        finishSession();
      }
    } else {
      state.mistakeCount++;
      state.combo = 0;
      if (state.shields > 0) state.shields--;
      else if (state.hearts > 1) state.hearts--;

      els.typingContainer.classList.remove('arena-shake');
      void els.typingContainer.offsetWidth;
      els.typingContainer.classList.add('arena-shake');

      const label = e.key === ' ' ? 'Space' : e.key;
      state.keyMistakes[label] = (state.keyMistakes[label] || 0) + 1;
      sound.playError();
      flashVirtualKey(e.code, false);
      updateArcadeHudUI();
      updateLiveMetricsUI();
    }
  }

  function highlightNextKeyOnKeyboard() {
    Object.values(codeToKeyEl).forEach((el) => el.classList.remove('keycap-next'));

    if (state.finished) {
      els.nextKeyBadge.textContent = 'Done';
      els.fingerHint.textContent = '';
      return;
    }

    if (state.isFallingGameMode && state.fallingLetters.length > 0) {
      const lowest = state.fallingLetters.reduce((best, cur) => (cur.y > best.y ? cur : best), state.fallingLetters[0]);
      const nextChar = lowest.char;
      const mapping = charToKeyObj[nextChar] || charToKeyObj[nextChar.toLowerCase()];
      if (mapping) {
        codeToKeyEl[mapping.code]?.classList.add('keycap-next');
        els.nextKeyBadge.textContent = nextChar.toUpperCase();
        els.fingerHint.textContent = `• ${mapping.finger}`;
        return;
      }
    }

    if (state.cursorIndex >= state.targetText.length) {
      els.nextKeyBadge.textContent = 'Done';
      els.fingerHint.textContent = '';
      return;
    }

    const nextChar = state.targetText[state.cursorIndex];
    const mapping = charToKeyObj[nextChar];

    if (mapping) {
      const targetEl = codeToKeyEl[mapping.code];
      if (targetEl) targetEl.classList.add('keycap-next');
      if (mapping.shift) {
        codeToKeyEl['ShiftLeft']?.classList.add('keycap-next');
        codeToKeyEl['ShiftRight']?.classList.add('keycap-next');
      }
      els.nextKeyBadge.textContent = nextChar === ' ' ? 'Spacebar' : nextChar;
      els.fingerHint.textContent = `• ${mapping.finger}${mapping.shift ? ' + Shift' : ''}`;
    } else {
      els.nextKeyBadge.textContent = nextChar === ' ' ? 'Spacebar' : nextChar;
      els.fingerHint.textContent = '';
    }
  }

  function flashVirtualKey(code, isCorrect) {
    const keyEl = codeToKeyEl[code];
    if (!keyEl) return;
    const cls = isCorrect ? 'keycap-flash-ok' : 'keycap-flash-err';
    keyEl.classList.add(cls);
    setTimeout(() => keyEl.classList.remove(cls), 140);
  }

  /* ---------------------------------------------------------
     12. PRACTICE TEXT & CONTROLS RENDERING
  --------------------------------------------------------- */
  function generateWords(count) {
    const out = [];
    let prev = '';
    for (let i = 0; i < count; i++) {
      let w = COMMON_WORDS[Math.floor(Math.random() * COMMON_WORDS.length)];
      if (w === prev) w = COMMON_WORDS[(COMMON_WORDS.indexOf(w) + 5) % COMMON_WORDS.length];
      prev = w;
      out.push(w);
    }
    return out.join(' ');
  }

  function generateParagraph(minWords = 45) {
    const shuffled = [...PARAGRAPHS].sort(() => Math.random() - 0.5);
    let text = shuffled[0];
    let i = 1;
    while (text.split(' ').length < minWords) {
      text += ' ' + shuffled[i % shuffled.length];
      i++;
    }
    return text;
  }

  function buildTargetText() {
    if (state.mode === 'level') {
      const lvl = LEVELS.find(l => l.id === state.currentLevelId) || LEVELS[0];
      return lvl.texts[Math.floor(Math.random() * lvl.texts.length)];
    }
    if (state.mode === 'words') {
      const count = state.goalType === 'words' ? state.wordLimit : Math.max(85, state.timeLimit * 3);
      return generateWords(count);
    }
    if (state.mode === 'paragraphs') {
      if (state.goalType === 'words') {
        return generateParagraph(state.wordLimit + 10).split(/\s+/).slice(0, state.wordLimit).join(' ');
      }
      return generateParagraph(Math.max(80, state.timeLimit * 3));
    }
    if (state.mode === 'custom') {
      return state.customText.replace(/\s+/g, ' ').trim();
    }
    return generateWords(25);
  }

  function renderControlsUI() {
    els.modeBtns.forEach((btn) => {
      const active = btn.dataset.mode === state.mode;
      btn.className = active
        ? 'mode-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-sky-500 text-white shadow-sm transition'
        : 'mode-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition';
    });

    const isLevel = state.mode === 'level';
    const isStandard = state.mode === 'words' || state.mode === 'paragraphs';
    const isCustom = state.mode === 'custom';

    els.levelQuickControls.classList.toggle('hidden', !isLevel);
    els.levelQuickControls.classList.toggle('flex', isLevel);

    els.standardOptions.classList.toggle('hidden', !isStandard);
    els.standardOptions.classList.toggle('flex', isStandard);

    els.btnEditCustom.classList.toggle('hidden', !isCustom);

    const activeLvl = LEVELS.find(l => l.id === state.currentLevelId) || LEVELS[0];
    const activeKingdom = KINGDOMS.find(k => k.id === activeLvl.kingdomId) || KINGDOMS[0];

    if (isLevel) {
      const unlocked = state.currentUser?.unlockedLevel || 1;
      const phaseNum = getStagePhase(activeLvl.id);
      els.activeLevelNum.textContent = activeLvl.id;
      els.btnPrevLevel.disabled = activeLvl.id <= 1;
      els.btnNextLevel.disabled = activeLvl.id >= unlocked || activeLvl.id >= LEVELS.length;

      els.lessonBadge.textContent = activeLvl.isBoss
        ? `P${phaseNum} • BOSS ${activeLvl.id}`
        : `PHASE ${phaseNum} • LV.${activeLvl.id}`;
      els.lessonTitle.textContent = activeLvl.title;
      els.lessonTip.textContent = activeLvl.tip;
      els.lessonGoalText.textContent = `${activeLvl.minAcc}%+ Acc • ${activeLvl.targetWpm}+ WPM for ⭐⭐⭐`;

      els.arenaKingdomBadge.textContent = `Phase ${phaseNum} • ${activeKingdom.name}`;
      els.arenaBossHud.classList.toggle('hidden', !activeLvl.isBoss);
      els.arenaBossHud.classList.toggle('flex', !!activeLvl.isBoss);
      if (activeLvl.isBoss) {
        els.arenaBossName.textContent = activeLvl.bossName;
        els.arenaModeTag.textContent = '🎮 Game Model Stage (Every 5 Levels) — High combos deal heavy boss damage!';
      } else {
        els.arenaModeTag.textContent = 'Adventure Sprint — Type accurately to dash forward!';
      }
    } else if (state.mode === 'words') {
      els.lessonBadge.textContent = 'ARCADE';
      els.lessonTitle.textContent = 'Endless Word Blitz';
      els.lessonTip.textContent = 'Build rhythmic word-level combos and charge your Power Surge!';
      els.lessonGoalText.textContent = state.goalType === 'time' ? `${state.timeLimit}s Blitz` : `${state.wordLimit} Words`;
      els.arenaKingdomBadge.textContent = '⚡ Arcade Blitz';
      els.arenaBossHud.classList.add('hidden');
      els.arenaBossHud.classList.remove('flex');
      els.arenaModeTag.textContent = 'Score points and chain combos through common words!';
    } else if (state.mode === 'paragraphs') {
      els.lessonBadge.textContent = 'GAUNTLET';
      els.lessonTitle.textContent = 'Story Gauntlet';
      els.lessonTip.textContent = 'Practice capitalization, punctuation, and steady combo flow.';
      els.lessonGoalText.textContent = state.goalType === 'time' ? `${state.timeLimit}s Run` : `${state.wordLimit} Words`;
      els.arenaKingdomBadge.textContent = '📜 Story Gauntlet';
      els.arenaBossHud.classList.add('hidden');
      els.arenaBossHud.classList.remove('flex');
      els.arenaModeTag.textContent = 'Stay sharp across full sentences to keep your shield intact!';
    } else {
      els.lessonBadge.textContent = 'CUSTOM';
      els.lessonTitle.textContent = 'Custom Arena Challenge';
      els.lessonTip.textContent = 'Type through your custom passage while keeping your combo alive.';
      els.lessonGoalText.textContent = 'Complete Text';
      els.arenaKingdomBadge.textContent = '✍️ Custom Arena';
      els.arenaBossHud.classList.add('hidden');
      els.arenaBossHud.classList.remove('flex');
      els.arenaModeTag.textContent = 'Custom battle text loaded!';
    }

    els.goalTypeBtns.forEach((btn) => {
      const active = btn.dataset.goaltype === state.goalType;
      btn.className = active
        ? 'goaltype-btn px-2.5 py-1 rounded-lg text-xs font-bold bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-xs transition'
        : 'goaltype-btn px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-500 dark:text-slate-400 transition';
    });

    const options = state.goalType === 'time' ? [30, 60, 120] : [15, 25, 50];
    const currentVal = state.goalType === 'time' ? state.timeLimit : state.wordLimit;

    els.goalValues.innerHTML = '';
    options.forEach((val) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = state.goalType === 'time' ? `${val}s` : `${val}w`;
      btn.className = val === currentVal
        ? 'px-2.5 py-1 rounded-lg text-xs font-bold bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-xs transition'
        : 'px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-500 dark:text-slate-400 transition';
      btn.addEventListener('click', () => {
        if (state.goalType === 'time') state.timeLimit = val;
        else state.wordLimit = val;
        renderControlsUI();
        resetSession(true);
        focusTypingArea();
      });
      els.goalValues.appendChild(btn);
    });
  }

  /* ---------------------------------------------------------
     13. TYPING SESSION ENGINE + ARCADE COMBAT & CANVAS
  --------------------------------------------------------- */
  function getComboMultiplier() {
    if (state.combo >= 30) return 5;
    if (state.combo >= 20) return 4;
    if (state.combo >= 12) return 3;
    if (state.combo >= 5) return 2;
    return 1;
  }

  function updateArcadeHudUI() {
    const heartsArr = [];
    for (let i = 0; i < state.maxHearts; i++) {
      heartsArr.push(i < state.hearts ? '❤️' : '🖤');
    }
    els.hudHearts.textContent = heartsArr.join('');
    els.hudShieldPill.textContent = `🛡️ x${state.shields}`;

    const mult = getComboMultiplier();
    els.hudComboBadge.textContent = `🔥 ${mult}x (${state.combo})`;
    els.hudScoreBadge.textContent = `${state.score.toLocaleString()} PTS`;

    const pwr = Math.min(100, Math.round(state.powerCharge));
    els.hudPowerBar.style.width = `${pwr}%`;
    const powerReady = pwr >= 100 && !state.finished;
    els.btnPowerSurge.disabled = !powerReady;
    els.btnPowerSurge.textContent = powerReady ? '⚡ UNLEASH!' : `${pwr}%`;
    els.btnPowerSurge.className = powerReady
      ? 'px-2.5 py-1 rounded-lg text-[11px] font-extrabold bg-gradient-to-r from-purple-500 to-amber-500 text-white shadow-sm animate-pulse cursor-pointer'
      : 'px-2.5 py-1 rounded-lg text-[11px] font-extrabold bg-purple-500/15 text-purple-500 disabled:opacity-40 transition';

    if (mult >= 3) {
      els.typingContainer.classList.add('combo-fire-glow');
    } else {
      els.typingContainer.classList.remove('combo-fire-glow');
    }

    const bossPct = Math.max(0, Math.min(100, Math.round(state.bossHpPct)));
    els.arenaBossHpBar.style.width = `${bossPct}%`;
    els.arenaBossHpText.textContent = `${bossPct}%`;
  }

  function spawnArcadeParticles(x, y, color, count = 8) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
      const speed = 1.5 + Math.random() * 3.5;
      state.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        life: 1,
        color,
        size: 2.5 + Math.random() * 3
      });
    }
  }

  function triggerPowerSurge() {
    if (state.powerCharge < 100 || state.finished) return;
    state.powerCharge = 0;
    sound.playPowerBlast();
    state.slashFlash = 1;
    state.score += 250 * getComboMultiplier();

    const w = els.arcadeCanvas.width || 600;
    const h = els.arcadeCanvas.height || 100;
    state.projectiles.push({
      x: w * 0.22,
      y: h * 0.56,
      vx: 14,
      color: '#f59e0b',
      isSurge: true
    });
    spawnArcadeParticles(w * 0.78, h * 0.55, '#fbbf24', 18);

    const activeLvl = LEVELS.find(l => l.id === state.currentLevelId);
    if (state.mode === 'level' && activeLvl?.isBoss) {
      state.bossHpPct = Math.max(5, state.bossHpPct - 25);
    }

    showToast('⚡', 'POWER SURGE UNLEASHED!', '+250 Bonus Points & Shockwave!');
    updateArcadeHudUI();
    focusTypingArea();
  }

  function renderArcadeCanvas() {
    const canvas = els.arcadeCanvas;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width > 0 && (canvas.width !== Math.floor(rect.width) || canvas.height !== Math.floor(rect.height))) {
      canvas.width = Math.floor(rect.width);
      canvas.height = Math.floor(rect.height);
    }

    const ctx = canvas.getContext('2d');
    const w = canvas.width || 600;
    const h = canvas.height || 100;
    const activeLvl = LEVELS.find(l => l.id === state.currentLevelId) || LEVELS[0];
    const kingdom = KINGDOMS.find(k => k.id === activeLvl.kingdomId) || KINGDOMS[0];

    if (state.started && !state.finished) {
      state.bgScroll += 0.5 + getComboMultiplier() * 0.35;
    }

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, kingdom.skyTop);
    grad.addColorStop(1, kingdom.skyBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    for (let i = 0; i < 18; i++) {
      const sx = ((i * 73 - state.bgScroll * 0.25) % w + w) % w;
      const sy = 10 + ((i * 29) % Math.max(24, h - 42));
      ctx.fillRect(sx, sy, 2, 2);
    }

    const groundY = h - 22;
    ctx.fillStyle = kingdom.groundColor;
    ctx.fillRect(0, groundY, w, 22);
    ctx.strokeStyle = kingdom.accentColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(w, groundY);
    ctx.stroke();

    const progress = state.targetText.length ? Math.min(1, state.cursorIndex / state.targetText.length) : 0;
    const startX = Math.max(48, w * 0.14);
    const endX = Math.min(w - 90, w * 0.78);
    const heroX = startX + (endX - startX) * progress;
    const bobY = state.started && !state.finished ? Math.sin(performance.now() * 0.012) * 3 : 0;
    const heroY = groundY - 16 + bobY;

    const mult = getComboMultiplier();
    if (mult >= 2) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(heroX, heroY, 20 + mult * 2, 0, Math.PI * 2);
      ctx.strokeStyle = mult >= 4 ? '#f97316' : '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();
    }

    ctx.font = '26px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(state.currentUser?.avatar || '🚀', heroX, heroY);

    const targetX = w - 52;
    const targetY = groundY - 18;
    if (state.mode === 'level' && activeLvl.isBoss) {
      const bossShake = state.slashFlash > 0 ? Math.sin(performance.now() * 0.08) * 6 : 0;
      ctx.font = '32px sans-serif';
      ctx.fillText(activeLvl.bossName.split(' ')[0] || '👾', targetX + bossShake, targetY);
    } else {
      ctx.font = '28px sans-serif';
      ctx.fillText('🏁', targetX, targetY);
    }

    for (let i = state.projectiles.length - 1; i >= 0; i--) {
      const p = state.projectiles[i];
      p.x += p.vx;
      ctx.save();
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.isSurge ? 9 : 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      if (p.x > w + 20) state.projectiles.splice(i, 1);
    }

    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.vy += 0.12;
      pt.life -= 0.04;
      if (pt.life <= 0) {
        state.particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, pt.life);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (state.slashFlash > 0) {
      state.slashFlash = Math.max(0, state.slashFlash - 0.08);
    }

    requestAnimationFrame(renderArcadeCanvas);
  }

  function resetSession(generateNew = true) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;

    if (generateNew || !state.targetText) {
      state.targetText = buildTargetText();
    }

    state.charStates = new Array(state.targetText.length).fill('pending');
    state.cursorIndex = 0;
    state.started = false;
    state.finished = false;
    state.startTime = null;
    state.elapsedSeconds = 0;
    state.totalKeystrokes = 0;
    state.correctKeystrokes = 0;
    state.mistakeCount = 0;
    state.keyMistakes = {};

    state.hearts = state.maxHearts;
    state.shields = 1;
    state.combo = 0;
    state.maxCombo = 0;
    state.score = 0;
    state.powerCharge = 0;
    state.bossHpPct = 100;
    state.particles = [];
    state.projectiles = [];
    state.slashFlash = 0;

    els.hiddenInput.value = '';
    els.progressBar.style.width = '0%';
    els.textDisplay.scrollTop = 0;

    const activeLvl = LEVELS.find(l => l.id === state.currentLevelId) || LEVELS[0];
    if (state.mode === 'level' && activeLvl.isBoss) {
      setupFallingGameLevel(activeLvl.id);
    } else {
      state.isFallingGameMode = false;
      state.fallingGameActive = false;
      state.fallingLetters = [];
      els.fallingGameStage.classList.add('hidden');
    }

    renderTargetText();
    updateLiveMetricsUI();
    updateArcadeHudUI();
    highlightNextKeyOnKeyboard();

    els.statusIndicator.className = 'inline-block w-2.5 h-2.5 rounded-full bg-emerald-500';
    els.statusText.textContent = state.isFallingGameMode
      ? 'Game Level ready — press the highlighted letter on screen to start the game!'
      : 'Ready — start typing to dash forward & build your combo!';
  }

  function renderTargetText() {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < state.targetText.length; i++) {
      const ch = state.targetText[i];
      const span = document.createElement('span');
      span.className = 'char-span';
      span.textContent = ch;

      const st = state.charStates[i];
      if (st === 'correct') span.classList.add('char-correct');
      else if (st === 'incorrect') {
        span.classList.add('char-incorrect');
        if (ch === ' ') span.classList.add('char-incorrect-space');
      }

      if (i === state.cursorIndex && !state.finished) {
        span.classList.add('char-current', 'caret-active');
      }
      fragment.appendChild(span);
    }
    els.textDisplay.innerHTML = '';
    els.textDisplay.appendChild(fragment);
  }

  function updateCharacterAt(index) {
    const spans = els.textDisplay.children;
    if (!spans || index < 0 || index >= spans.length) return;
    const span = spans[index];
    const ch = state.targetText[index];
    const st = state.charStates[index];

    span.className = 'char-span';
    if (st === 'correct') span.classList.add('char-correct');
    else if (st === 'incorrect') {
      span.classList.add('char-incorrect');
      if (ch === ' ') span.classList.add('char-incorrect-space');
    }
    if (index === state.cursorIndex && !state.finished) {
      span.classList.add('char-current', 'caret-active');
    }
  }

  function scrollCurrentCharIntoView() {
    const currentSpan = els.textDisplay.children[state.cursorIndex];
    if (!currentSpan) return;
    const containerTop = els.textDisplay.scrollTop;
    const containerHeight = els.textDisplay.clientHeight;
    const spanTop = currentSpan.offsetTop - els.textDisplay.offsetTop;
    const spanHeight = currentSpan.offsetHeight;

    if (spanTop + spanHeight > containerTop + containerHeight - 20) {
      els.textDisplay.scrollTop = spanTop - containerHeight / 2 + spanHeight;
    } else if (spanTop < containerTop) {
      els.textDisplay.scrollTop = Math.max(0, spanTop - 16);
    }
  }

  function startTimer() {
    state.started = true;
    state.startTime = performance.now();
    els.statusIndicator.className = 'inline-block w-2.5 h-2.5 rounded-full bg-sky-500 animate-pulse';
    els.statusText.textContent = 'Typing in progress — keep your eyes on the screen!';

    const isTimedMode = (state.mode === 'words' || state.mode === 'paragraphs') && state.goalType === 'time';

    state.timerInterval = setInterval(() => {
      if (state.finished) return;
      state.elapsedSeconds = (performance.now() - state.startTime) / 1000;

      if (isTimedMode) {
        const remaining = Math.max(0, state.timeLimit - state.elapsedSeconds);
        updateLiveMetricsUI();
        if (remaining <= 0.05) finishSession();
      } else {
        updateLiveMetricsUI();
      }
    }, 100);
  }

  function calculateWPM() {
    if (!state.started || state.elapsedSeconds < 0.25) return 0;
    const elapsedMinutes = Math.max(state.elapsedSeconds / 60, 1 / 60);
    return Math.max(0, Math.round((state.correctKeystrokes / 5) / elapsedMinutes));
  }

  function calculateAccuracy() {
    if (state.totalKeystrokes === 0) return 100;
    return Math.max(0, Math.min(100, Math.round((state.correctKeystrokes / state.totalKeystrokes) * 100)));
  }

  function updateLiveMetricsUI() {
    els.statWpm.textContent = calculateWPM();
    els.statAccuracy.textContent = `${calculateAccuracy()}%`;
    els.statErrors.textContent = state.mistakeCount;

    const isTimedMode = (state.mode === 'words' || state.mode === 'paragraphs') && state.goalType === 'time';

    if (isTimedMode) {
      els.statTimeLabel.textContent = 'Time Left';
      els.statTime.textContent = `${Math.max(0, Math.ceil(state.timeLimit - state.elapsedSeconds))}s`;
      els.progressBar.style.width = `${Math.min(100, (state.elapsedSeconds / state.timeLimit) * 100)}%`;
    } else {
      els.statTimeLabel.textContent = 'Time';
      els.statTime.textContent = `${Math.floor(state.elapsedSeconds)}s`;
      const pct = state.targetText.length ? Math.min(100, (state.cursorIndex / state.targetText.length) * 100) : 0;
      els.progressBar.style.width = `${pct}%`;
    }

    if ((state.mode === 'words' || state.mode === 'paragraphs') && state.goalType === 'words') {
      const typedWords = state.targetText.slice(0, state.cursorIndex).trim().split(/\s+/).filter(Boolean).length;
      els.statWordCounter.textContent = `${Math.min(typedWords, state.wordLimit)}/${state.wordLimit}w`;
    } else {
      els.statWordCounter.textContent = 'Errors';
    }
  }

  function handleKeyDown(e) {
    if (!state.currentUser || state.activeView !== 'practice') return;

    if (
      !els.summaryModal.classList.contains('hidden') ||
      !els.customModal.classList.contains('hidden') ||
      !els.historyModal.classList.contains('hidden')
    ) {
      if (e.key === 'Escape') {
        closeAllModals();
        focusTypingArea();
      }
      return;
    }

    if (state.isFallingGameMode && !state.finished) {
      handleFallingGameKeyDown(e);
      return;
    }

    if (e.key === 'Tab' || e.key === 'Escape') {
      e.preventDefault();
      resetSession(true);
      focusTypingArea();
      return;
    }

    if (state.finished) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (['Shift', 'CapsLock', 'Control', 'Alt', 'Meta', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;

    if (e.key === ' ' || e.code === 'Space') e.preventDefault();
    if (document.activeElement !== els.hiddenInput) focusTypingArea();

    if (e.key === 'Backspace') {
      e.preventDefault();
      if (state.cursorIndex > 0) {
        const oldIndex = state.cursorIndex;
        state.cursorIndex--;
        if (state.charStates[state.cursorIndex] === 'correct') {
          state.correctKeystrokes = Math.max(0, state.correctKeystrokes - 1);
        }
        state.charStates[state.cursorIndex] = 'pending';
        updateCharacterAt(oldIndex);
        updateCharacterAt(state.cursorIndex);
        scrollCurrentCharIntoView();
        highlightNextKeyOnKeyboard();
        updateLiveMetricsUI();
        sound.playClick(false);
        flashVirtualKey('Backspace', true);
      }
      return;
    }

    if (e.key.length !== 1) return;
    e.preventDefault();

    if (!state.started) startTimer();

    const expectedChar = state.targetText[state.cursorIndex];
    const isMatch = e.key === expectedChar;
    state.totalKeystrokes++;

    if (isMatch) {
      state.charStates[state.cursorIndex] = 'correct';
      state.correctKeystrokes++;
      state.combo++;
      if (state.combo > state.maxCombo) state.maxCombo = state.combo;

      const mult = getComboMultiplier();
      state.score += 10 * mult;
      state.powerCharge = Math.min(100, state.powerCharge + 4);

      if (state.combo > 0 && state.combo % 25 === 0) {
        state.shields = Math.min(3, state.shields + 1);
      }

      const activeLvl = LEVELS.find(l => l.id === state.currentLevelId);
      if (state.mode === 'level' && activeLvl?.isBoss && state.targetText.length > 0) {
        const pctPerChar = 100 / state.targetText.length;
        state.bossHpPct = Math.max(0, state.bossHpPct - pctPerChar * (1 + (mult - 1) * 0.25));
      }

      const w = els.arcadeCanvas.width || 600;
      const h = els.arcadeCanvas.height || 100;
      if (state.combo % 3 === 0) {
        state.projectiles.push({
          x: w * 0.25,
          y: h * 0.56,
          vx: 9 + mult,
          color: mult >= 3 ? '#f59e0b' : '#38bdf8',
          isSurge: false
        });
      }
      spawnArcadeParticles(w * 0.22, h * 0.56, '#34d399', 4);

      sound.playClick(e.key === ' ');
      flashVirtualKey(e.code, true);
    } else {
      state.charStates[state.cursorIndex] = 'incorrect';
      state.mistakeCount++;
      state.combo = 0;

      const activeLvl = LEVELS.find(l => l.id === state.currentLevelId);
      const beginnerSafe = state.mode === 'level' && activeLvl && activeLvl.id <= 3 && state.mistakeCount <= 2;

      if (!beginnerSafe) {
        if (state.shields > 0) {
          state.shields--;
        } else if (state.hearts > 1) {
          state.hearts--;
        }
      }

      els.typingContainer.classList.remove('arena-shake');
      void els.typingContainer.offsetWidth;
      els.typingContainer.classList.add('arena-shake');

      const w = els.arcadeCanvas.width || 600;
      const h = els.arcadeCanvas.height || 100;
      spawnArcadeParticles(w * 0.22, h * 0.56, '#f87171', 7);

      const label = expectedChar === ' ' ? 'Space' : expectedChar;
      state.keyMistakes[label] = (state.keyMistakes[label] || 0) + 1;
      sound.playError();
      flashVirtualKey(e.code, false);
    }

    updateArcadeHudUI();

    const prevIdx = state.cursorIndex;
    state.cursorIndex++;
    updateCharacterAt(prevIdx);

    if (state.cursorIndex >= state.targetText.length) {
      updateLiveMetricsUI();
      finishSession();
      return;
    }

    updateCharacterAt(state.cursorIndex);
    scrollCurrentCharIntoView();
    highlightNextKeyOnKeyboard();
    updateLiveMetricsUI();
  }

  /* ---------------------------------------------------------
     14. SESSION COMPLETION & SUMMARY MODAL
  --------------------------------------------------------- */
  function finishSession() {
    if (state.finished) return;
    state.finished = true;
    clearInterval(state.timerInterval);
    state.timerInterval = null;

    state.elapsedSeconds = Math.max(1, state.startTime ? (performance.now() - state.startTime) / 1000 : state.elapsedSeconds);
    const finalWpm = calculateWPM();
    const finalAccuracy = calculateAccuracy();
    const durationSec = Math.round(state.elapsedSeconds);

    Object.values(codeToKeyEl).forEach((el) => el.classList.remove('keycap-next'));
    els.nextKeyBadge.textContent = 'Done';
    els.fingerHint.textContent = '';

    els.statusIndicator.className = 'inline-block w-2.5 h-2.5 rounded-full bg-emerald-500';
    els.statusText.textContent = 'Stage complete! Reviewing your results...';

    const u = state.currentUser;
    if (u) {
      ensureUserDailyReset(u);
      u.dailyStats.dailySessions = (u.dailyStats.dailySessions || 0) + 1;
      u.dailyStats.dailyChars = (u.dailyStats.dailyChars || 0) + state.correctKeystrokes;
      if (finalAccuracy >= 95) {
        u.dailyStats.dailyAcc95 = (u.dailyStats.dailyAcc95 || 0) + 1;
      }
      if (finalWpm >= 25) {
        u.dailyStats.dailyWpm25 = (u.dailyStats.dailyWpm25 || 0) + 1;
      }
    }

    let xpEarned = 25 + Math.round(finalWpm * 0.5) + Math.round(state.maxCombo * 0.5);
    let levelPassed = true;

    if (state.mode === 'level' && u) {
      const lvl = LEVELS.find(l => l.id === state.currentLevelId) || LEVELS[0];
      levelPassed = finalAccuracy >= lvl.minAcc;

      els.sumLevelReward.classList.remove('hidden');

      if (levelPassed) {
        sound.playSuccessFanfare();
        let stars = 1;
        if (finalAccuracy >= lvl.minAcc + 5 && finalWpm >= Math.round(lvl.targetWpm * 0.8)) stars = 2;
        if (finalAccuracy >= 96 && finalWpm >= lvl.targetWpm) stars = 3;

        const prevStars = u.levelStars[lvl.id] || 0;
        if (stars > prevStars) u.levelStars[lvl.id] = stars;

        if (lvl.id >= u.unlockedLevel && lvl.id < LEVELS.length) {
          u.unlockedLevel = lvl.id + 1;
          xpEarned += 40;
        }

        els.sumStatusBadge.textContent = `Stage ${lvl.id} Cleared!`;
        els.sumStatusBadge.className = 'px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-600 dark:text-emerald-400';
        els.sumHeading.textContent = `Victory, ${u.username}!`;
        els.sumStars.textContent = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);
        els.sumLevelMsg.textContent = lvl.id < LEVELS.length
          ? `Stage ${lvl.id + 1} is now unlocked!`
          : 'You conquered all 15 Kingdoms & 150 Stages!';
        els.btnSummaryNext.textContent = lvl.id < LEVELS.length ? `Start Stage ${lvl.id + 1} →` : 'Play Again →';
      } else {
        sound.playError();
        xpEarned = 10;
        els.sumStatusBadge.textContent = `Needs ${lvl.minAcc}% Accuracy`;
        els.sumStatusBadge.className = 'px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/15 text-amber-600 dark:text-amber-400';
        els.sumHeading.textContent = 'Almost There — Retry Stage!';
        els.sumStars.textContent = '☆☆☆';
        els.sumLevelMsg.textContent = `You scored ${finalAccuracy}%. Reach ${lvl.minAcc}% accuracy to unlock Stage ${lvl.id + 1}.`;
        els.btnSummaryNext.textContent = 'Retry Stage →';
      }
      els.sumXpGained.textContent = `+${xpEarned} XP`;
    } else {
      sound.playSuccessFanfare();
      els.sumLevelReward.classList.add('hidden');
      els.sumStatusBadge.textContent = 'Session Complete';
      els.sumHeading.textContent = `Well Done, ${u?.username || 'Typist'}!`;
      els.btnSummaryNext.textContent = 'Next Practice →';
    }

    if (u) {
      u.xp = (u.xp || 0) + xpEarned;
      u.history.unshift({
        id: Date.now(),
        date: new Date().toISOString(),
        mode: state.mode === 'level' ? `Stage ${state.currentLevelId}` : state.mode.toUpperCase(),
        wpm: finalWpm,
        accuracy: finalAccuracy,
        duration: durationSec
      });
      if (u.history.length > 50) u.history = u.history.slice(0, 50);

      persistCurrentUser();
      updateUserHeaderUI();
      evaluateAllMissions(true);
    }

    els.sumWpm.textContent = finalWpm;
    els.sumAccuracy.textContent = finalAccuracy;
    els.sumChars.textContent = state.cursorIndex;
    els.sumMistakes.textContent = state.mistakeCount;
    els.sumDuration.textContent = `${durationSec}s`;

    const sortedWeak = Object.entries(state.keyMistakes).sort((a, b) => b[1] - a[1]).slice(0, 6);
    els.sumWeakKeys.innerHTML = '';
    if (sortedWeak.length === 0) {
      els.sumWeakKeys.innerHTML = `<span class="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl">Flawless! Zero missed keys.</span>`;
    } else {
      sortedWeak.forEach(([k, count]) => {
        const badge = document.createElement('div');
        badge.className = 'flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs font-mono';
        badge.innerHTML = `<kbd class="font-extrabold text-rose-600 dark:text-rose-400">${escapeHtml(k)}</kbd><span class="text-slate-500">×${count}</span>`;
        els.sumWeakKeys.appendChild(badge);
      });
    }

    els.summaryModal.classList.remove('hidden');
  }

  /* ---------------------------------------------------------
     15. HISTORY MODAL RENDERING
  --------------------------------------------------------- */
  function renderHistoryModal() {
    const u = state.currentUser;
    const list = u?.history || [];
    els.histUserTitle.textContent = u?.username || 'Learner';

    if (list.length === 0) {
      els.histBestWpm.textContent = '0';
      els.histAvgWpm.textContent = '0';
      els.histAvgAcc.textContent = '0%';
      els.trendChart.innerHTML = `<div class="w-full h-full flex items-center justify-center text-xs text-slate-400">Complete a session to see your WPM trend!</div>`;
      els.historyList.innerHTML = `<div class="text-center py-8 text-sm text-slate-400">No practice sessions recorded yet.</div>`;
      return;
    }

    els.histBestWpm.textContent = Math.max(...list.map(s => s.wpm));
    els.histAvgWpm.textContent = Math.round(list.reduce((a, b) => a + b.wpm, 0) / list.length);
    els.histAvgAcc.textContent = `${Math.round(list.reduce((a, b) => a + b.accuracy, 0) / list.length)}%`;

    const recent = [...list].slice(0, 15).reverse();
    const maxWpm = Math.max(40, ...recent.map(r => r.wpm));
    els.trendChart.innerHTML = '';

    recent.forEach((item) => {
      const pct = Math.max(14, Math.round((item.wpm / maxWpm) * 100));
      const wrap = document.createElement('div');
      wrap.className = 'flex-1 h-full flex flex-col items-center justify-end';
      wrap.innerHTML = `
        <div style="height:${pct}%" title="${item.wpm} WPM • ${item.accuracy}%" class="w-full max-w-[26px] rounded-t-md bg-gradient-to-t from-sky-500 to-indigo-400"></div>
        <span class="text-[10px] font-mono text-slate-400 mt-1">${item.wpm}</span>
      `;
      els.trendChart.appendChild(wrap);
    });

    els.historyList.innerHTML = list.map((item) => {
      const d = new Date(item.date);
      const dateStr = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ' ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
      return `
        <div class="flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200/70 dark:border-slate-800 text-xs sm:text-sm">
          <div>
            <div class="font-bold text-slate-800 dark:text-white">${escapeHtml(item.mode)}</div>
            <div class="text-[11px] text-slate-400">${dateStr} • ${item.duration}s</div>
          </div>
          <div class="flex items-center gap-4 font-mono">
            <div><span class="font-extrabold text-sky-500">${item.wpm}</span> <span class="text-[11px] text-slate-400">WPM</span></div>
            <div><span class="font-extrabold text-emerald-500">${item.accuracy}%</span> <span class="text-[11px] text-slate-400">Acc</span></div>
          </div>
        </div>
      `;
    }).join('');
  }

  /* ---------------------------------------------------------
     16. HELPERS & EVENT LISTENERS
  --------------------------------------------------------- */
  function focusTypingArea() {
    els.hiddenInput.focus({ preventScroll: true });
    els.focusOverlay.classList.add('hidden');
  }

  function closeAllModals() {
    els.summaryModal.classList.add('hidden');
    els.customModal.classList.add('hidden');
    els.historyModal.classList.add('hidden');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function bindEvents() {
    els.tabSignup.addEventListener('click', () => setAuthTab('signup'));
    els.tabLogin.addEventListener('click', () => setAuthTab('login'));

    els.authForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const rawName = els.authUsername.value.trim();
      const pin = els.authPin.value.trim();
      if (!rawName) {
        showAuthError('Please enter your name or username.');
        return;
      }

      const users = loadAllUsers();
      const key = rawName.toLowerCase();

      if (state.authTab === 'signup') {
        if (users[key]) {
          showAuthError('That username already exists. Switch to "Sign In" or pick another name.');
          return;
        }
        if (!pin) {
          showAuthError('Please set a PIN / password for your account.');
          return;
        }
        const newUser = createDefaultUser(rawName, state.selectedAvatar, pin);
        loginUser(newUser);
      } else {
        const existing = users[key];
        if (!existing) {
          showAuthError('Account not found. Please create a new profile first.');
          return;
        }
        if (!pin) {
          showAuthError('Please enter your password / PIN to open this account.');
          return;
        }
        if (existing.pin && existing.pin !== pin) {
          showAuthError('Incorrect password / PIN. Please try again.');
          return;
        }
        if (!existing.pin) {
          existing.pin = pin;
          users[key] = existing;
          saveAllUsers(users);
        }
        loginUser(existing);
      }
    });

    els.btnGuestLogin.addEventListener('click', () => {
      const guest = createDefaultUser('Guest Learner', '🎓', '');
      guest.isGuest = true;
      loginUser(guest);
    });

    els.btnLogout.addEventListener('click', logoutUser);

    els.navPractice.addEventListener('click', () => switchView('practice'));
    els.navLevels.addEventListener('click', () => switchView('levels'));
    els.navMissions.addEventListener('click', () => switchView('missions'));
    els.activeMissionPill.addEventListener('click', () => switchView('missions'));
    els.btnOpenLevelMap.addEventListener('click', () => switchView('levels'));
    els.btnBackLevels.addEventListener('click', () => switchView('practice'));
    els.btnBackMissions.addEventListener('click', () => switchView('practice'));

    els.btnPrevLevel.addEventListener('click', () => {
      if (state.currentLevelId > 1) {
        state.currentLevelId--;
        renderControlsUI();
        resetSession(true);
        focusTypingArea();
      }
    });

    els.btnNextLevel.addEventListener('click', () => {
      const maxUnlocked = state.currentUser?.unlockedLevel || 1;
      if (state.currentLevelId < maxUnlocked && state.currentLevelId < LEVELS.length) {
        state.currentLevelId++;
        renderControlsUI();
        resetSession(true);
        focusTypingArea();
      }
    });

    els.modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = btn.dataset.mode;
        renderControlsUI();
        if (state.mode === 'custom') {
          els.customTextarea.value = state.customText;
          els.customError.classList.add('hidden');
          els.customModal.classList.remove('hidden');
          els.customTextarea.focus();
        } else {
          resetSession(true);
          focusTypingArea();
        }
      });
    });

    els.goalTypeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.goalType = btn.dataset.goaltype;
        renderControlsUI();
        resetSession(true);
        focusTypingArea();
      });
    });

    els.btnEditCustom.addEventListener('click', () => {
      els.customTextarea.value = state.customText;
      els.customError.classList.add('hidden');
      els.customModal.classList.remove('hidden');
      els.customTextarea.focus();
    });

    els.btnSaveCustom.addEventListener('click', () => {
      const val = els.customTextarea.value.replace(/\s+/g, ' ').trim();
      if (val.length < 10) {
        els.customError.classList.remove('hidden');
        return;
      }
      state.customText = val;
      els.customModal.classList.add('hidden');
      resetSession(true);
      focusTypingArea();
    });

    const closeCustom = () => {
      els.customModal.classList.add('hidden');
      resetSession(true);
      focusTypingArea();
    };
    els.btnCloseCustom.addEventListener('click', closeCustom);
    els.btnCancelCustom.addEventListener('click', closeCustom);

    els.typingContainer.addEventListener('click', focusTypingArea);
    els.focusOverlay.addEventListener('click', focusTypingArea);

    els.hiddenInput.addEventListener('blur', () => {
      const anyModal =
        !els.summaryModal.classList.contains('hidden') ||
        !els.customModal.classList.contains('hidden') ||
        !els.historyModal.classList.contains('hidden');
      if (!anyModal && !state.finished && state.activeView === 'practice') {
        els.focusOverlay.classList.remove('hidden');
      }
    });

    els.hiddenInput.addEventListener('focus', () => {
      els.focusOverlay.classList.add('hidden');
    });

    window.addEventListener('keydown', handleKeyDown);

    els.btnRestart.addEventListener('click', () => {
      resetSession(true);
      focusTypingArea();
    });

    els.btnTheme.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      focusTypingArea();
    });

    els.btnSound.addEventListener('click', () => {
      sound.enabled = !sound.enabled;
      applySoundUI();
      if (sound.enabled) sound.playClick(false);
      focusTypingArea();
    });

    els.btnKeyboardToggle.addEventListener('click', () => {
      state.showKeyboard = !state.showKeyboard;
      applyKeyboardVisibility();
      focusTypingArea();
    });

    els.btnSummaryNext.addEventListener('click', () => {
      els.summaryModal.classList.add('hidden');
      if (state.mode === 'level') {
        const unlocked = state.currentUser?.unlockedLevel || 1;
        if (state.currentLevelId < unlocked && state.currentLevelId < LEVELS.length) {
          state.currentLevelId++;
        }
        renderControlsUI();
      }
      resetSession(true);
      focusTypingArea();
    });

    els.btnSummaryRepeat.addEventListener('click', () => {
      els.summaryModal.classList.add('hidden');
      resetSession(false);
      focusTypingArea();
    });

    els.btnCloseSummary.addEventListener('click', () => {
      els.summaryModal.classList.add('hidden');
      resetSession(true);
      focusTypingArea();
    });

    els.btnHistory.addEventListener('click', () => {
      renderHistoryModal();
      els.historyModal.classList.remove('hidden');
    });
    els.btnCloseHistory.addEventListener('click', () => {
      els.historyModal.classList.add('hidden');
      focusTypingArea();
    });
    els.btnDoneHistory.addEventListener('click', () => {
      els.historyModal.classList.add('hidden');
      focusTypingArea();
    });
    els.btnClearHistory.addEventListener('click', () => {
      if (state.currentUser) {
        state.currentUser.history = [];
        persistCurrentUser();
        updateUserHeaderUI();
        renderHistoryModal();
      }
    });
  }

  /* ---------------------------------------------------------
     17. BOOTSTRAP APPLICATION
  --------------------------------------------------------- */
  function runSplashScreen() {
    const splashEl = document.getElementById('splash-screen');
    if (!splashEl) return;
    setTimeout(() => {
      splashEl.remove();
    }, 2000);
  }

  function init() {
    runSplashScreen();
    applyTheme();
    applySoundUI();
    applyKeyboardVisibility();
    buildVirtualKeyboard();
    renderAvatarPicker();
    renderSavedProfiles();
    bindEvents();
    if (els.btnPowerSurge) {
      els.btnPowerSurge.addEventListener('click', triggerPowerSurge);
    }
    requestAnimationFrame(renderArcadeCanvas);
    requestAnimationFrame(renderFallingGameCanvas);

    const users = loadAllUsers();
    setAuthTab(Object.keys(users).length > 0 ? 'login' : 'signup');
  }

  init();
})();