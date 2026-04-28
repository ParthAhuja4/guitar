import { useState, useEffect } from "react";

// ─── PERSISTENCE ──────────────────────────────────────────────────────────────
const STORAGE_KEY = "ka_fingerstyle_v1";
function loadState() {
  try {
    const r = localStorage.getItem(STORAGE_KEY);
    return r ? JSON.parse(r) : {};
  } catch {
    return {};
  }
}

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600&family=DM+Mono:wght@400;500&family=Bebas+Neue&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #06070b; color: #f8f1e7; font-family: 'Cormorant Garamond', Georgia, serif; font-size: 18px; line-height: 1.65; text-rendering: optimizeLegibility; }
  ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #0d0e14; }
  ::-webkit-scrollbar-thumb { background: #2a2a35; border-radius: 3px; }
  .fade-in { animation: fadeIn 0.35s ease forwards; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  .expand-btn { transition: transform 0.25s ease; }
  .expand-btn.open { transform: rotate(45deg); }
  .slide-open { animation: slideOpen 0.25s ease forwards; }
  @keyframes slideOpen { from { opacity: 0; max-height: 0; } to { opacity: 1; max-height: 2000px; } }
  .nav-pill { transition: all 0.2s ease; cursor: pointer; white-space: nowrap; }
  .nav-pill:hover { opacity: 0.85; }
  .card-hover { transition: border-color 0.2s ease, transform 0.2s ease; cursor: pointer; }
  .card-hover:hover { transform: translateX(4px); }
  .resource-tag { transition: all 0.15s ease; }
  .resource-tag:hover { opacity: 0.8; transform: scale(0.97); }
  .milestone-row { transition: opacity 0.2s, color 0.2s; cursor: pointer; }
  .milestone-row:hover .check-box { border-color: #fff !important; }
  .check-box { transition: all 0.2s ease; }
  .tab-link { cursor: pointer; transition: all 0.2s; }
  .tab-link:hover { opacity: 0.8; }
  .sess-btn { transition: all 0.18s ease; border: none; cursor: pointer; }
  .sess-btn:hover { opacity: 0.85; transform: scale(1.05); }
  .progress-bar-track { background: #141420; border-radius: 99px; overflow: hidden; }
  .progress-bar-fill { border-radius: 99px; transition: width 0.4s ease; }
  .stat-chip { border-radius: 4px; font-family: 'DM Mono', monospace; font-size: 22px; letter-spacing: 0.5px; }
  .reset-btn { transition: opacity 0.2s; cursor: pointer; }
  .reset-btn:hover { opacity: 0.7; }
  .bpm-badge { font-family: 'DM Mono', monospace; font-size: 12px; letter-spacing: 0.8px; border-radius: 2px; padding: 3px 8px; }
  .priority-dot { width: 5px; height: 5px; border-radius: 50%; flex-shrink: 0; margin-top: 7px; }
  .finger-badge { font-family: 'DM Mono', monospace; font-size: 13px; letter-spacing: 1.2px; padding: 3px 9px; border-radius: 2px; font-weight: 500; }
  .pima-glyph { font-family: 'Bebas Neue', sans-serif; font-size: 28px; letter-spacing: 4px; }
`;

// ─── DATA ─────────────────────────────────────────────────────────────────────
const LEVEL_META = [
  {
    id: 0,
    label: "Level 0",
    name: "Right-Hand Setup",
    tagline: "Learn hand position, nail care, and clean tone.",
    color: "#f5c542",
    duration: "20–30 min/day · ~3 weeks",
  },
  {
    id: 1,
    label: "Level 1",
    name: "Thumb Independence",
    tagline: "Make the thumb steady before adding more notes.",
    color: "#4ade80",
    duration: "30–45 min/day · ~4 weeks",
  },
  {
    id: 2,
    label: "Level 2",
    name: "Two-Voice Playing",
    tagline: "Play bass and melody together without losing either one.",
    color: "#60a5fa",
    duration: "40–55 min/day · ~5 weeks",
  },
  {
    id: 3,
    label: "Level 3",
    name: "First Fingerstyle Songs",
    tagline: "Put the parts together in real songs.",
    color: "#c084fc",
    duration: "55–65 min/day · ~6 weeks",
  },
  {
    id: 4,
    label: "Level 4",
    name: "Melody on Top",
    tagline: "Keep the tune clear while the other notes support it.",
    color: "#f87171",
    duration: "60–75 min/day · ~7 weeks",
  },
  {
    id: 5,
    label: "Level 5",
    name: "Build Arrangements",
    tagline: "Turn songs into playable fingerstyle parts.",
    color: "#fb923c",
    duration: "65–80 min/day · ~8 weeks",
  },
  {
    id: 6,
    label: "Level 6",
    name: "Better Chords",
    tagline: "Use fuller chords and smoother chord changes.",
    color: "#22d3ee",
    duration: "75–90 min/day · ~10 weeks",
  },
  {
    id: 7,
    label: "Level 7",
    name: "Advanced Texture",
    tagline: "Add harmonics, percussive sounds, and detail.",
    color: "#e879f9",
    duration: "80–100 min/day · ~12 weeks",
  },
  {
    id: 8,
    label: "Level 8",
    name: "Your Own Voice",
    tagline: "Arrange songs in your own style and sound.",
    color: "#f4a261",
    duration: "90–120 min/day · ongoing",
  },
];

const LEVELS_DATA = [
  // ── LEVEL 0 ──────────────────────────────────────────────────────────────────
  {
    goal: "Build the physical foundation that fingerstyle guitar lives on. Every Kenneth Acoustic performance rests on PIMA mechanics. Speed, songs, and beauty come later — correct hand position and injury-free technique come now. This level is non-negotiable.",
    showcase: {
      song: "Ode to Joy (Beethoven)",
      why: "Single-line melody on strings 1–2 using free stroke. Simple enough to focus entirely on hand position and tone quality — the fingerstyle fundamentals in pure form.",
      target:
        "Clean, even tone on every note. Consistent nail-pad contact. No tension anywhere in the right arm.",
    },
    schedule: [
      {
        week: "Week 1",
        theme: "Hand Position & First Sounds",
        items: [
          {
            days: "Day 1–2",
            focus: "Classical Position & Right-Hand Arch",
            bpm: null,
            priority: true,
            tasks: [
              "Classical seated position: guitar on LEFT leg, neck angled up at ~45°. This is the fingerstyle position. Own it.",
              "Right forearm rests on the lower bout — NOT the elbow on the rim. Forearm contact point is the soft part, mid-arm.",
              "Right wrist: slightly raised, arched — like your hand is hovering over a ball. Not collapsed, not hyperextended.",
              "Fingers naturally curve toward the strings. A straight finger kills tone — the curl is everything.",
              "Check in a mirror: can you see the arch of your right wrist? If not, raise it until you can.",
              "Spend 10 minutes just holding the position. No playing. Build the physical awareness first.",
            ],
            tip: "The wrist arch is the most critical habit in all of fingerstyle. A collapsed wrist = flat tone, no power, eventual injury. This is the one thing that separates people who sound like Kenneth Acoustic from people who don't.",
          },
          {
            days: "Day 3–4",
            focus: "PIMA — Meet Your Right Hand",
            bpm: null,
            priority: true,
            tasks: [
              "P = Pulgar (thumb). Plays strings 6, 5, 4 (and sometimes 3). Angled downward, slightly toward headstock.",
              "I = Índice (index finger). Plays string 3. Tip-to-nail contact point.",
              "M = Medio (middle finger). Plays string 2. Slightly longer reach than I.",
              "A = Anular (ring finger). Plays string 1. Your melody voice.",
              "Rest each finger on its assigned string right now and just feel the string under each fingertip.",
              "Say aloud: 'P-6, I-3, M-2, A-1' ten times. Engrave this mapping.",
              "IMPORTANT: No pick ever. From this day forward, your right hand IS the instrument.",
            ],
            tip: "The PIMA string assignments aren't arbitrary — they place the melody (A on string 1) at the top and the bass (P on strings 4-6) at the bottom, just like a piano. You are now a small orchestra.",
          },
          {
            days: "Day 5–6",
            focus: "Rest Stroke (Apoyando) — The Foundation",
            bpm: null,
            tasks: [
              "Rest stroke: after plucking, your finger comes to REST on the next string. I plucks string 3, comes to rest on string 2.",
              "Motion comes from the base knuckle, NOT the fingertip joint. Think of the whole finger moving as one unit.",
              "Pluck string 3 with I — feel the string give, follow through until I rests on string 2. Hold there.",
              "Repeat on every individual finger: I on 3→rest on 2, M on 2→rest on 1, A on 1→no string to rest on (free stroke here).",
              "Use rest stroke for melody notes where power and projection matter.",
              "Practice 5 min rest stroke only — 100 plucks per finger minimum. Quantity builds the muscle memory.",
            ],
            tip: "Rest stroke = more volume, more tone, less effort. Classical guitarists use it for melodies. Kenneth uses it when he wants that note to SING over everything else. Learn it deeply.",
          },
          {
            days: "Day 7",
            focus: "Free Stroke (Tirando) — The Other Half",
            bpm: null,
            tasks: [
              "Free stroke: pluck and your finger curls back INTO your palm — it does NOT rest on the next string.",
              "Same base-knuckle motion — but the trajectory curves upward and inward toward the palm.",
              "Free stroke is quieter but more flexible — used when you need to play multiple strings without blocking them.",
              "Alternate rest/free on string 2 with M: feel the difference in volume and tone. Document what you hear.",
              "Rest stroke for melody. Free stroke for arpeggios where multiple strings ring simultaneously.",
              "Record yourself doing 50 rest strokes then 50 free strokes. Watch back and check that your finger doesn't fly outward.",
            ],
            tip: "Most of what Kenneth plays is free stroke in the arpeggios, with occasional rest strokes on melody notes that need to POP. Both are essential. Start distinguishing them now.",
          },
        ],
      },
      {
        week: "Week 2",
        theme: "Nails, Tone & Individual Fingers",
        items: [
          {
            days: "Day 1–2",
            focus: "Nail Care — The Fingerstyle Non-Negotiable",
            bpm: null,
            priority: true,
            tasks: [
              "Right hand nails: grow P, I, M, A to approximately 1–2mm past the fingertip. These are your plectrums.",
              "Left hand nails: keep ALL nails short — even 1mm of nail creates dead notes on the fretboard.",
              "Shape right-hand nails to match the NATURAL CURVE of your fingertip. File from the side, not straight across.",
              "Use 400-grit sandpaper or a nail buffer — smooth the edge until it catches no fibers. Run the nail across fabric to test.",
              "Nail care is weekly maintenance from now on. Budget 5 minutes every Sunday.",
              "Recommended tools: Glass nail file (lasts forever, gentle), 400-grit sandpaper, cuticle oil for flexibility.",
            ],
            tip: "Without nails, fingerstyle sounds like a dull thud. With poorly shaped nails, it clicks and catches. With properly shaped nails, you can produce the warm-bright hybrid tone Kenneth gets — both resonant and articulate. This is not optional.",
          },
          {
            days: "Day 3–4",
            focus: "P Thumb — Tone and Trajectory",
            bpm: "50 BPM",
            tasks: [
              "Thumb (P) uses a downward stroke — the tip-and-nail glides across the string and continues down.",
              "Thumb should NOT bend inward at the joint during the stroke — it extends slightly, like pointing.",
              "Pluck strings 6, 5, 4 individually with P. Aim for a warm, round tone — not a bright click.",
              "Metronome at 50 BPM: P on 6, rest, P on 5, rest, P on 4, rest. One per beat.",
              "The thumb's natural angle should be slightly diagonal — not perpendicular to the strings.",
              "Record and listen: does each bass note sound the SAME? Consistency of tone is the goal.",
            ],
            tip: "The thumb is the backbone of everything you'll ever play. Kenneth's bass lines feel inevitable because his thumb is completely autonomous — it doesn't need conscious thought. That starts here, at 50 BPM, with nothing else happening.",
          },
          {
            days: "Day 5–7",
            focus: "I, M, A Individual Tone Exercises",
            bpm: "50 BPM",
            tasks: [
              "I on string 3: 10 free strokes, listen for consistent tone. Then 10 rest strokes. Hear the difference.",
              "M on string 2: same drill. M tends to be slightly stronger — work to match volume with I.",
              "A on string 1: this is your melody finger. It needs the clearest, most projecting tone. Work it hard.",
              "Sequence: A (string 1) 20 times → M (string 2) 20 times → I (string 3) 20 times → P (string 6) 20 times.",
              "All four fingers in sequence without stopping: A-M-I-P-I-M-A, open strings, metronome at 50 BPM.",
              "The goal: every finger sounds equally clear, equally timed. Weak fingers (usually A and I) need more reps.",
            ],
            tip: "Ring finger (A) and index (I) are almost always the weakest in a beginning fingerstyle player. They decide the ceiling of your technique. Double their practice time relative to middle and thumb.",
          },
        ],
      },
      {
        week: "Week 3",
        theme: "First Music — Consolidation",
        items: [
          {
            days: "Day 1–3",
            focus: "Left Hand Introduction + Open String Patterns",
            bpm: "50–60 BPM",
            tasks: [
              "Left-hand setup: thumb behind neck roughly behind middle finger. Curved fingers on tips.",
              "First chord shape: Am (x02210). Press with minimal pressure — test each string individually for buzz.",
              "Hold Am. Right hand: P(bass 5)–A(1)–M(2)–I(3). Play each finger separately, then together in order.",
              "Alternating open: 6 strings descending (E-A-D-G-B-e) with P only, then back up. Even tempo at 60 BPM.",
              "No buzzes allowed before moving on. A buzzing note means left-hand position needs correction.",
              "Injury check: wrists feel neutral? Shoulders relaxed? Any ache in the forearm = stop immediately and stretch.",
            ],
            tip: "The left hand is exactly like any acoustic guitar. But fingerstyle demands the cleanest fretting possible because you can't hide a muted note with strumming. Every note must ring clearly.",
          },
          {
            days: "Day 4–7",
            focus: "Ode to Joy — Showcase Preparation",
            bpm: "60 BPM",
            tasks: [
              "Learn Ode to Joy melody on strings 1–2 only. Notes: E4-E4-F4-G4-G4-F4-E4-D4-C4-C4-D4-E4-E4-D4-D4.",
              "Use A (ring) for string 1 notes, M (middle) for string 2 notes. Free stroke throughout.",
              "Play ONE note per metronome click at 60 BPM. No rushing. Each note must be clean before you add the next.",
              "Learn the full 16-note phrase. Then loop it: end connects back to the start. Loop 10 times cleanly.",
              "Add open bass note with P on string 6 on beat 1 of each bar only. Two voices now.",
              "Record the full piece. Listen: is every note even volume? Is your thumb bass note clean? This is your graduation piece.",
            ],
            tip: "Ode to Joy sounds simple — and it is. That's why it's perfect. When simple music sounds beautiful, it means your technique is working. When it sounds uneven or weak, you've identified exactly what to fix. Play it until it sounds beautiful.",
          },
        ],
      },
    ],
    routine: [
      {
        block: "Posture & Wrist Check",
        time: "2 min",
        focus: "Mirror check: wrist arch, forearm position, relaxed shoulders",
      },
      {
        block: "Thumb (P) Warm-Up",
        time: "5 min",
        focus:
          "P on strings 6, 5, 4 — 50 BPM, 20 strokes per string, even tone",
      },
      {
        block: "I-M-A Individual Drills",
        time: "8 min",
        focus:
          "Each finger on its assigned string, free + rest stroke, 50 reps each",
      },
      {
        block: "PIMA Sequence (open strings)",
        time: "5 min",
        focus:
          "P-I-M-A ascending pattern, 60 BPM, focus on ring finger projection",
      },
      {
        block: "Ode to Joy Melody",
        time: "8 min",
        focus: "16-note phrase, clean, even, with P bass on beat 1",
      },
      {
        block: "Free Play & Exploration",
        time: "5 min",
        focus: "No goals — explore sounds that feel good. Stay curious.",
      },
    ],
    skills: [
      {
        name: "Classical Position & Ergonomics",
        points: [
          "Guitar on LEFT leg with a footstool or guitar support — neck angles up at ~45°",
          "Forearm rests on lower bout at the soft mid-forearm area — NOT the elbow",
          "Right wrist: arched, as if hovering over a ball — never collapsed",
          "Right fingers: naturally curved at rest. Straightening them kills technique.",
          "Left thumb: behind the neck, roughly behind the middle finger",
          "Both shoulders: relaxed and level. Rising shoulder = tension = injury risk.",
          "Use a mirror or phone camera from Day 1 — your sense of position will lie to you",
        ],
        resources: [
          "🎥 Paul Davids — 'Classical Guitar Hand Position for Fingerstyle Players'",
          "🎥 Toni Belfatti — 'Right Hand Technique for Fingerstyle Guitar' (YouTube)",
          "📱 Film yourself from behind and from the right side — check wrist arch",
        ],
      },
      {
        name: "PIMA — The Fingerstyle Alphabet",
        points: [
          "P (Pulgar/thumb): strings 6, 5, 4. Downward stroke, slight diagonal angle.",
          "I (Índice/index): string 3. Curls inward after stroke.",
          "M (Medio/middle): string 2. Usually strongest finger — control its volume.",
          "A (Anular/ring): string 1. Your melody voice. Weakest finger — requires the most training.",
          "In classical tradition, C (chico/pinky) is rarely used in standard fingerstyle",
          "Standard fingering maps melody to A (top), inner harmony to M/I, bass to P",
          "PIMA labeling is used in all classical and fingerstyle TABs — learn it as notation",
        ],
        resources: [
          "🎥 Kenneth Acoustic — Watch any performance video and track which finger plays what",
          "🎥 Petteri Sariola — 'Fingerstyle Basics' (YouTube) — demonstrates PIMA independence",
          "📖 Frederick Noad 'Solo Guitar Playing' Vol.1 — the classical foundation that underlies all fingerstyle",
        ],
      },
      {
        name: "Rest Stroke vs Free Stroke",
        points: [
          "Rest stroke (apoyando): finger lands on adjacent string after plucking — more volume, more projection",
          "Free stroke (tirando): finger curls back into palm without touching next string — less volume, more flexible",
          "Use rest stroke: melody notes that need to sing above everything else",
          "Use free stroke: arpeggio passages where all strings must ring simultaneously",
          "Both strokes originate from the BASE knuckle — not the fingertip joint",
          "Common mistake: letting the finger fly outward on free stroke. It must curl INWARD toward the palm.",
          "Kenneth's tone comes from mostly free stroke arpeggios with occasional rest-stroke melody accents",
        ],
        resources: [
          "🎥 Segovia Archives — 'The Right Hand Technique of Andrés Segovia' — the definitive demonstration",
          "🎥 Paul Davids — 'Free Stroke vs Rest Stroke — Which One?' (YouTube)",
        ],
      },
      {
        name: "Nail Care for Fingerstyle",
        points: [
          "Right hand (P, I, M, A): grow nails 1–2mm past fingertip. These replace the pick.",
          "Left hand: ALL nails cut short — even 0.5mm of nail creates dead notes",
          "Shape right-hand nails to mirror the natural curve of each fingertip",
          "File from the side of the nail (not perpendicular) for a smooth ramp",
          "Test: run each nail across silk or a fine fabric — no snagging allowed",
          "Tools: glass nail file (best) or quality metal file + 400-grit micro sandpaper",
          "If you break a nail: use a tea bag + super glue emergency repair for immediate sessions",
        ],
        resources: [
          "🎥 Tonebase Guitar — 'The Complete Guide to Guitar Nails for Fingerstyle'",
          "🎥 Adam Rafferty — 'Fingernail Care for Fingerstyle Guitar' (YouTube)",
        ],
      },
      {
        name: "Tuning & Guitar Setup for Fingerstyle",
        points: [
          "Tune before every session. Fingerstyle exposes every pitch inaccuracy ruthlessly.",
          "Action (string height): fingerstyle benefits from slightly lower action than strumming — talk to a luthier",
          "String gauge: 0.011–0.013 acoustic phosphor bronze gives the warmth Kenneth's tone uses",
          "Nail-friendly saddle: bone or synthetic bone saddle produces better tone transfer than plastic",
          "GuitarTuna (free app) — clip-on tuner (Snark or D'Addario NS Micro) for accuracy",
          "Clean your strings after every session — extended life, better tone",
        ],
        resources: [
          "📱 GuitarTuna (free iOS/Android) — visual tuning for beginners",
          "🎥 Phillip McKnight — 'Guitar Setup for Fingerstyle Players' (YouTube)",
        ],
      },
    ],
    milestones: [
      "Hold correct classical position for 5 minutes — no posture collapse, wrist arch maintained",
      "Name P, I, M, A and their assigned strings instantly without hesitation",
      "Execute 50 clean rest strokes with I (finger on string 3), all clear tone, no clicking nails",
      "Execute 50 clean free strokes with A (ring finger), consistent projection",
      "Right-hand nails shaped and smooth — no snagging on fabric test",
      "Play Ode to Joy (16-note melody) with A+M on strings 1–2, P on string 6 on beat 1, at 60 BPM",
    ],
    repertoire: [
      {
        song: "Ode to Joy",
        artist: "Beethoven",
        skills:
          "A+M melody on strings 1–2, P bass on beat 1, free stroke focus",
      },
      {
        song: "Mary Had a Little Lamb",
        artist: "Traditional",
        skills:
          "Single-string melody on string 1 using A only — pure rest stroke drill",
      },
      {
        song: "Simple Gifts",
        artist: "Traditional Shaker Hymn",
        skills:
          "Melody on strings 1–2, A and M alternating, open bass notes with P",
      },
    ],
  },

  // ── LEVEL 1 ──────────────────────────────────────────────────────────────────
  {
    goal: "The thumb becomes an independent bass voice. This is the single most important conceptual leap in fingerstyle: P holds down a repeating bass pattern while I, M, A do something completely different above it. When this clicks, you will understand everything Kenneth does.",
    showcase: {
      song: "Scarborough Fair (Traditional)",
      why: "Classic Am/G/C/D folk piece with steady alternating P bass and a simple I-M-A melody above. The definitive beginner fingerstyle song — melodic, beautiful, achievable.",
      target:
        "P alternates bass without conscious thought while I-M play the melody. Two voices, fully independent.",
    },
    schedule: [
      {
        week: "Week 1",
        theme: "The Alternating Bass — P Alone",
        items: [
          {
            days: "Day 1–3",
            focus: "P Alternating on Open Strings",
            bpm: "50 BPM",
            priority: true,
            tasks: [
              "Alternating bass pattern with P only: string 6 → string 4 → string 6 → string 4. Repeat indefinitely.",
              "Metronome 50 BPM. P on string 6 on beat 1, P on string 4 on beat 2. Like a heartbeat.",
              "Keep P motion IDENTICAL on both strings — same angle, same force, same tone quality.",
              "Eyes closed exercise: play P alternating for 2 full minutes. Thumb must become automatic.",
              "Switch to A string root: P alternating on strings 5 → 4 (for chords rooted on A string).",
              "Goal for Day 3: alternating P pattern is completely automatic — no conscious thought required.",
            ],
            tip: "The alternating bass is the heartbeat of fingerstyle guitar. Every Kenneth Acoustic song has it underneath everything else. If your thumb requires conscious attention, it will steal focus from your melody. The thumb must become a robot.",
          },
          {
            days: "Day 4–7",
            focus: "P Alternating Over Am and C Chords",
            bpm: "55 BPM",
            tasks: [
              "Hold Am chord (x02210). P alternates: string 5 (root) → string 4 → string 5 → string 4.",
              "Do NOT let fretting hand pressure drop. The chord must ring even as P moves between strings.",
              "Hold C chord (x32010). P alternates: string 5 (root) → string 4 → string 5 → string 4.",
              "Practice chord transition Am → C while keeping P alternating. This is hard. Slow down until it's clean.",
              "Metronome test: 16 beats of Am with alternating P, then 16 beats of C — P never stops.",
              "Record: does your bass pattern pause when you change chords? If yes, that pause is your practice target.",
            ],
            tip: "The moment the bass pauses during a chord change, the illusion of 'one person sounding like a full band' breaks. The bass NEVER stops. This is the core skill. Spend all the time you need here.",
          },
        ],
      },
      {
        week: "Week 2",
        theme: "Adding the Top Strings",
        items: [
          {
            days: "Day 1–3",
            focus: "P Bass + A Melody (Two Voices)",
            bpm: "50 BPM",
            priority: true,
            tasks: [
              "Pattern: P(bass 5)...A(string 1). P plays beat 1, A plays beat 2. Two fingers, two beats, two voices.",
              "Over Am: let the Am chord ring under both P and A. You're hearing bass + melody simultaneously.",
              "Synchronization drill: P and A TOGETHER on beat 1 (pinch technique), then separate. Feel the pinch.",
              "Pinch = P and one finger strike SIMULTANEOUSLY. P+A, P+M, P+I — all are pinches. Kenneth uses these constantly.",
              "Practice pinches: 20 slow pinches P+A on open strings. Aim for both strings to sound at exactly the same instant.",
              "Key insight: the PINCH is what locks melody into a rhythmic groove. No pinch = melody floats unanchored.",
            ],
            tip: "The pinch (P + finger simultaneously) is Kenneth Acoustic's rhythmic glue. In 'Let Her Go,' 'Fly Me to the Moon,' and virtually every arrangement, the bass and the melody land together on the downbeat. This creates the groove.",
          },
          {
            days: "Day 4–7",
            focus: "P-I-M-A Over Am — First Full Pattern",
            bpm: "50–60 BPM",
            tasks: [
              "Pattern: P(6) - I(3) - M(2) - A(1). Four beats, four fingers. Over open strings first.",
              "At 50 BPM, play this pattern for 5 full minutes. Every note must sound. Stop at any buzz.",
              "Over Am chord: P(5) - I(3) - M(2) - A(1). Four notes, four different strings, all ringing together.",
              "Over C chord: same pattern, same fingers. The P moves to string 5, the rest stays identical.",
              "Transition Am → C while maintaining P-I-M-A. The pattern does NOT stop during the change.",
              "Speed target: 60 BPM clean before moving on. Don't rush it — this pattern is the engine of everything.",
            ],
            tip: "P-I-M-A is not just an exercise. In its basic form, it IS the Kenneth Acoustic approach. Bass, inner string, middle string, melody. Everything he does is a variation of this fundamental architecture.",
          },
        ],
      },
      {
        week: "Week 3",
        theme: "Scarborough Fair — Song Work",
        items: [
          {
            days: "Day 1–3",
            focus: "Chord Progression & Bass Notes",
            bpm: "55 BPM",
            tasks: [
              "Scarborough Fair progression: Am / G / C / Am / G / Em / Am. Learn chord shapes cleanly.",
              "For each chord, identify the ROOT string for P: Am→5, G→6, C→5, Em→6.",
              "Play only P (alternating bass) through the full progression. No other fingers yet. Bass only.",
              "Listen: does the bass line sound musical by itself? Each root note should feel like a destination.",
              "Add I on string 3 on every other beat. Two voices now: bass + one inner string.",
              "Do not rush to add melody. The bass must be solid first. This is the entire philosophy.",
            ],
            tip: "Learning a song inside-out means adding voices one at a time. Kenneth doesn't think 'bass-melody-harmony' as a simultaneous whole — he built them separately until they became simultaneous. You do the same.",
          },
          {
            days: "Day 4–7",
            focus: "Scarborough Fair — Full Fingerpicking",
            bpm: "55–65 BPM",
            tasks: [
              "Add M (string 2) to the pattern. Now playing P-I-M through the chord progression.",
              "Add melody notes on string 1 with A on beat 3 of each bar. Four voices.",
              "Melody notes for Scarborough Fair: A4-A4-G4-A4 / B4-A4-G4-A4 (approximate — learn by ear or tab).",
              "Full pattern: P(root)-I(3)-M(2)-A(melody). Over Am, G, C, Em changes.",
              "Target tempo: 65 BPM clean. No pauses in bass, no buzzing, melody audible above bass.",
              "Record the full song. Listen back: can you hear all four voices? Does the melody stand out? This is your Level 1 graduation.",
            ],
            tip: "When you listen back and can hear the bass AND the melody as separate voices — that's the moment. That's the fundamental fingerstyle magic. Every Kenneth Acoustic video is just a more elaborate version of this same miracle.",
          },
        ],
      },
      {
        week: "Week 4",
        theme: "Consolidation & Level-Up Prep",
        items: [
          {
            days: "Every Day",
            focus: "Full Level 1 Daily Routine",
            bpm: "60–70 BPM",
            priority: true,
            tasks: [
              "5 min — Right-hand warm-up: PIMA on open strings, rest + free strokes, slow and deliberate",
              "8 min — P alternating bass drill: Am → C → G → Em, no stopping, metronome at 60–70 BPM",
              "10 min — Scarborough Fair: full performance, then isolate any section that's less than clean",
              "5 min — Pinch technique: P+A, P+M, P+I — 20 pinches each, match timing precisely",
              "5 min — Song exploration: try the P-I-M-A pattern over any chord you know",
              "5 min — Listen to Kenneth Acoustic 'Fly Me to the Moon' — identify when the bass and melody land together",
            ],
            tip: "Start actively listening to Kenneth Acoustic with analytical ears. In every video, try to identify: what is the thumb doing? Where does the melody land? Where do they play together (pinch)? Your ear is training alongside your hands.",
          },
        ],
      },
    ],
    routine: [
      {
        block: "PIMA Warm-Up (open strings)",
        time: "5 min",
        focus: "P-I-M-A pattern, free stroke, 60 BPM — every note even volume",
      },
      {
        block: "P Alternating Bass Drill",
        time: "8 min",
        focus: "Am→C→G→Em with P only, then add one finger at a time",
      },
      {
        block: "Pinch Technique",
        time: "5 min",
        focus:
          "P+A, P+M, P+I — 20 simultaneous pinches each, perfect synchronization",
      },
      {
        block: "Scarborough Fair — Full Run",
        time: "10 min",
        focus: "Full song, isolate any chord change where bass hesitates",
      },
      {
        block: "New Chord Exploration",
        time: "5 min",
        focus: "Apply P-I-M-A to any chord: Em, G, D. Same pattern, new chord.",
      },
      {
        block: "Active Listening",
        time: "5 min",
        focus: "Kenneth Acoustic video — count bass notes, find the pinches",
      },
    ],
    skills: [
      {
        name: "Alternating Bass — The Thumb Automation",
        points: [
          "Alternating bass: P alternates between ROOT string and a lower/higher string on every beat",
          "Classic pattern: root (beat 1) → fifth string (beat 2) → root (beat 3) → fifth string (beat 4)",
          "For E-string rooted chords (Em, G): alternate between strings 6 and 4",
          "For A-string rooted chords (Am, C, D): alternate between strings 5 and 4",
          "The pattern NEVER pauses during chord transitions — the left hand adapts around P",
          "Test of mastery: carry on a conversation while playing alternating bass. If you can, it's automated.",
          "Travis picking is the full evolution of this — alternating P bass with I+M playing melody",
        ],
        resources: [
          "🎥 Tommy Emmanuel — 'How I Learned Fingerstyle' (YouTube) — best explanation of bass independence",
          "🎥 Gareth Evans — 'Alternating Bass Tutorial for Beginners' (YouTube)",
          "🎥 Chet Atkins — any live performance. The inventor of the alternating bass in modern fingerstyle.",
        ],
      },
      {
        name: "The Pinch Technique",
        points: [
          "Pinch: thumb (P) and a finger (usually A or M) strike their strings SIMULTANEOUSLY",
          "Creates a bass note + melody note landing at exactly the same instant",
          "This is the rhythmic anchor of fingerstyle arrangements — without it, melody floats unrooted",
          "Common pinch pairs: P+A (bass + high melody), P+M (bass + mid melody)",
          "Kenneth Acoustic uses pinches on strong beats (1 and 3) constantly in his arrangements",
          "To practice: place P on string 5, A on string 1. Pluck both. Are they truly simultaneous?",
          "Record yourself at close distance — any gap between P and A will be audible",
        ],
        resources: [
          "🎥 Adam Rafferty — 'How to Play Fingerstyle Guitar' Part 1–3 (YouTube, free)",
          "🎥 Michael Chapdelaine — 'Fingerpicking Guitar Technique' (fundamental drills)",
        ],
      },
      {
        name: "Open Chord Shapes for Fingerstyle",
        points: [
          "Am (x02210): P on string 5, I on 3, M on 2, A on 1 — the essential fingerstyle chord",
          "C (x32010): P on string 5 — note string 6 is NOT played in fingerstyle C",
          "G (320003): P alternates 6→4, the G major bass range is the lowest and most resonant",
          "Em (022000): P on string 6, richest-sounding open chord in standard tuning",
          "D (xx0232): P on string 4 only — never play strings 5 or 6 with D chord",
          "In fingerstyle, every string you play must be part of the chord or melody. No accidental strings.",
          "Chord clarity test: hold each chord and pluck every assigned string individually — all must ring",
        ],
        resources: [
          "🎥 Justin Guitar — Open Chord module (for shapes) — then apply to fingerstyle patterns",
          "🌐 Songsterr.com — fingerstyle tab for Scarborough Fair and other folk classics",
        ],
      },
    ],
    milestones: [
      "P alternating bass on Am and C chords for 2 minutes without stopping — completely automatic",
      "Clean P+A pinch: both strings sound at exactly the same instant, 20 consecutive times",
      "P-I-M-A pattern over Am → C → G → Em at 65 BPM, no pauses between chords",
      "Scarborough Fair: full song performance, bass running continuously, melody audible above bass",
      "Identify the bass note and melody note by ear in a Kenneth Acoustic performance (any song)",
    ],
    repertoire: [
      {
        song: "Scarborough Fair",
        artist: "Traditional / Simon & Garfunkel",
        skills:
          "Alternating P bass, P-I-M-A pattern, Am/G/C/Em progression, melody on string 1",
      },
      {
        song: "The House of the Rising Sun",
        artist: "The Animals",
        skills:
          "P-I-M-A classic Am pattern — every fingerstyle player's first real song",
      },
      {
        song: "Dust in the Wind",
        artist: "Kansas",
        skills:
          "Alternating P bass + I-M picking pattern — teaches thumb-finger independence over Am/G",
      },
      {
        song: "Tears in Heaven",
        artist: "Eric Clapton",
        skills:
          "Travis-style picking over A/E/F#m — iconic fingerstyle phrasing",
      },
    ],
  },

  // ── LEVEL 2 ──────────────────────────────────────────────────────────────────
  {
    goal: "Bass and melody become truly simultaneous and independent. You now think in two separate musical lines at once. This is where many self-taught players plateau forever — you will not. The Travis picking style unlocks everything Kenneth does.",
    showcase: {
      song: "The House of the Rising Sun (The Animals)",
      why: "The fingerstyle classic. Am/C/D/F progression with full P-I-M-A arpeggio pattern. Immediately recognizable, universally loved, technically complete for this level.",
      target:
        "Full P-I-M-A over all chord changes with no rhythmic gaps. Bass and treble voices sound independent.",
    },
    schedule: [
      {
        week: "Week 1–2",
        theme: "Travis Picking Foundation",
        items: [
          {
            days: "Week 1",
            focus: "Travis Picking — The Core Pattern",
            bpm: "50 BPM",
            priority: true,
            tasks: [
              "Travis picking: P alternates bass on every beat while I and M fill in off-beats on treble strings.",
              "Basic pattern (Am chord): P(5)-I(3)-P(4)-M(2). Four notes, two fingers, bass on beats 1+3, treble on 2+4.",
              "This is NOT P-I-M-A sequentially. P and the treble fingers SHARE the beat space.",
              "At 50 BPM: beat 1 = P on 5, beat 2 = I on 3, beat 3 = P on 4, beat 4 = M on 2.",
              "Thumb is on the beat. Treble fingers are on the offbeat. Different rhythmic positions — this is independence.",
              "Practice thumb-only for 2 minutes, then add I for 2 minutes, then add M. Build it layer by layer.",
            ],
            tip: "Travis picking is named after Merle Travis and was perfected by Chet Atkins. It's the technical DNA of Tommy Emmanuel, Chet Atkins, and — filtered through his own voice — Kenneth Acoustic. Learn it right and everything else falls into place.",
          },
          {
            days: "Week 2",
            focus: "Travis Picking Over Chord Changes",
            bpm: "55–65 BPM",
            tasks: [
              "Apply Travis pattern over Am → C: pattern never stops, left hand changes on the downbeat of the new bar.",
              "Apply over G → Em: P shifts from string 6 to string 6 (same for both, E-root), treble stays fixed.",
              "The full House of the Rising Sun progression: Am-C-D-F-Am-C-E-E.",
              "D chord (xx0232): P plays string 4 only on beats 1+3. Treble on strings 2+3 with I+M.",
              "F chord: barre at fret 1 (133211) or partial F (xx3211). P on string 4 or 5. Clean fretting is critical.",
              "At 65 BPM clean: travis pattern through full Am-C-D-F-Am-C-E-E without a single pause. That's the test.",
            ],
            tip: "F chord is the first hard technical challenge. Don't rush past it. A muted F chord in fingerstyle ruins everything — you can't hide partial barres with strumming. Slow down, get it clean, earn the right to play in F.",
          },
        ],
      },
      {
        week: "Week 3",
        theme: "Melody Decoration — Notes Above the Pattern",
        items: [
          {
            days: "Week 3",
            focus: "Adding Melody Notes Into the Pattern",
            bpm: "55 BPM",
            tasks: [
              "Instead of I always playing string 3, occasionally play the melody note on string 1 or 2 with I or M.",
              "This is how Kenneth adds melodic lines — the treble fingers don't always play the same string.",
              "Exercise: standard Travis pattern on Am, then on beat 2 play A (string 1) instead of I (string 3).",
              "The melody note replaces the inner string note — it doesn't add to it. You have finite fingers.",
              "Learn the rising melody of House of the Rising Sun: A3-C4-D4-E4-A4. Find these on strings 1–3.",
              "Integrate melody notes one at a time into the Travis pattern. Don't add the next until the current one is seamless.",
            ],
            tip: "This is the EXACT technique Kenneth uses to make a single guitar sound like a full band. The melody notes are woven into the arpeggio pattern — sometimes where an inner note was, sometimes as an extension. This is the fingerprint of his style.",
          },
        ],
      },
      {
        week: "Week 4–5",
        theme: "House of the Rising Sun — Full Arrangement",
        items: [
          {
            days: "Week 4",
            focus: "Song Assembly — Section by Section",
            bpm: "60 BPM",
            tasks: [
              "Learn intro: Travis pattern over Am for 8 bars — clean, musical, steady. No melody yet.",
              "Add the iconic rising arpeggio line (the melody IS the arpeggio): A3-C4-D4-F4-A4.",
              "Verse section: melody woven into Travis pattern over Am-C-D-F. Hear both voices simultaneously.",
              "E chord section (the turnaround): Travis on E chord (022100), bass alternates 6→4.",
              "Connect all sections: Intro → Verse → Turnaround → back to Intro. One seamless loop.",
              "Record yourself. Listen: do the sections connect smoothly? Does the bass keep going? Is melody audible?",
            ],
            tip: "Learn sections in isolation first. Connect them only when each section is 100% solid. A piece is only as strong as its weakest transition.",
          },
          {
            days: "Week 5",
            focus: "Performance Polish",
            bpm: "65–75 BPM",
            tasks: [
              "Dynamic control: play the intro quieter (piano) and the verse slightly louder (mezzo-forte).",
              "Right-hand position refinement: are you maintaining wrist arch throughout? Check in mirror.",
              "Tempo increase: from 60 → 70 BPM in 5 BPM increments. Earn each increment with clean playthrough.",
              "Add a final fermata (held note) on the last Am chord. Let it ring, then do a controlled P+A pinch to end.",
              "Final performance recording: one take, no stops, from intro to final chord. This is your Level 2 graduation.",
              "Share it. Show one person. The accountability of performance is irreplaceable.",
            ],
            tip: "70–75 BPM at the end of this level means you have earned the right to call yourself a fingerstyle guitarist. Not a beginner learning to play — a fingerstyle guitarist who plays real music. That's what this level is for.",
          },
        ],
      },
    ],
    routine: [
      {
        block: "Right-Hand Warm-Up",
        time: "5 min",
        focus:
          "PIMA open strings, rest + free strokes, slow and deliberate, then gradually speed up",
      },
      {
        block: "Travis Picking Drill",
        time: "10 min",
        focus:
          "Full Travis pattern over Am-C-G-Em at 60 BPM — bass must be fully automatic",
      },
      {
        block: "F Chord Work",
        time: "8 min",
        focus:
          "Barre or partial F: pluck every string individually, eliminate every buzz",
      },
      {
        block: "House of the Rising Sun",
        time: "15 min",
        focus:
          "Section by section, then full run-through. Isolate weakest transition each day.",
      },
      {
        block: "Melody Integration",
        time: "7 min",
        focus:
          "Take any simple melody (3–4 notes) and weave it into Travis pattern over Am",
      },
      {
        block: "Active Listening",
        time: "5 min",
        focus:
          "Kenneth Acoustic 'Fly Me to the Moon' — slow it down to 50% speed and watch the hands",
      },
    ],
    skills: [
      {
        name: "Travis Picking — The Architecture",
        points: [
          "Named after Merle Travis, popularized by Chet Atkins — the backbone of modern fingerstyle",
          "Core: thumb alternates bass on every beat, treble fingers fill the off-beats above",
          "Thumb is metronomically steady — it does NOT respond to what the fingers do",
          "Treble fingers (I, M) are flexible — they can play melody, harmony, or inner strings",
          "The independence of thumb from fingers is the fundamental skill. It must be learned, not assumed.",
          "Full independence test: hum a melody while playing P alternating. If you can do it, you're there.",
          "Every Kenneth Acoustic arrangement is Travis picking elevated to chord melody territory",
        ],
        resources: [
          "🎥 Tommy Emmanuel — 'Fingerstyle Foundations' (YouTube) — the grandmaster demonstrates",
          "🎥 Chet Atkins & Mark Knopfler — 'Neck and Neck' album — study every track",
          "🎥 Gareth Evans — 'Travis Picking Tutorial for Beginners' (YouTube, free)",
        ],
      },
      {
        name: "Barre Chords for Fingerstyle",
        points: [
          "Full barre (all 6 strings): index finger presses across fret — for E-shape chords",
          "Partial barre (strings 1–4): lighter pressure, used for A-shape chords on strings 1–4 only",
          "Fingerstyle barre demand: every barred string must ring cleanly — you'll pluck them individually",
          "F major (133211): the most common partial barre. Index covers strings 1+2, ring+middle+pinky fret the rest.",
          "Practice: barre chord C shape → move to fret 3 (C major), fret 5 (D major) — same shape, different positions",
          "Barre chord tone test: pluck every single string of the chord individually. Fix any dead notes.",
          "Fingerstyle barre requires lighter pressure than strumming — you don't need to press through muting",
        ],
        resources: [
          "🎥 Paul Davids — 'Barre Chords That Actually Work' (YouTube)",
          "🎥 Tonebase — 'The Right Way to Play Barre Chords for Fingerstyle'",
        ],
      },
      {
        name: "Dynamic Control — Volume as Expression",
        points: [
          "Dynamics = variations in volume. The difference between technically impressive and musically moving.",
          "Piano (p): lighter touch, fingers barely brush the strings, P stroke is shallower",
          "Forte (f): deeper nail engagement, follow-through is longer, more deliberate",
          "Natural dynamic arc: intro (soft) → verse (medium) → chorus or climax (full)",
          "Kenneth Acoustic's arrangements feel emotional because of dynamics — not just notes",
          "Practice: play same passage at 3 different volumes. The technique stays identical — only force changes.",
          "Crescendo drill: play a 4-bar phrase that starts at pianissimo and ends at forte. Smooth graduation of force.",
        ],
        resources: [
          "🎥 Thibault Cauvin — any concert performance. Classical-to-fingerstyle dynamics at the highest level.",
          "🎥 Andy McKee — 'Drifting' live — study how volume shapes emotional narrative",
        ],
      },
    ],
    milestones: [
      "Travis picking pattern (P-I-P-M) over Am-C-D-F-E chord changes at 65 BPM, bass uninterrupted",
      "Clean F barre chord: all 6 strings ring clearly when plucked individually",
      "Weave a 3-note melody into Travis picking pattern without disrupting the bass line",
      "House of the Rising Sun: full song, intro to final chord, at 70 BPM, one take",
      "Demonstrate piano (soft) vs. forte (loud) on the same phrase — audible dynamic difference",
    ],
    repertoire: [
      {
        song: "The House of the Rising Sun",
        artist: "The Animals",
        skills: "Travis picking, Am/C/D/F/E progression, melody integration",
      },
      {
        song: "Blackbird (intro section)",
        artist: "The Beatles",
        skills:
          "Paul McCartney's fingerpicking: melody + bass in constant motion on strings 1–4",
      },
      {
        song: "Tears in Heaven",
        artist: "Eric Clapton",
        skills:
          "Travis-style picking over A/E/F#m — iconic melodic phrasing above steady bass",
      },
      {
        song: "Babe I'm Gonna Leave You",
        artist: "Led Zeppelin",
        skills:
          "Fingerpicking intensity: fast P-I-M-A over Am, aggressive dynamics, Jimmy Page style",
      },
    ],
  },

  // ── LEVEL 3 ──────────────────────────────────────────────────────────────────
  {
    goal: "The full PIMA arsenal becomes second nature over a real song repertoire. You now think in three independent musical layers: bass, inner harmony, and melody. Blackbird is your graduation — the first song where people will say 'wait, is that one guitar?'",
    showcase: {
      song: "Blackbird (The Beatles)",
      why: "Paul McCartney's masterpiece is the perfect showcase: melody + bass moving in counterpoint, fingerpicking demanding independent voices, immediately recognizable by any audience. When you play this cleanly, you've arrived.",
      target:
        "Melody clearly audible above bass. Independent voice movement. Clean at 76 BPM (the original tempo).",
    },
    schedule: [
      {
        week: "Week 1–2",
        theme: "P-I-M-A Full Pattern Mastery",
        items: [
          {
            days: "Week 1",
            focus: "The Full PIMA Arpeggio Pattern",
            bpm: "60 BPM",
            priority: true,
            tasks: [
              "Full pattern: P(bass)-I(3)-M(2)-A(1)-M(2)-I(3). Six notes, symmetrical. Ascending then descending.",
              "This is the 'classic fingerpicking' sound you've heard in every fingerstyle song ever. Own it.",
              "Practice over Am for 10 full minutes at 60 BPM. Nothing else. Every note must ring.",
              "Add G → C → Em: same 6-note pattern, only the bass string and chord shape changes.",
              "Speed build: 60 → 65 → 70 BPM in 5 BPM increments. Earn each increment with 2 clean laps.",
              "Common mistake: A finger (ring) gets quiet on the ascent. Target it with extra practice: A alone, 100 reps.",
            ],
            tip: "P-I-M-A-M-I is to fingerstyle what a major scale is to melodic playing — it's the essential vocabulary pattern. Masters use it, beginners use it, everyone uses it. Make it perfect now.",
          },
          {
            days: "Week 2",
            focus: "Pattern Variations + Syncopation",
            bpm: "65 BPM",
            tasks: [
              "Variation 1: P-M-I-A. Opposite order for treble fingers — brighter sound.",
              "Variation 2: P-I-A-M-A-I. A skips over M — creates a rhythmic hiccup, very musical.",
              "Variation 3: P-I-M-A with A held/sustained. Let string 1 ring while I and M continue below it.",
              "Syncopation: play P on beat 1, then A-M-I quickly on the 'and' of beat 1. Creates forward momentum.",
              "Mix variations within a single song. Start with Pattern 1, switch to Pattern 3 for the 'chorus' section.",
              "Record yourself using two different patterns on the same chord. Listen: which sounds more musical to you?",
            ],
            tip: "Pattern variations are how you avoid the 'mechanical' sound that ruins many fingerstyle performances. Kenneth Acoustic mixes patterns constantly — the ear perceives it as expressiveness. You're building that vocabulary now.",
          },
        ],
      },
      {
        week: "Week 3",
        theme: "Blackbird — Technique Breakdown",
        items: [
          {
            days: "Week 3",
            focus: "Blackbird — The Mechanics",
            bpm: "50 BPM",
            priority: true,
            tasks: [
              "Blackbird is in G major, 3/4 time, capo 5 (or no capo — learn the open position first).",
              "The signature element: melody and bass move simultaneously in CONTRARY MOTION (bass goes up, melody goes down or vice versa).",
              "First 4 bars melody: G4-A4-G4-E4-G4-A4. Find these on string 2 (B string) in the G chord region.",
              "Bass movement: open G (string 6) → walking up: G → A → B. This is a walking bass — a new concept.",
              "Practice bass walk alone: open 6 → fret 2 → fret 4 on string 6. Like a cellist walking up.",
              "Now combine: bass note on beat 1, melody note (A finger, string 2) on beat 2, bass continues on beat 3.",
              "At 50 BPM, just the first 4 bars. Do not move on until this is clean.",
            ],
            tip: "Blackbird's genius is the walking bass under a melodic top voice. This is EXACTLY what Kenneth does in every arrangement — bass notes that are themselves melodic, not just rhythmic. Understanding Blackbird means understanding all of fingerstyle.",
          },
        ],
      },
      {
        week: "Week 4–6",
        theme: "Blackbird — Full Song + Polish",
        items: [
          {
            days: "Week 4",
            focus: "Verse and Bridge Sections",
            bpm: "55–65 BPM",
            tasks: [
              "Learn verse section (first 8 bars) completely — bass walk + melody fully integrated.",
              "Bridge section: the chords shift (Am7, C, G/B, A7, Am7). New bass notes. Map each chord's P string.",
              "The big challenge: the sustained high notes while the bass keeps walking. Left-hand stretches are involved.",
              "Practice the stretches slowly: if any position creates pain in the left hand, stop immediately and stretch gently.",
              "Isolate the bridge: practice it 20 times as a loop before reconnecting to the verse.",
              "Transition: verse → bridge → verse. The left hand must shift positions cleanly without hesitation.",
            ],
            tip: "Left-hand stretches that feel uncomfortable will ease over 2–3 weeks of gradual work. Pain that persists or sharpens is injury warning — stop, rest, and consider seeing a physiotherapist who works with musicians.",
          },
          {
            days: "Week 5",
            focus: "Connecting All Sections + Dynamics",
            bpm: "65–72 BPM",
            tasks: [
              "Full song run-through: intro → verse 1 → bridge → verse 2 → outro. One uninterrupted performance.",
              "Dynamic map: intro = mezzo-piano. Verse = mezzo-forte. Bridge = forte. Outro = decreasing to piano.",
              "Add a slight ritardando (slowing) on the last bar before the final chord — musical gesture.",
              "The final chord (G major): let it ring fully. Don't damp it. The natural decay IS the ending.",
              "Record the full performance. How does it feel to listen back? This is your standard for honest self-assessment.",
              "Share the recording with someone. Their reaction to a real fingerstyle performance is irreplaceable feedback.",
            ],
            tip: "The first time someone hears you play Blackbird and asks 'wait, is that one guitar?' — you'll understand why you spent all this time on PIMA fundamentals. That moment is coming.",
          },
          {
            days: "Week 6",
            focus: "Refinement, Speed, & Transition to Level 4",
            bpm: "72–76 BPM",
            tasks: [
              "Target: Blackbird at 76 BPM (original tempo). Earn it in 2 BPM increments — no shortcuts.",
              "Tone refinement: record and identify the weakest-sounding note in the piece. Practice that note 200 times.",
              "Memorize the piece completely — no looking at tab. The music lives in your hands, not on paper.",
              "Start preparing for Level 4: watch Kenneth Acoustic 'Fly Me to the Moon' and identify all the chord shapes.",
              "Listen to Chet Atkins and Tommy Emmanuel arrangements — same architecture as Kenneth, different genre.",
              "Write in your practice journal: what are the 3 specific things that improved most this level?",
            ],
            tip: "Memorization is not optional at this level. Reading tab while playing fingerstyle keeps one part of your brain occupied that should be on dynamics, expression, and listening. Memory frees you to actually play music.",
          },
        ],
      },
    ],
    routine: [
      {
        block: "PIMA Warm-Up (with patterns)",
        time: "5 min",
        focus: "P-I-M-A-M-I over Am-G-C-Em. All variations. 65 BPM.",
      },
      {
        block: "Walking Bass Drill",
        time: "8 min",
        focus:
          "Bass walks on strings 6 and 5: ascending and descending chromatic bass lines",
      },
      {
        block: "Blackbird — Problem Section",
        time: "12 min",
        focus:
          "Isolate the bridge or whichever section is weakest. Fix it first, every day.",
      },
      {
        block: "Blackbird — Full Run",
        time: "10 min",
        focus:
          "One complete performance. Note the weakest moment. That's tomorrow's problem section.",
      },
      {
        block: "New Song Exploration",
        time: "8 min",
        focus:
          "Apply PIMA pattern to a new chord progression — find songs you love and try to play them",
      },
      {
        block: "Kenneth Acoustic Study",
        time: "7 min",
        focus:
          "Watch one video at 50% speed. Identify: which finger plays the melody? Where are the pinches?",
      },
    ],
    skills: [
      {
        name: "Walking Bass Lines",
        points: [
          "Walking bass: P doesn't just alternate between two fixed notes — it moves scalewise between chord roots",
          "Creates the sound of a bassist 'walking' between chords — extremely musical and professional-sounding",
          "Basic walk: from Am to C, bass can walk A → B → C on strings 5 and 4",
          "Chromatic approach note: the note one half-step below the destination root — creates tension → resolution",
          "Walking bass elevates a simple chord progression from mechanical to compositional",
          "Kenneth uses walking bass constantly — listen for the bass movement between his chord changes",
          "Practice: play Am for 4 beats with walking bass (A-B-C-D) then arrive on D chord on the downbeat",
        ],
        resources: [
          "🎥 Adam Rafferty — 'Stevie Wonder Fingerstyle' lessons — walking bass in every arrangement",
          "🎥 Tommy Emmanuel — 'Fingerstyle Arrangement Tips' (YouTube)",
        ],
      },
      {
        name: "The Capo — Your Key-Changing Tool",
        points: [
          "Capo raises all string pitches by 1 semitone per fret — allows open-position shapes in any key",
          "Capo at fret 5: standard shapes sound 5 semitones higher. G shape at capo 5 = C in concert pitch.",
          "Kenneth Acoustic uses capo on many arrangements — it allows him to keep open-string resonance in any key",
          "Critical understanding: capo changes the pitch, NOT the fingering. You use the same shapes.",
          "Common Kenneth Acoustic capo positions: 2, 4, 5, 7 — gives access to most popular song keys",
          "Never use capo as a shortcut — use it as a tool to get the best voicings in the right key",
          "Capo placement: directly behind the fret bar, as close as possible without buzzing",
        ],
        resources: [
          "🎥 Kenneth Acoustic — watch his video descriptions. He often lists his capo position.",
          "🌐 Capo calculator: chordsheets.com/capo-calculator — enter a song's key and your preferred shapes",
        ],
      },
      {
        name: "Contrary Motion & Voice Leading",
        points: [
          "Contrary motion: when bass goes up, melody goes down (or vice versa) — creates a sense of two independent lines",
          "Parallel motion: bass and melody move in the same direction — more harmonious, less independent-sounding",
          "Voice leading: each voice (bass, inner, melody) moves to the nearest note in the next chord",
          "Blackbird demonstrates contrary motion: the walking bass ascends while the melody descends in sections",
          "Good voice leading = smooth, singable lines in every voice, not just the melody",
          "Kenneth's arrangements feel orchestral because every voice has its own melodic logic",
          "Practice: take any chord change (Am → C) and find the smoothest movement for bass, inner note, and melody note independently",
        ],
        resources: [
          "🎥 Adam Neely — 'Voice Leading for Guitarists' (YouTube — high quality music theory)",
          "🎥 Paul Davids — 'The Magic of Voice Leading on Guitar' (YouTube)",
        ],
      },
    ],
    milestones: [
      "P-I-M-A-M-I pattern over any 4-chord progression at 70 BPM, bass fully automatic",
      "Walking bass: walk from Am to G using 4 bass notes through the transition, musically smooth",
      "Blackbird verse section: melody + walking bass simultaneously, no pauses, at 65 BPM",
      "Blackbird: complete performance from memory at 76 BPM (original tempo), dynamics included",
      "Identify contrary motion in Blackbird: specifically name which bars bass and melody move in opposite directions",
    ],
    repertoire: [
      {
        song: "Blackbird",
        artist: "The Beatles",
        skills:
          "Walking bass, melody-bass contrary motion, 3/4 timing, fingerstyle independence",
      },
      {
        song: "Classical Gas",
        artist: "Mason Williams",
        skills:
          "PIMA at full speed, classical fingerstyle technique, exciting showcase piece",
      },
      {
        song: "Norwegian Wood",
        artist: "The Beatles",
        skills:
          "3/4 fingerpicking, melody in Dorian mode, beautiful minimalist arrangement",
      },
      {
        song: "Angie",
        artist: "The Rolling Stones",
        skills:
          "Am arpeggios with melody, Richards-style open fingerstyle, lyrical phrasing",
      },
      {
        song: "Wish You Were Here",
        artist: "Pink Floyd",
        skills:
          "Iconic 12-string-style pattern on 6-string, intro riff, alternating bass",
      },
    ],
  },

  // ── LEVEL 4 ──────────────────────────────────────────────────────────────────
  {
    goal: "True chord melody: the melody lives on the highest note of every chord voicing. Bass runs below, inner strings provide harmony. One guitar sounds like piano + bass + guitar simultaneously. This is the direct technical approach Kenneth Acoustic uses.",
    showcase: {
      song: "Fly Me to the Moon (Frank Sinatra / Kenneth Acoustic)",
      why: "Kenneth's own arrangement is the target. Timeless melody, clear jazz harmony, and exactly the chord-melody technique this level teaches. When you can play this, you understand his entire method.",
      target:
        "Melody note is always the highest note played. Bass is always present. Harmony fills the middle. Performance-ready.",
    },
    schedule: [
      {
        week: "Week 1–2",
        theme: "Chord Melody Concept & First Voicings",
        items: [
          {
            days: "Week 1",
            focus: "What Chord Melody IS — The Architecture",
            bpm: null,
            priority: true,
            tasks: [
              "Chord melody definition: melody note = HIGHEST string in the chord voicing. Always. Without exception.",
              "If the melody note is on string 1 (high E), your chord voicing uses strings 6→1 with the melody on top.",
              "If the melody note is on string 2 (B), the chord voicing stops at string 2 — do NOT play string 1.",
              "Study a simple example: C major chord, melody note = E4 (string 1, fret 0). Open C chord works.",
              "Now: melody note = G4 (string 1, fret 3). Now your C chord must include string 1, fret 3 as the top note.",
              "Chord voicing is SELECTED based on where the melody note falls — not the other way around.",
              "Write down: Am chord. Melody note is A4 (string 1, fret 5). What chord shape reaches string 1, fret 5?",
            ],
            tip: "This is the fundamental insight of chord melody playing — and the exact reason Kenneth's arrangements sound so complete. The melody dictates the voicing. The bass supports the root. The inner strings fill with harmony. This is the architecture.",
          },
          {
            days: "Week 2",
            focus: "First Chord Melody Exercise — Am Scale",
            bpm: "60 BPM",
            tasks: [
              "Play A natural minor scale on string 1 only: 0-1-3-5-7-8-10-12. Just the melody, no bass yet.",
              "For each scale note, find an Am-family chord voicing that has that note on string 1 (highest).",
              "Add bass note (P on string 5) simultaneously with each melody note. Two voices.",
              "Add one inner string (M on string 2 or 3) to harmonize each melody note. Three voices.",
              "You have now harmonized a scale with chord tones — this is the fundamental chord melody exercise.",
              "Goal: Am scale, harmonized, at 60 BPM. Each 'chord' is just 3 notes: bass + inner + melody.",
            ],
            tip: "Harmonizing a scale with chord tones is what professional arrangers do on paper. You're doing it physically on the guitar. This exercise, practiced daily, builds the harmonic instinct Kenneth has internalized over years.",
          },
        ],
      },
      {
        week: "Week 3–4",
        theme: "Fly Me to the Moon — Melody First",
        items: [
          {
            days: "Week 3",
            focus: "Melody Alone — Internalize the Tune",
            bpm: "60 BPM",
            tasks: [
              "Before harmonizing: play the melody of Fly Me to the Moon on ONE string (string 1 and 2 only).",
              "Melody: E4-D4-C4-A3-A3-G3-F3-E3... (first phrase). Learn by ear from the recording. No shortcuts.",
              "Sing the melody as you play it. If you can't sing it, you haven't internalized it. Singing = understanding.",
              "Identify where the melody note falls on which string: map out the full melody before adding chords.",
              "Write out (or tab) the melody note positions. Circle any melody note above the 5th fret on string 1.",
              "Those high melody notes are where you'll need chord voicings that reach far up the neck — plan ahead.",
            ],
            tip: "Never start harmonizing a song you can't sing. If you don't know the melody cold, you'll be solving two problems at once (where is this note? + which chord goes here?) instead of one. Melody first. Always.",
          },
          {
            days: "Week 4",
            focus: "Adding Bass + Basic Harmony",
            bpm: "55 BPM",
            tasks: [
              "Fly Me to the Moon chord progression: Am7-Dm7-G7-Cmaj7-F-Dm7-E7-Am. Classic ii-V-I jazz changes.",
              "For each chord in the progression: (1) identify melody note, (2) find it on string 1 or 2, (3) add bass with P.",
              "Start with just P (bass) + A (melody note). Two voices, no inner harmony yet.",
              "Add one inner string with M: choose a chord tone that harmonizes the melody — 3rd or 5th of the chord.",
              "If the melody note is the root, inner voice = major 3rd. If melody = 3rd, inner voice = root. Basic voice logic.",
              "Week 4 target: full Fly Me to the Moon progression with bass + melody + one inner voice at 55 BPM.",
            ],
            tip: "The ii-V-I (Dm7-G7-Cmaj7 or Am7-Dm7-Gmaj7) is the DNA of jazz harmony. Kenneth uses it in Fly Me to the Moon and countless arrangements. Understanding this one progression unlocks a huge percentage of his repertoire.",
          },
        ],
      },
      {
        week: "Week 5–7",
        theme: "Full Chord Melody + Performance",
        items: [
          {
            days: "Week 5",
            focus: "Full Voicings — Three Voices Throughout",
            bpm: "60 BPM",
            tasks: [
              "For every chord, aim for: P (bass on root or 5th), inner voice on string 3 or 2, melody on string 1 or 2.",
              "Exception: some melody notes require you to drop the inner voice to avoid running out of fingers.",
              "When melody moves quickly (eighth notes), you may need to use arpeggiated motion rather than a full pinch.",
              "Chord melody texture: slow melodic moments = full simultaneous chord. Fast melodic moments = arpeggio texture.",
              "Kenneth uses this mix constantly — full chords on long notes, arpeggios on passing notes.",
              "Full progression with full voicings at 60 BPM. Record yourself. Does the melody stand out clearly?",
            ],
            tip: "The melody must ALWAYS be the loudest voice. In a chord melody arrangement, if the bass or inner string overpowers the melody, the arrangement fails. Practice tilting the right hand so A (melody finger) produces slightly more volume than P and I.",
          },
          {
            days: "Week 6",
            focus: "Fills, Embellishments & Kenneth's Decorations",
            bpm: "65 BPM",
            tasks: [
              "Fills: on long held melody notes, add a single bass line movement or inner string arpeggio to fill the space.",
              "Example: melody holds C4 for 4 beats. While it holds, bass walks C-D-E. Very musical.",
              "Hammer-on embellishments: on melody notes, add a quick hammer-on grace note from the fret below.",
              "Pull-off embellishments: add a pull-off from the melody note to one fret below — creates a sighing effect.",
              "Kenneth uses these decorations constantly: the melody note is held while the other voices add interest.",
              "Add 2 fills and 2 hammer-on embellishments to Fly Me to the Moon. Mark where in the arrangement they sit.",
            ],
            tip: "Embellishments are the difference between playing a song and interpreting it. Kenneth Acoustic sounds like himself — not like a MIDI playback — because he adds these personal touches. This is where your voice starts to emerge.",
          },
          {
            days: "Week 7",
            focus: "Performance Readiness",
            bpm: "70–80 BPM",
            tasks: [
              "Target performance tempo for Fly Me to the Moon: 80 BPM (relaxed swing, like Frank Sinatra's version).",
              "Full performance: intro (first 8 bars) → A section → B section ('In other words') → A repeat → outro.",
              "Dynamics: intro = piano. Main theme = mezzo-forte. 'In other words' = forte. Final chord = pianissimo held note.",
              "Record the final performance. Compare to Kenneth Acoustic's version. What does he do that you don't? Write it down.",
              "Performance goal: someone who knows the song should immediately recognize it from your playing alone.",
              "This is your Level 4 graduation. Play it for someone who knows the original song.",
            ],
            tip: "When a non-guitarist immediately recognizes a melody you're playing on a solo guitar — that is the gold standard of chord melody success. Not technical approval from guitar players. Recognition from regular listeners.",
          },
        ],
      },
    ],
    routine: [
      {
        block: "Chord Melody Scale Exercise",
        time: "8 min",
        focus:
          "Harmonize Am scale, one inner voice + bass, 60 BPM. All notes ring clearly.",
      },
      {
        block: "Voicing Search Drill",
        time: "7 min",
        focus:
          "Take a random melody note. Find 3 different chord voicings that place it on top.",
      },
      {
        block: "Fly Me to the Moon — Problem Section",
        time: "15 min",
        focus:
          "Identify the chord change with least clean voicing. Work it until it's the best-sounding.",
      },
      {
        block: "Fly Me to the Moon — Full Run",
        time: "10 min",
        focus: "One complete performance. Melody must be audible throughout.",
      },
      {
        block: "Embellishment Practice",
        time: "5 min",
        focus:
          "Hammer-ons and pull-offs on string 1 melody notes. 20 reps each type.",
      },
      {
        block: "Kenneth Acoustic Study",
        time: "5 min",
        focus:
          "Watch Fly Me to the Moon specifically. Map his voicings. Can you identify his bass notes?",
      },
    ],
    skills: [
      {
        name: "Chord Melody Architecture",
        points: [
          "Rule 1: melody note is ALWAYS the highest note in the chord voicing. Without exception.",
          "Rule 2: bass note (P) is always the root or fifth of the chord — it defines the harmony.",
          "Rule 3: inner voices (I, M) fill with chord tones — 3rd, 5th, 7th of the chord.",
          "Voicing selection: choose chord fingerings based on where the melody note falls, not comfort.",
          "Three-note chord melody: bass + inner + melody = P + M or I + A. Minimal but complete.",
          "Four-note chord melody: bass + two inner + melody = P + I + M + A. Full orchestral sound.",
          "When melody moves fast: reduce voicing complexity. When melody holds: add inner voice movement.",
        ],
        resources: [
          "🎥 Kenneth Acoustic — 'Fly Me to the Moon' performance video. Study every chord shape.",
          "🎥 Ted Greene — any lesson video. The pioneer of chord melody on guitar. Essential study.",
          "📖 Joe Pass — 'Chord Solos' (book) — the definitive printed resource on jazz chord melody",
        ],
      },
      {
        name: "Jazz Harmony Basics for Fingerstyle",
        points: [
          "Major 7th chord (maj7): the most beautiful basic jazz sound. Cmaj7 = C-E-G-B.",
          "Minor 7th chord (m7): warm, flowing. Am7 = A-C-E-G.",
          "Dominant 7th chord (7): tension-creating. G7 = G-B-D-F. Wants to resolve.",
          "The ii-V-I: Dm7 → G7 → Cmaj7. This is jazz's harmonic grammar. Learn it in every key.",
          "Extensions: add 9ths, 11ths, 13ths to chord voicings — creates the 'lush' jazz sound Kenneth uses.",
          "Kenneth's signature sound comes from these jazz voicings under lyrical melodies from pop/film music.",
          "You don't need to know jazz theory deeply — but you MUST understand the ii-V-I to play his repertoire.",
        ],
        resources: [
          "🎥 Adam Neely — 'Jazz Chords for Beginners' (YouTube — best explanation available)",
          "🎥 Tonebase — 'Jazz Guitar Fundamentals for Fingerstyle' (masterclass series)",
          "📱 iReal Pro — play along with jazz backing tracks in any key. Essential practice tool.",
        ],
      },
      {
        name: "Embellishments — Your Musical Fingerprint",
        points: [
          "Hammer-on: fret a note, then use another left-hand finger to 'hammer' onto a higher fret without re-plucking",
          "Pull-off: the reverse — pull the fretting finger away while a lower fret note is held",
          "Slide: pluck a note, then slide the fretting finger up or down to a new pitch without re-plucking",
          "Vibrato: after fretting, oscillate the string gently sideways for sustained notes — adds emotion",
          "Grace notes: a very fast hammer-on or pull-off immediately before the main melody note",
          "Kenneth uses grace notes constantly — they make his melody phrasing sound 'spoken' rather than mechanical",
          "Practice rule: add embellishments only where they enhance the melody. Never for technical showing-off.",
        ],
        resources: [
          "🎥 Kenneth Acoustic — watch in slow motion (0.25x YouTube speed). Count how many hammer-ons he uses.",
          "🎥 Tommy Emmanuel — 'Guitar Techniques' — embellishment masterclass",
        ],
      },
    ],
    milestones: [
      "Harmonize the Am scale in 3 voices (bass + inner + melody) at 65 BPM — all notes clear",
      "Identify melody note, bass note, and inner voice in any chord of Fly Me to the Moon",
      "Fly Me to the Moon: A section (first 8 bars) with full chord melody voicings at 70 BPM",
      "Fly Me to the Moon: complete performance from memory at 80 BPM — melody audible throughout",
      "Add 3 different embellishments (hammer-on, pull-off, slide) appropriately in Fly Me to the Moon",
    ],
    repertoire: [
      {
        song: "Fly Me to the Moon",
        artist: "Frank Sinatra / Kenneth Acoustic",
        skills:
          "ii-V-I jazz harmony, chord melody voicings, embellishments, jazz phrasing",
      },
      {
        song: "Yesterday",
        artist: "The Beatles",
        skills:
          "F major chord melody, G → Gm chord changes, lyrical melody treatment",
      },
      {
        song: "Misty",
        artist: "Erroll Garner",
        skills:
          "Jazz standard chord melody — classic ii-V-I over a moving melody",
      },
      {
        song: "What a Wonderful World",
        artist: "Louis Armstrong",
        skills:
          "Chord melody with open voicings, beautiful major/minor contrast",
      },
    ],
  },

  // ── LEVEL 5 ──────────────────────────────────────────────────────────────────
  {
    goal: "You learn to think like an arranger. Given any song — pop, film, classical — you can decompose it into bass, melody, and harmony, then reconstruct it for solo fingerstyle guitar. This is Kenneth Acoustic's actual creative process. Let Her Go is your first full original-style arrangement.",
    showcase: {
      song: "Let Her Go (Passenger) — Kenneth Acoustic Style",
      why: "Kenneth's own arrangement of this song is one of his most-viewed videos. You'll analyze his approach, understand his decisions, and build a performance-ready version. This level proves you can arrange, not just learn.",
      target:
        "Full arrangement: melody + bass + harmony, fills between vocal phrases, Kenneth-style embellishments, performance tempo.",
    },
    schedule: [
      {
        week: "Week 1–2",
        theme: "Arrangement Thinking — The Kenneth Method",
        items: [
          {
            days: "Week 1",
            focus: "Decomposing a Song — The Analytical Phase",
            bpm: null,
            priority: true,
            tasks: [
              "Step 1 — Listen to the original. Listen 10 times. Know the melody cold before touching the guitar.",
              "Step 2 — Identify the key (Let Her Go: G major / E minor, capo 2). What is the tonal center?",
              "Step 3 — Map the chord progression: G-D-Em-C. Repeats throughout. Simple progressions = more freedom for melody.",
              "Step 4 — Identify the melody's highest notes and lowest notes. These define your right-hand position range.",
              "Step 5 — Identify fills (musical ideas that occur between vocal phrases). These are where YOUR voice goes.",
              "Step 6 — Watch Kenneth's version at 50% speed. Identify his bass note positions for each chord. Write them down.",
            ],
            tip: "This six-step process IS the arrangement process. Not just for Kenneth's songs — for any song you'll ever want to arrange. Engrave these steps. They will serve you for the rest of your musical life.",
          },
          {
            days: "Week 2",
            focus: "Arrangement Decisions — Building the Template",
            bpm: null,
            tasks: [
              "Key decision: capo position. Capo 2 on Let Her Go lets you use open string resonance in G-D-Em-C shapes.",
              "Bass note map: G chord = P on string 6. D chord = P on string 4. Em = P on string 6. C = P on string 5.",
              "Melody note map: find each melody note of the verse on strings 1 and 2. Tab them out explicitly.",
              "Fill decision: between 'only know you love her when you let her go' — what 3-note fill can you play there?",
              "Fill candidates: a descending run in G major. A simple P-I-M-A arpeggio. A hammer-on phrase. Choose one.",
              "Template result: chord progression + bass notes + melody positions + fill ideas. This is your arrangement skeleton.",
            ],
            tip: "An arrangement skeleton takes 30–60 minutes of analytical work. Most self-taught players skip this completely and wonder why they can't arrange songs. Professional arrangers spend hours on the skeleton before playing one note.",
          },
        ],
      },
      {
        week: "Week 3–4",
        theme: "Building Let Her Go — Section by Section",
        items: [
          {
            days: "Week 3",
            focus: "Verse — Bass + Melody Only",
            bpm: "55 BPM",
            priority: true,
            tasks: [
              "Play only the verse: P bass (alternating) + A melody. No inner voices yet. Two voices only.",
              "The melody of 'Well you only need the light when it's burning low...' — find every note on strings 1–2.",
              "Metronome at 55 BPM: bass alternates through G-D-Em-C while melody notes land at the correct rhythmic positions.",
              "The hardest moment: where the melody leaps upward. Your left hand must shift positions. Practice the shift alone.",
              "20 repetitions of the verse, two voices only, before adding inner harmony. Quality over speed.",
              "Record: can you hear both voices clearly? Does the melody note feel 'above' the bass, like a singer above a bassist?",
            ],
            tip: "Two voices sounding truly independent is harder than three voices played mechanically. Make the two-voice version beautiful before adding complexity. Additions are subtractions if they obscure the melody.",
          },
          {
            days: "Week 4",
            focus: "Adding Inner Harmony + Pre-Chorus/Chorus",
            bpm: "60 BPM",
            tasks: [
              "Inner voice: add M (middle finger) on string 2 or 3 during held melody notes. Chord tones only.",
              "For G chord with inner voice: I on string 3 (open G), M on string 2 (open B). Both are G chord tones.",
              "Chorus: 'Only know you love her when you let her go' — same G-D-Em-C but higher energy. More forceful right hand.",
              "Create a transition fill between verse and chorus: a rising 4-note G major run on strings 2–3.",
              "Fills between phrase endings: as the melody rests, add a P-I-M-A arpeggio fill in the same chord.",
              "Full arrangement draft: verse → pre-chorus → chorus. All three sections connected.",
            ],
            tip: "The chorus needs to feel different from the verse. Don't just play the same texture louder. Change the right-hand pattern: more pinches, more simultaneous voices, maybe a different arpeggio direction. Texture IS dynamics in fingerstyle.",
          },
        ],
      },
      {
        week: "Week 5–6",
        theme: "Fills, Bridge & Performance Assembly",
        items: [
          {
            days: "Week 5",
            focus: "The Bridge & Signature Fills",
            bpm: "65 BPM",
            tasks: [
              "Bridge section: 'Staring at the bottom of your glass...' — new emotional territory. Consider a key-like change.",
              "Signature fill: 4–6 note run that becomes YOUR musical signature in this arrangement. Develop it now.",
              "The fill should: (a) use chord tones of the current chord, (b) connect logically from the previous phrase, (c) set up the next chord.",
              "Practice the fill as a separate lick: 100 repetitions until it's completely automatic. Then insert it.",
              "Arrange a 4-bar intro: play the chorus chord progression with a simple arpeggio before the song begins.",
              "Outro: slow down the final chord, let it ring, add a final fill, end with a natural harmonic or pinch.",
            ],
            tip: "Your signature fill — the musical idea that appears between phrases and creates continuity — is what makes an arrangement YOURS rather than a transcription of someone else's. Every great fingerstyle arranger has one. What's yours?",
          },
          {
            days: "Week 6",
            focus: "Full Performance — Let Her Go",
            bpm: "70–80 BPM",
            tasks: [
              "Target tempo: 80 BPM (matching Passenger's original feel, but arranged for solo guitar).",
              "Full structure: intro (4 bars) → verse 1 → pre-chorus → chorus → verse 2 → chorus → bridge → chorus → outro.",
              "Dynamic arc: intro (soft) → verse (medium) → chorus (full) → bridge (intimate, slightly softer) → final chorus (full) → outro (fading).",
              "Record the final performance. This is your Level 5 graduation. Compare to Kenneth's version — honestly.",
              "Note 3 things he does better. Note 3 things that are genuinely yours. Both lists matter.",
              "Share the recording publicly if you're ready. YouTube, Instagram, TikTok — the accountability is transformative.",
            ],
            tip: "Posting a recording publicly changes everything. Suddenly the practice time has a weight it didn't have before. The fear you feel before posting is exactly the pressure that produces real musicians. Post it.",
          },
        ],
      },
      {
        week: "Week 7–8",
        theme: "Expanding the Arrangement Vocabulary",
        items: [
          {
            days: "Week 7–8",
            focus: "Arrange a Song Completely from Scratch",
            bpm: null,
            tasks: [
              "Choose a song you love that is NOT in this curriculum. Apply the 6-step arrangement process from Week 1.",
              "Requirement: the song must have a clear, singable melody. Avoid ambient or highly complex melodies for now.",
              "Build the arrangement skeleton on paper first. No guitar until the skeleton is complete.",
              "Compare your instinctive arrangement decisions to what Kenneth would likely do. Where do you differ?",
              "Complete a rough first version in 2 weeks. It doesn't need to be perfect — it needs to exist.",
              "This arrangement is YOURS. Note how different it feels from transcribing someone else's arrangement.",
            ],
            tip: "Your first original arrangement will be rough. That's irrelevant. What matters is that you now have a process. The process can be refined. The absence of process cannot. Do it now, improve it later.",
          },
        ],
      },
    ],
    routine: [
      {
        block: "Arrangement Analysis",
        time: "5 min",
        focus:
          "Listen to a new Kenneth Acoustic video. Map his bass notes for the first 8 bars.",
      },
      {
        block: "Let Her Go — Section Drill",
        time: "12 min",
        focus:
          "Isolate the weakest section. That section only. Fix it before running the full song.",
      },
      {
        block: "Let Her Go — Full Performance",
        time: "10 min",
        focus:
          "One take, intro to outro. Log the tempo and any mistakes for the session record.",
      },
      {
        block: "Original Arrangement Work",
        time: "15 min",
        focus:
          "Work on your own arrangement: skeleton first, then instrument it section by section.",
      },
      {
        block: "Fill Development",
        time: "8 min",
        focus:
          "Develop 2–3 different fills for the same harmonic moment. Choose the most musical.",
      },
    ],
    skills: [
      {
        name: "The Arrangement Process — 6 Steps",
        points: [
          "Step 1: Listen to the original 10+ times. Know the melody before touching the guitar.",
          "Step 2: Identify the key and tonal center. Determine capo position for best open-string access.",
          "Step 3: Map the chord progression. Identify root notes for P bass on each chord.",
          "Step 4: Map melody note positions on strings 1–2. Note any large position shifts.",
          "Step 5: Identify fills — the spaces between phrases. Plan what you'll play in those spaces.",
          "Step 6: Build a skeleton (structure chart: intro/verse/chorus/bridge/outro) before playing anything.",
          "This process separates arrangers from transcribers. Transcribers copy someone else's arrangement. Arrangers create.",
        ],
        resources: [
          "🎥 Kenneth Acoustic — 'How I Arrange Songs for Fingerstyle Guitar' (if available on his channel)",
          "🎥 Marcos Kaiser — fingerstyle arrangement tutorials (excellent systematic approach)",
          "🎥 Tonebase — 'The Art of Fingerstyle Arrangement' masterclass series",
        ],
      },
      {
        name: "Bass Walking & Voice Leading in Arrangements",
        points: [
          "Walking bass between chords: find the 2–4 notes that connect one root to the next most smoothly",
          "Common walk: G to C → bass walks G-A-B-C on strings 6/5. Completely natural sounding.",
          "Chromatic approach: the note one half-step below the destination. Creates tension → resolution.",
          "Contrary motion in arrangements: when bass walks UP, melody phrase walks DOWN. Powerful sound.",
          "Inner voice leading: each middle string note should move to the nearest chord tone in the next chord.",
          "All three voices moving smoothly = orchestral sound from a single guitar.",
          "Kenneth's arrangements feel 'composed' because every voice is doing something musical, not just filling space.",
        ],
        resources: [
          "🎥 Ben Eller — 'Voice Leading for Guitarists' (YouTube, comprehensive)",
          "🎥 Frank Vignola — 'Chord Melody Made Easy' (practical, guitaristic approach)",
        ],
      },
      {
        name: "Fills — The Arranger's Conversation",
        points: [
          "A fill is a musical phrase that occupies the space after a melody phrase ends and before the next one begins",
          "Fills are where YOUR voice lives in an arrangement. They're not in the original song — you create them.",
          "Good fill criteria: (1) uses chord tones of current or approaching chord, (2) connects phrase to phrase, (3) matches emotional weight of the section",
          "Fill types: ascending runs (hopeful, energetic), descending runs (settling, conclusive), arpeggios (lush, flowing), single-note hooks (simple, memorable)",
          "Develop 3 fills for any song section. Choose the one that fits the emotional moment best.",
          "Kenneth's fills are usually simple — 3–5 notes — and always lead naturally into the next phrase.",
          "Avoid 'showy' fills. The fill should serve the song, not your ego.",
        ],
        resources: [
          "🎥 Marcos Kaiser — 'Fingerstyle Fills and Transitions' (YouTube)",
          "🎥 Andy McKee — Study the fills in 'Drifting' — sophisticated but never showing off",
        ],
      },
    ],
    milestones: [
      "Complete the 6-step arrangement skeleton for Let Her Go on paper before playing",
      "Let Her Go verse: bass + melody, two voices, at 65 BPM — melody clearly audible",
      "Let Her Go: all sections (verse, chorus, bridge) arranged and connected at 70 BPM",
      "Let Her Go: full performance from memory at 80 BPM, dynamics, fills included",
      "Complete the skeleton for a self-chosen song (not from this curriculum)",
    ],
    repertoire: [
      {
        song: "Let Her Go",
        artist: "Passenger / Kenneth Acoustic",
        skills:
          "Full arrangement, capo 2, G-D-Em-C, fills, complete Kenneth-method performance",
      },
      {
        song: "A Thousand Years",
        artist: "Christina Perri",
        skills:
          "Fingerstyle arrangement: 3/4 time, chord melody, emotional dynamic arc",
      },
      {
        song: "Someone Like You",
        artist: "Adele",
        skills:
          "Alberti-bass style fingerpicking, strong melody, major/minor emotional contrast",
      },
      {
        song: "Can't Help Falling in Love",
        artist: "Elvis Presley",
        skills:
          "3/4 waltz fingerstyle, chord melody in G major, timeless showcase piece",
      },
    ],
  },

  // ── LEVEL 6 ──────────────────────────────────────────────────────────────────
  {
    goal: "Your harmonic palette expands dramatically. Jazz chord voicings, upper extensions (9ths, 11ths, 13ths), and natural harmonics give your arrangements the richness and depth of Le Festin — the Ratatouille piece Kenneth arranged with stunning sophistication.",
    showcase: {
      song: "Le Festin (Ratatouille / Camille) — Kenneth Acoustic Style",
      why: "Kenneth's Le Festin arrangement showcases everything: jazz voicings, melodic fills, natural harmonics for texture, classical fingerstyle precision. It's also the piece that demonstrates the range of fingerstyle — from intimate to dramatic.",
      target:
        "Full arrangement with jazz chord extensions, at least 3 natural harmonics, French waltz feel, performance-ready.",
    },
    schedule: [
      {
        week: "Week 1–3",
        theme: "Jazz Voicings & Upper Extensions",
        items: [
          {
            days: "Week 1–2",
            focus: "Shell Voicings — The Foundation of Jazz Chord Melody",
            bpm: null,
            priority: true,
            tasks: [
              "Shell voicing: root + 3rd + 7th only. No 5th. Three strings. The absolute minimum jazz chord.",
              "Why shell voicings? They leave the 5th string free for melody — crucial in chord melody playing.",
              "Major shell (Cmaj7): root on string 5 (C-3rd fret), 3rd on string 3 (E-2nd fret), 7th on string 2 (B-open). Play it.",
              "Minor shell (Am7): root on string 5 (A-open), 3rd on string 3 (C-3rd fret), 7th on string 2 (G-open). Play it.",
              "Dominant shell (G7): root on string 6 (G-3rd fret), 3rd on string 3 (B-open), 7th on string 2 (F-1st fret). Play it.",
              "Learn ii-V-I in C using shell voicings: Dm7 shell → G7 shell → Cmaj7 shell. This is jazz in three chords.",
              "Apply to Le Festin key (C major / A minor): map every chord in the progression to its shell voicing.",
            ],
            tip: "Shell voicings are the professional jazz guitarist's secret weapon. They sound rich, they fit the fretboard, and they leave room for the melody note on string 1. Once you have them, you'll use them in every arrangement.",
          },
          {
            days: "Week 3",
            focus: "Upper Extensions — The Jazz 'Color'",
            bpm: null,
            tasks: [
              "Extension = note added above the 7th of a chord: 9th (like 2nd), 11th (like 4th), 13th (like 6th).",
              "Add the 9th to Cmaj7: C-E-G-B-D. On guitar: find D above the Cmaj7 shell. It becomes Cmaj9.",
              "Add 9th to Am7: A-C-E-G-B. Am9 — extremely lush sound. This is the Kenneth Acoustic 'sophisticated' sound.",
              "Add 13th to G7: G-B-D-F-E. G13 — bright, yearning. Creates more tension than plain G7.",
              "Practice: play ii-V-I in C with extensions: Dm9 → G13 → Cmaj9. Hear the richness.",
              "Map Le Festin chords with extensions: wherever the melody note is an extension of the chord, use it.",
              "The melody IS the extension. When melody note = 9th, you're playing a 9th chord without trying.",
            ],
            tip: "Extensions aren't complicated additions — they're just more notes of the same chord. When the melody note happens to be the 9th of the chord, the chord naturally becomes a 9th chord. You don't always need to consciously 'add' extensions — the melody creates them.",
          },
        ],
      },
      {
        week: "Week 4–6",
        theme: "Natural Harmonics",
        items: [
          {
            days: "Week 4",
            focus: "Natural Harmonics — The Bell Tones",
            bpm: null,
            priority: true,
            tasks: [
              "Natural harmonic: touch the string LIGHTLY above the fret wire (not pressing down) and pluck — produces a chime-like bell tone.",
              "Most useful harmonics: fret 12 (octave, same pitch as open string), fret 7 (octave + 5th), fret 5 (two octaves up).",
              "Technique: touch at fret 12 on string 1, pluck with A (ring finger), immediately lift left finger after pluck.",
              "The lift must be instantaneous — delay kills the harmonic. Pluck and lift simultaneously.",
              "Practice all 6 strings at fret 12. All must produce a clear, sustained bell tone.",
              "Practice fret 7 harmonics: slightly harder — left-hand position must be directly above the 7th fret wire.",
              "Natural harmonics as ending: sustaining a harmonic at the end of a phrase creates a magical, disappearing-into-air effect.",
            ],
            tip: "The first time you produce a clean harmonic, you'll understand why it's worth the practice. It sounds like a completely different instrument. Kenneth uses harmonics at phrase endings and in intro sections — they tell the listener 'this is special music.'",
          },
          {
            days: "Week 5–6",
            focus: "Harmonics in Musical Context — Le Festin Application",
            bpm: null,
            tasks: [
              "Harmonic arpeggio: play multiple harmonics in sequence at fret 12 across strings 1–6. Like harp glissando.",
              "Integrate harmonics into Le Festin arrangement: use fret 12 harmonics on the last note of the introduction.",
              "Use fret 7 harmonic (E harmonic on string 1) for the sustained penultimate note before the final chord.",
              "Chord with harmonic: hold left-hand chord voicing, use right-hand touch harmonic technique on string 1.",
              "Harmonic grace note: touch harmonic, lift, then play the normal fretted note immediately after. Creates a shimmer.",
              "Mark in your arrangement score exactly where each harmonic appears: intro measure 4, interlude measure 3, outro.",
            ],
            tip: "Use harmonics sparingly. Three or four harmonics in a 3-minute piece are powerful. Twenty harmonics becomes self-indulgent. Quality over quantity — place them where they'll create maximum emotional impact.",
          },
        ],
      },
      {
        week: "Week 7–10",
        theme: "Le Festin — Full Arrangement",
        items: [
          {
            days: "Week 7–8",
            focus: "Le Festin — Building the Arrangement",
            bpm: "60 BPM",
            priority: true,
            tasks: [
              "Le Festin is in 3/4 (waltz) time in C major / A minor. Establish the waltz feel: bass on beat 1, I-M on beats 2-3.",
              "Waltz pattern: P(bass)-I(inner)-M(melody) per bar. Three beats, one chord per bar typically.",
              "Intro: use harmonics. Verses: full waltz pattern with chord melody. Chorus: fuller dynamics, strong melody.",
              "French romantic quality: the melody should feel nostalgic, lyrical. Less aggressive than rock fingerstyle.",
              "Map the bridge/interlude: this is where you can insert the most interesting jazz voicings and fills.",
              "Apply shell voicings and extensions throughout. The Am7, Dm7, G7, Cmaj7 sequence is the core.",
            ],
            tip: "Le Festin has a very specific emotional quality — delicate, wistful, nostalgic. Your right-hand touch should be lighter than in Let Her Go. The French waltz feel requires a floating, dancing quality in the right hand — less aggressive, more hovering.",
          },
          {
            days: "Week 9–10",
            focus: "Le Festin — Performance Polish",
            bpm: "75–90 BPM",
            tasks: [
              "Target tempo: 90 BPM in 3/4 (= the waltz dance tempo. Not too slow, not a race.)",
              "Dynamics: the French chanson style is intimate → building → intimate. Follow that arc.",
              "Harmonic placements confirmed: intro and outro use harmonics. At least 3 in the full arrangement.",
              "Final performance recording: full arrangement, one take, from harmonic intro to harmonic outro.",
              "Compare to Kenneth's version frame by frame: what choices did you make differently? Own them.",
              "Le Festin is a sophisticated piece. When it's fully polished, it's a concert-ready performance. Treat it like one.",
            ],
            tip: "You've now arranged two songs in Kenneth's style, plus your own arrangement from Level 5. You are no longer 'learning to play' — you are a fingerstyle guitarist who arranges music. Own that identity.",
          },
        ],
      },
    ],
    routine: [
      {
        block: "Shell Voicing Drill",
        time: "8 min",
        focus:
          "ii-V-I in C, G, F, Bb using shell voicings. 4 bars each key. Eyes closed on the easier keys.",
      },
      {
        block: "Natural Harmonic Practice",
        time: "5 min",
        focus:
          "All 6 strings at fret 12, then 7, then 5. Each must ring clearly for 3+ seconds.",
      },
      {
        block: "Le Festin — Problem Section",
        time: "15 min",
        focus:
          "Identify the measure with least clarity. Work it until it's the best-sounding in the arrangement.",
      },
      {
        block: "Le Festin — Full Waltz Run",
        time: "10 min",
        focus:
          "Full arrangement, feel the waltz dance quality throughout. Not mechanical — flowing.",
      },
      {
        block: "Extension Voicing Exploration",
        time: "7 min",
        focus:
          "Take any chord. Add 9th. Add 13th. Play melody over each voicing. Hear the color.",
      },
    ],
    skills: [
      {
        name: "Shell Voicings & Extensions",
        points: [
          "Shell voicing = root + 3rd + 7th. Three strings. Leaves other strings free for melody.",
          "Major 7 shell: root (string 5 or 6), major 3rd, major 7th. Sound: warm, stable, resolved.",
          "Minor 7 shell: root, minor 3rd, minor 7th. Sound: cool, melancholic, floating.",
          "Dominant 7 shell: root, major 3rd, minor 7th. Sound: tense, wants to resolve. Functional harmony engine.",
          "9th extension: add the 9th (2nd + octave) above the 7th. Most common extension in jazz chord melody.",
          "13th extension: add the 13th (6th + octave). Bright, sophisticated — Kenneth's 'signature' sound on dominant chords.",
          "Upper extensions often appear naturally as melody notes — no extra effort required.",
        ],
        resources: [
          "🎥 Tonebase — 'Jazz Voicings for Fingerstyle Guitar' (the best available course on this subject)",
          "🎥 Ted Greene — 'Modern Chord Progressions' video lessons (YouTube archive)",
          "📖 Ted Greene — 'Chord Chemistry' (book) — the definitive chord voicing reference",
        ],
      },
      {
        name: "Natural Harmonics — Technique & Application",
        points: [
          "Touch (don't press) the string directly above the fret wire — 12, 7, 5, or 4",
          "Pluck with right hand, lift left finger immediately after plucking — the lift is simultaneous with the pluck",
          "Fret 12: same pitch as open string, one octave up. Cleanest harmonic.",
          "Fret 7: pitch is one octave + a perfect 5th above the open string. Magical floating quality.",
          "Fret 5: two octaves above open string. Softer, more delicate than fret 12.",
          "Multi-string harmonics: touch multiple strings at fret 12 and sweep P across them — harp effect",
          "Musical use: final notes, intro textures, emotional climaxes, outros. Contextual, never casual.",
        ],
        resources: [
          "🎥 Andy McKee — 'Ebon Coast' and 'Drifting' — harmonics used with maximum emotional impact",
          "🎥 Michael Hedges — any performance video. The pioneer of harmonic technique in fingerstyle.",
        ],
      },
      {
        name: "Waltz Fingerstyle — The 3/4 Grammar",
        points: [
          "3/4 time = three beats per bar. Beat 1 is strong, beats 2 and 3 are lighter.",
          "Waltz pattern: P(beat 1) - finger(beat 2) - finger(beat 3). One bass note, two treble notes.",
          "The rhythmic feel is 'ONE-two-three, ONE-two-three' with a slight accent on beat one.",
          "French chanson waltz: lighter touch, flowing, intimate. Not heavy or aggressive.",
          "Avoid playing all three beats with equal force — beat 1 anchors the bar, 2 and 3 float above it.",
          "Le Festin requires a dancing quality — as if the guitar itself is waltzing with the melody.",
          "Contrast: Scarborough Fair (Level 1) was also 3/4, but Celtic/folk. Le Festin is French Romantic. The notes are similar; the intention is completely different.",
        ],
        resources: [
          "🎥 Sungha Jung — 'Comptine d'un autre été' (3/4 waltz style, excellent reference)",
          "🎥 Kenneth Acoustic — 'Le Festin' performance. Study the right-hand lightness specifically.",
        ],
      },
    ],
    milestones: [
      "Play ii-V-I in C, G, and F using shell voicings with melody on string 1 — all clean",
      "Natural harmonic at fret 12 on all 6 strings rings clearly for 3+ seconds each",
      "Le Festin verses: waltz pattern with chord melody extensions, at 75 BPM",
      "Le Festin: full arrangement with harmonics in intro and outro, at 90 BPM, one take",
      "Identify the shell voicing and extension type in any chord Kenneth plays in his Le Festin video",
    ],
    repertoire: [
      {
        song: "Le Festin",
        artist: "Camille / Kenneth Acoustic",
        skills:
          "Waltz fingerstyle, shell voicings, natural harmonics, French romantic quality",
      },
      {
        song: "La Vie en Rose",
        artist: "Édith Piaf",
        skills:
          "Jazz chord melody in French chanson style, expressive rubato phrasing",
      },
      {
        song: "Autumn Leaves",
        artist: "Jazz Standard",
        skills:
          "ii-V-I in multiple keys, full jazz chord melody, the most educational jazz standard",
      },
      {
        song: "Over the Rainbow",
        artist: "Harold Arlen / IZ",
        skills:
          "Chord melody with extensions, beautiful harmonic content, universally recognizable melody",
      },
    ],
  },

  // ── LEVEL 7 ──────────────────────────────────────────────────────────────────
  {
    goal: "Percussive technique, complex arrangements, and the full Kenneth Acoustic repertoire becomes accessible. Bohemian Rhapsody — perhaps his most ambitious and beloved arrangement — is your graduation. This level demands everything you've built.",
    showcase: {
      song: "Bohemian Rhapsody (Queen) — Kenneth Acoustic Style",
      why: "Kenneth's Bohemian Rhapsody is one of the most technically ambitious fingerstyle arrangements on YouTube. Multiple sections, dramatic dynamic shifts, classical-to-rock contrast, and a melody so iconic that every note must be perfect. This is the summit.",
      target:
        "All sections: intro, ballad verse, operatic section, rock section, return, outro. Clean at performance tempo.",
    },
    schedule: [
      {
        week: "Week 1–3",
        theme: "Percussive Fingerstyle Technique",
        items: [
          {
            days: "Week 1",
            focus: "Thumb Slap — Percussion on the Guitar Body",
            bpm: "70 BPM",
            priority: true,
            tasks: [
              "Thumb slap: P thumb strikes the guitar body (lower bout) instead of a string — creates a snare-like 'crack' sound.",
              "Technique: P rotates outward and slaps the body firmly below the soundhole. Not painful — controlled impact.",
              "Practice without strings: slap the body 20 times, find the spot that produces the clearest, loudest sound.",
              "Integrate with strings: P(bass)-I(melody)-P(slap)-M(melody). Slap replaces the second bass note.",
              "At 70 BPM: bass → melody → slap → melody. This is a 4/4 groove with body percussion on beat 3.",
              "The slap must sound MUSICAL — rhythmically precise and at exactly the right volume relative to the strings.",
            ],
            tip: "Percussive fingerstyle separates modern solo fingerstyle artists from traditional ones. Sungha Jung, Andy McKee, and — in his own way — Kenneth Acoustic use this to create a 'band' feel on a single guitar. The slap IS the drummer.",
          },
          {
            days: "Week 2",
            focus: "String Slap & Tapping Techniques",
            bpm: "65 BPM",
            tasks: [
              "String slap: P or the heel of the right hand slaps DOWN onto the strings (especially 5,6) creating a muted percussive click.",
              "Dead note slap: fret a chord shape but don't press fully — slap P across muted strings. Rhythm + muted click.",
              "Knock: use knuckles of right hand to knock on the guitar body near the bridge. Creates a deeper 'thud'.",
              "Groove construction: knock (beat 1) → melody (beat 1+) → string slap (beat 2) → melody (beat 2+) → thumb slap (beat 3).",
              "Practice this groove over Am at 65 BPM for 3 full minutes. Percussive elements must be clean and consistent.",
              "Bohemian Rhapsody application: the rock section uses aggressive P slaps for the 'drum' feel of 'we will rock you' atmosphere.",
            ],
            tip: "Percussive technique sounds chaotic to learn but simple to execute correctly. The key is CONSISTENT force on every percussive hit. Inconsistency in volume is what makes it sound amateur. Each slap should be identical to the last.",
          },
          {
            days: "Week 3",
            focus: "Integrating Percussion with Melody & Harmony",
            bpm: "72 BPM",
            tasks: [
              "The challenge: percussive elements must not disrupt the melodic and harmonic content. They ADD — they don't replace.",
              "Practice: full P-I-M-A pattern + thumb slap on beat 3 inserted. Four voices + percussion = five elements.",
              "Groove feel: the percussive hit should push the melody FORWARD — like a drummer's snare drives a singer.",
              "Choose one song from your repertoire and add percussive elements. Start with just a thumb slap on beat 3.",
              "Record yourself. Listen: does the percussion enhance the music or disrupt it? The answer is always honest on recording.",
              "Rule: if percussion is causing your melody notes to lose clarity, reduce the percussion. Melody is ALWAYS primary.",
            ],
            tip: "Beginners who learn percussive technique often overuse it because it's exciting. The masters (Petteri Sariola, Andy McKee) use percussion sparingly and precisely. One well-placed percussive hit is worth ten random ones.",
          },
        ],
      },
      {
        week: "Week 4–9",
        theme: "Bohemian Rhapsody — Section by Section",
        items: [
          {
            days: "Week 4",
            focus: "The Ballad Opening ('Is this the real life...')",
            bpm: "50 BPM",
            priority: true,
            tasks: [
              "Ballad section: Bb major, slow, rubato (free of strict tempo — flowing). The most delicate section.",
              "Chord melody approach: each chord is a full voicing with melody on top. No arpeggio texture — simultaneous.",
              "Identify the famous descending bass line: Bb → Bb/A → Bb/Ab → Eb/G. This is a chromatic walking bass descending.",
              "The chromatic walking bass: P descends one half-step per bar while the chord on top changes accordingly.",
              "Practice the walking bass alone: Bb → A → Ab → G on strings 5/6. Just the bass, 20 times.",
              "Add melody on string 2: 'Is this the real life...' melody. Find the notes, then combine with walking bass.",
            ],
            tip: "The descending chromatic bass line in Bohemian Rhapsody is one of the most famous in rock music. In fingerstyle, it becomes the spine of the entire opening. When you first hear your own bass walking down those half-steps, it'll give you chills.",
          },
          {
            days: "Week 5",
            focus: "The Operatic Section ('Galileo, Galileo...')",
            bpm: "60 BPM",
            tasks: [
              "The operatic section is the most technically demanding: rapid chord changes in E major, key-changing harmony.",
              "Key of E major (concert): if you've been using open G shapes, now is the time for E-shape barre chords.",
              "Chord sequence: Bb-Eb-Bb / Eb-Bb-Eb-Bb-Cm-Fm / Bb7-Eb-Gm-Cm etc. — very fast changes.",
              "Simplification approach: capture the harmonic motion, simplify the voicings. Three strings per chord is enough.",
              "The melody 'Galileo, Galileo...' must be clearly heard above the rapid chord changes. Test it ruthlessly.",
              "Practice each 4-bar phrase 20 times before connecting. This section has the most phrases — patience is required.",
            ],
            tip: "The operatic section of Bohemian Rhapsody is notoriously hard in fingerstyle because Queen's original used layered vocals to create harmony — reconstructing that on one guitar requires brilliant voicing choices. Study Kenneth's specific voicings carefully here.",
          },
          {
            days: "Week 6–7",
            focus: "The Rock Section ('So you think you can stop me...')",
            bpm: "80 BPM",
            tasks: [
              "Rock section: Eb major, much faster, aggressive energy. This is where percussive technique comes in.",
              "Power chord feel: use low-register chord voicings with aggressive P attack. Less delicate than the ballad.",
              "Add thumb slap on beat 3 throughout the rock section. The slap = the snare drum.",
              "The guitar should sound AGGRESSIVE here — same technique as before, but more force, more forward lean.",
              "Melody: 'Mama, ooh...' and 'so you think you can stop me...' — these phrases need to CUT through the texture.",
              "This section's tempo is approximately 80 BPM. Earn every 5 BPM increment with a clean playthrough.",
            ],
            tip: "The dynamic contrast between the ballad opening and the rock section is what makes Bohemian Rhapsody an experience rather than just a technical exercise. When you move from the delicate opening to the aggressive rock section, the listener should feel it physically.",
          },
          {
            days: "Week 8",
            focus: "Return & Outro ('Nothing really matters...')",
            bpm: "55 BPM",
            tasks: [
              "Outro: returns to ballad tempo, key of Bb major. The emotional resolution.",
              "'Nothing really matters, anyone can see...' — melody is more spacious, harmonic movement is slower.",
              "The final phrase 'any way the wind blows...' should end with a long held chord + harmonic or natural fade.",
              "Connect all sections: Ballad → Operatic → Rock → Return → Outro. The full arch of the piece.",
              "Transitional passages: you need 2–4 notes between each section to connect them naturally. Write them into your arrangement.",
              "Record the full piece in sections: Ballad, Operatic, Rock, Outro — fix each before connecting.",
            ],
            tip: "The outro of Bohemian Rhapsody is the emotional payoff. After everything — the drama, the opera, the rock explosion — the return to quiet simplicity is devastating in the best way. Let the final chord ring in silence. Don't rush to the next note.",
          },
          {
            days: "Week 9",
            focus: "Full Performance — Bohemian Rhapsody",
            bpm: "Varied (Ballad: 55 BPM / Rock: 80 BPM)",
            tasks: [
              "Full performance from intro to outro. The full arc. One take.",
              "Dynamic map: Intro (pp) → Ballad verse (mp) → Operatic (mf, escalating) → Rock (f, aggressive) → Return (mp) → Outro (p → pp).",
              "Memorize every section. No looking at paper or tab. The music must live in your body.",
              "Record the final performance. This is your Level 7 graduation. This is real music.",
              "Compare your recording to Kenneth's. Where do you genuinely sound similar? Where do you sound like yourself?",
              "Post it. You've earned it.",
            ],
            tip: "When you post your Bohemian Rhapsody fingerstyle performance and someone in the comments says 'I never thought one guitar could do that' — that's the graduation. Not the view count. That specific reaction.",
          },
        ],
      },
      {
        week: "Week 10–12",
        theme: "Expanding the Full Kenneth Repertoire",
        items: [
          {
            days: "Week 10–12",
            focus: "Another Brick in the Wall + Full Repertoire Expansion",
            bpm: "Various",
            tasks: [
              "Apply the full arrangement process to Another Brick in the Wall (Pink Floyd). Key: Dm, capo varies.",
              "The iconic riff: Dm based, single-note bass line that becomes the spine of the arrangement.",
              "Both the verse and chorus must be arranged — the verse is sparse, the chorus is dramatic.",
              "Additionally: choose 2 more songs from Kenneth's YouTube catalog and arrange them using Level 5's process.",
              "Begin writing in a practice journal: what are your 5 favorite Kenneth Acoustic arrangements? What makes each one special?",
              "Your goal by end of this level: 10 performance-ready fingerstyle arrangements. This is a real repertoire.",
            ],
            tip: "Ten solid arrangements make you a performing musician. Not just a guitar player — a musician with a show. Kenneth Acoustic built his audience one arrangement at a time. You can do the same.",
          },
        ],
      },
    ],
    routine: [
      {
        block: "Percussive Technique Warm-Up",
        time: "5 min",
        focus:
          "Thumb slap + string slap over Am at 70 BPM. 3 different grooves, 1 minute each.",
      },
      {
        block: "Bohemian Rhapsody — Problem Section",
        time: "15 min",
        focus:
          "The operatic section or rock section (whichever is less clean). Isolate, fix, record.",
      },
      {
        block: "Bohemian Rhapsody — Full Run",
        time: "12 min",
        focus:
          "One complete performance. Map the arc: does the dynamic journey feel right?",
      },
      {
        block: "New Arrangement Work",
        time: "15 min",
        focus:
          "Another Brick in the Wall or self-chosen song. Apply the 6-step arrangement process.",
      },
      {
        block: "Kenneth Repertoire Study",
        time: "8 min",
        focus:
          "Watch one Kenneth Acoustic video, analyze one technique choice he makes that you want to adopt.",
      },
    ],
    skills: [
      {
        name: "Percussive Fingerstyle — The Complete Toolkit",
        points: [
          "Thumb slap: P strikes guitar body (lower bout, near strings). Sound: sharp, cracking snare.",
          "String slap: heel of right hand slaps across muted strings. Sound: muted click, percussive thud.",
          "Knock: right-hand knuckles knock on guitar body near upper bout. Sound: deep woody thud, like a kick drum.",
          "Dead note strum: chord held but not pressed — strings slapped by P for muted rhythmic texture.",
          "Tap: left-hand finger taps a string from above onto the fretboard (hammer-on with no pick-hand pluck).",
          "Combination: build grooves from 2–3 percussive elements. Full percussion kit = too much. 2 elements = musical.",
          "Always: melody must remain primary. Percussion serves the melody. Never the other way.",
        ],
        resources: [
          "🎥 Petteri Sariola — any live video. Master class in percussive fingerstyle integration.",
          "🎥 Andy McKee — 'Drifting' tutorial. The definitive beginner percussive fingerstyle lesson.",
          "🎥 Mike Dawes — '(I Can't Get No) Satisfaction' — the pinnacle of one-guitar-as-full-band.",
        ],
      },
      {
        name: "Complex Arrangements — Multi-Section Architecture",
        points: [
          "Multi-section arrangements require a structural map: intro, verse, chorus, bridge, solo, outro — labeled.",
          "Each section needs a different right-hand texture — same texture throughout = boring, regardless of notes.",
          "Section transitions: 2–4 notes (a fill or bass walk) to move naturally from one section to the next.",
          "Tempo rubato: deliberate speeding up or slowing down for expressiveness. Not rushing — intentional.",
          "Dynamic arc for a complex piece: build from intro → peak at most dramatic section → resolve at outro.",
          "Bohemian Rhapsody's power comes from its extreme dynamic arc: nothing → full force → nothing. Map yours similarly.",
          "Every section should feel like it has its own emotional identity. Listener should feel the change.",
        ],
        resources: [
          "🎥 Kenneth Acoustic — watch his longer arrangements at 1× speed then 0.5× speed. Study structural decisions.",
          "🎥 Sungha Jung — 'Yesterday' and 'Can't Help Falling in Love' — multi-section fingerstyle architecture",
        ],
      },
      {
        name: "Chromatic Walking Bass — Advanced Application",
        points: [
          "Chromatic walking bass: P descends or ascends by half-steps between chord roots",
          "Most famous example: Bohemian Rhapsody opening. Bb → Bb/A → Bb/Ab → Eb/G",
          "In standard tuning, chromatic walks occur easily on strings 5 and 6",
          "Each bass note can be harmonized with a different chord voicing above it — creates 'slash chords'",
          "Slash chord notation: Bb/A means Bb chord over A bass note. The chord changes, the bass doesn't (or vice versa).",
          "Walk in both directions: descending (more common, sounds resolving) and ascending (sounds building, energizing)",
          "Practice chromatic walks in Am: A → G# → G → F# → F → E. Each note a new chord voicing on top.",
        ],
        resources: [
          "🎥 Adam Neely — 'How Voice Leading Actually Works' (the deep theory behind walking bass)",
          "🎥 Kenneth Acoustic — 'Bohemian Rhapsody' analysis — listen for the walking bass in the intro section",
        ],
      },
    ],
    milestones: [
      "Thumb slap on beat 3 integrated into full P-I-M-A pattern over Am at 72 BPM — melody unaffected",
      "Bohemian Rhapsody ballad section: chromatic walking bass + melody at 55 BPM — emotionally convincing",
      "Bohemian Rhapsody operatic section: rapid chord changes, melody audible, at 65 BPM",
      "Bohemian Rhapsody: complete performance (all sections) from memory at performance tempo",
      "10 performance-ready fingerstyle arrangements in repertoire — could perform any of them today",
    ],
    repertoire: [
      {
        song: "Bohemian Rhapsody",
        artist: "Queen / Kenneth Acoustic",
        skills:
          "Multi-section complex arrangement, chromatic walking bass, percussive rock section, waltz ballad",
      },
      {
        song: "Another Brick in the Wall",
        artist: "Pink Floyd / Kenneth Acoustic",
        skills:
          "Dm fingerstyle, iconic riff arranged for chord melody, rock feel in fingerstyle context",
      },
      {
        song: "Drifting",
        artist: "Andy McKee",
        skills:
          "Open tuning fingerstyle, DADGAD or CGCGCD, percussive integration — the fingerstyle classic",
      },
      {
        song: "Shape of You",
        artist: "Ed Sheeran",
        skills:
          "Modern pop arranged fingerstyle — tests ability to make contemporary music work on solo guitar",
      },
      {
        song: "Game of Thrones Theme",
        artist: "Ramin Djawadi",
        skills: "Cinematic chord melody, minor tonality, dramatic dynamic arc",
      },
    ],
  },

  // ── LEVEL 8 ──────────────────────────────────────────────────────────────────
  {
    goal: "You are now the complete fingerstyle artist. You can analyze any Kenneth Acoustic video and understand every technical choice. You can learn his arrangements. You can arrange any song in his style. And most importantly — you can go beyond his style and find your own voice.",
    showcase: {
      song: "Your Own Original Arrangement",
      why: "The ultimate proof of mastery isn't playing someone else's arrangement — it's creating something new that expresses your voice. Your original arrangement, in the Kenneth Acoustic tradition, is the graduation of the entire system.",
      target:
        "A complete, performance-ready original fingerstyle arrangement. Fully memorized. Posted publicly.",
    },
    schedule: [
      {
        week: "Week 1–3",
        theme: "The Complete Kenneth Acoustic Catalog",
        items: [
          {
            days: "Week 1",
            focus: "Full Repertoire Audit & Gap Analysis",
            bpm: null,
            priority: true,
            tasks: [
              "List every Kenneth Acoustic song you can identify on YouTube. Categorize by technique difficulty.",
              "For each song: (1) can you play it? (2) do you understand how it's arranged? (3) what technique does it use you haven't mastered?",
              "Gap analysis: identify 3 Kenneth songs that still feel beyond you. These are your Level 8 targets.",
              "Watch each gap-song at 50% speed on YouTube. Identify: what is the specific technical challenge?",
              "Create a practice plan for each gap song using the 6-step arrangement process.",
              "By end of Week 1: a clear map of the complete Kenneth Acoustic catalog relative to your current ability.",
            ],
            tip: "The gap analysis is humbling and exciting simultaneously. Every arrangement you can't yet play represents a specific technical problem with a specific solution. Not mystery — just work.",
          },
          {
            days: "Week 2–3",
            focus: "Advanced Open Tunings",
            bpm: null,
            tasks: [
              "Open G tuning (DGDGBD): retune and explore. Major chord = open strings. Huge resonance.",
              "Open D tuning (DADF#AD): darker, more melancholic. Used by many Kenneth-adjacent artists.",
              "DADGAD: the most popular alternate tuning for fingerstyle and folk. Ambiguous, modal quality.",
              "For each tuning: play the open strings for 5 minutes and find what the tuning wants to sound like.",
              "Don't try to 'transfer' your standard tuning knowledge directly — each tuning has its own logic.",
              "Identify which Kenneth Acoustic songs (if any) use alternate tunings. Check video descriptions.",
              "Experiment: arrange one 8-bar phrase of a song you know in DADGAD. Hear how the tuning changes it.",
            ],
            tip: "Open tunings are not a shortcut — they're a different instrument. Kenneth Acoustic primarily uses standard tuning with a capo, which is actually more practical for arranging a wide range of songs. Open tunings give you extra color, not easier playing.",
          },
        ],
      },
      {
        week: "Week 4–7",
        theme: "Original Arrangement — Creation Process",
        items: [
          {
            days: "Week 4",
            focus: "Choosing Your Song & Setting Intent",
            bpm: null,
            priority: true,
            tasks: [
              "Choose a song you deeply love. Not what's impressive — what moves you. That emotional connection will fuel the work.",
              "The song should have: a clear, singable melody, a recognizable chord progression, emotional meaning to you personally.",
              "Write an artist's statement: in 3 sentences, why this song, and what you want the listener to feel.",
              "Complete the 6-step arrangement skeleton. This time, add a 7th step: what is your UNIQUE contribution?",
              "Your unique contribution might be: a specific harmonic reharmonization, an unexpected percussive element, a signature fill that becomes the piece's identity.",
              "The arrangement should sound like YOU arranged it — not Kenneth, not Sungha Jung, not Tommy Emmanuel. You.",
            ],
            tip: "The best fingerstyle arrangers are completely identifiable from their first note. Tommy Emmanuel sounds like Tommy. Andy McKee sounds like Andy. Kenneth sounds like Kenneth. What does YOUR arrangement sound like? This question has no wrong answer — only your answer.",
          },
          {
            days: "Week 5–6",
            focus: "Building the Original Arrangement",
            bpm: "Various",
            tasks: [
              "Build section by section using every skill from Levels 0–7: PIMA, chord melody, shell voicings, extensions, harmonics, fills, percussion.",
              "Deliberately make at least one harmonic choice that surprises you. Reharmonize one chord with something unexpected.",
              "Add at least one natural harmonic that serves the emotional moment.",
              "Your signature fill should appear 2–3 times in the arrangement — it's the musical 'hook' that's yours.",
              "Record rough version after Week 5. Listen back critically: what works? What feels forced?",
              "Revise: trust the recording. If something sounds wrong in the recording, it IS wrong. Fix it before Week 6.",
            ],
            tip: "The rough version will be imperfect. That's the point of it. The gap between what you imagined and what you recorded is the creative tension that produces great music. Close that gap in Week 6.",
          },
          {
            days: "Week 7",
            focus: "Polishing & Perfecting the Original",
            bpm: "Performance tempo",
            tasks: [
              "Polish to performance standard: every note clean, dynamics deliberate, tempo consistent, memorized.",
              "Play the piece for 3 different people who know the original song. Ask: can you recognize the melody immediately?",
              "Adjust anything they couldn't recognize. Melody recognition is the non-negotiable test.",
              "Final performance recording: one take. This is your Level 8 graduation recording.",
              "Post it publicly with the title: '[Song Name] — Fingerstyle Guitar Arrangement'",
              "Write a description: 'Original fingerstyle arrangement in the Kenneth Acoustic tradition.' Own it.",
            ],
            tip: "When someone comments 'I've been looking for a fingerstyle version of this song and yours is the best I've found' — that's the summit. That is exactly what Kenneth Acoustic's audience says about his videos. You now make music that does that for people.",
          },
        ],
      },
      {
        week: "Week 8–12",
        theme: "Beyond Kenneth — Your Continued Evolution",
        items: [
          {
            days: "Week 8–12",
            focus: "Advanced Studies & Personal Style Development",
            bpm: null,
            tasks: [
              "Study at least 3 other fingerstyle arrangers: Tommy Emmanuel (warmth), Sungha Jung (precision), Andy McKee (innovation), Mike Dawes (percussive), or Petteri Sariola (humor+virtuosity).",
              "From each: identify ONE technique or musical idea you want to incorporate into your own style.",
              "Begin a regular performance practice: play your full repertoire (all 10+ arrangements) as a complete 'set' once per week.",
              "Consider: open mic nights, online recitals, YouTube postings, recording sessions. Performance pressure is irreplaceable.",
              "Ear transcription: choose one Kenneth Acoustic arrangement you DON'T have tab for and transcribe it by ear, note by note.",
              "At the end of this level: you can watch any Kenneth Acoustic video, understand every technical choice, and learn or arrange any song in his style. The goal is achieved. The journey continues.",
            ],
            tip: "There is no final arrival in music. Kenneth Acoustic is still learning, still exploring, still posting new arrangements. The complete artist is not the one who has learned everything — it's the one who is perpetually curious, perpetually improving, perpetually moved by music. That's what you've become.",
          },
        ],
      },
    ],
    routine: [
      {
        block: "Full Repertoire Run",
        time: "20 min",
        focus:
          "Play your complete repertoire (10+ songs) as a set, once per week. Every other day: problem pieces.",
      },
      {
        block: "Original Arrangement Work",
        time: "20 min",
        focus:
          "Current arrangement in progress: build, polish, or record. One section per session.",
      },
      {
        block: "Transcription by Ear",
        time: "15 min",
        focus:
          "Learn 4–8 bars of any Kenneth Acoustic arrangement by ear only. No tab.",
      },
      {
        block: "Advanced Technique Exploration",
        time: "15 min",
        focus:
          "Open tuning, harp harmonics, advanced reharmonization, or any unexplored technique.",
      },
      {
        block: "Study & Analysis",
        time: "10 min",
        focus:
          "One Kenneth Acoustic or top fingerstyle video. Identify: what did I learn that I didn't know before?",
      },
      {
        block: "Free Play",
        time: "10 min",
        focus:
          "No goals. No targets. Pure expression. The reason you started in the first place.",
      },
    ],
    skills: [
      {
        name: "Reharmonization — Upgrading the Harmony",
        points: [
          "Reharmonization: replacing original chord with a more interesting chord that still serves the melody",
          "Tritone substitution: replace a dominant 7th with the dominant 7th a tritone away (e.g., G7 → Db7).",
          "Modal interchange: borrow a chord from the parallel minor. In C major, use Fm (from C minor).",
          "Secondary dominants: add a V7/V before V7. Before G7, add D7. Creates stronger harmonic motion.",
          "These techniques add sophistication without adding complexity in the arrangement — same finger effort, richer sound.",
          "Kenneth uses subtle reharmonizations constantly — they're why his arrangements sound 'more complete' than covers.",
          "Rule: only reharmonize if the melody supports it. The melody note must work over the new chord.",
        ],
        resources: [
          "🎥 Adam Neely — 'Reharmonization Techniques for Guitar' (YouTube — comprehensive and accessible)",
          "🎥 Rick Beato — 'The Genius of Jazz Reharmonization' (YouTube)",
          "📖 Mark Levine — 'The Jazz Theory Book' — the definitive reference for advanced harmony",
        ],
      },
      {
        name: "Transcription by Ear — The Master's Tool",
        points: [
          "Transcription: learning music by listening, not from tab. The most important ear-training exercise in existence.",
          "Process: (1) listen 10 times until you can hum the melody. (2) find the first note on the guitar. (3) add each note slowly.",
          "Sing each note before finding it on the guitar. Your ear should lead; your hand should follow.",
          "Slow down recordings: YouTube allows 0.25× and 0.5× speed. Use this constantly.",
          "When you can transcribe a Kenneth Acoustic arrangement by ear, you understand it more deeply than any tab could provide.",
          "Professional musicians transcribe constantly — it builds melodic memory, harmonic instinct, and stylistic vocabulary.",
          "Goal: transcribe at least one Kenneth Acoustic piece by ear, note for note, this level.",
        ],
        resources: [
          "📱 Amazing Slow Downer (app) — pitch-preserving slow-down for any audio file. Essential.",
          "📱 Transcribe! (software) — the professional transcription tool. Loops, slowdown, pitch analysis.",
          "🎥 Adam Neely — 'How to Transcribe Music (The Complete Guide)'",
        ],
      },
      {
        name: "The Performing Fingerstyle Guitarist",
        points: [
          "Performance practice: play your full set weekly, one take, as if in front of an audience.",
          "Under-tempo runs: practice your hardest pieces at 50% of performance tempo once per week — reveals hidden weaknesses.",
          "Recording as practice: one self-recording per week. Identify one strength and one improvement per recording.",
          "Audience feedback: play for 3 people this month. Non-guitarists give the most honest melody feedback.",
          "Stage presence: where do your eyes go when you perform? Practice looking up from the guitar occasionally.",
          "Technical failure protocol: when a note fails in performance, don't stop — the audience doesn't know the tab.",
          "The complete artist performs. The skills you've built across all 9 levels are only fully alive when shared.",
        ],
        resources: [
          "🎥 Tommy Emmanuel — any concert recording. Study how he handles a live audience.",
          "🎥 Mike Dawes — 'Somewhere Over the Rainbow' live. One guitar, one person, a room of amazed people.",
          "📖 'The Practicing Mind' by Thomas Sterner — the mindset book every serious musician should read",
        ],
      },
    ],
    milestones: [
      "Complete the Kenneth Acoustic catalog audit — identify 3 gap-songs and have a plan for each",
      "Arrange one previously unlearned Kenneth Acoustic song by ear (no tab) — full performance-ready version",
      "Original arrangement: complete from skeleton to performance-ready, memorized, with a clear personal voice",
      "Post original arrangement publicly — at least 10 comments from people who recognize and love the song",
      "Watch any Kenneth Acoustic video and understand every technical choice made in the first 60 seconds",
      "Play your full 10+ song repertoire as a set, one take, without any stops — a real performance",
    ],
    repertoire: [
      {
        song: "Your original arrangement",
        artist: "You",
        skills:
          "All techniques from Levels 0–8 applied to your personal musical voice and song choice",
      },
      {
        song: "Another Brick in the Wall",
        artist: "Pink Floyd / Kenneth Acoustic",
        skills:
          "Dm fingerstyle, iconic riff as chord melody, rock dynamics in fingerstyle context",
      },
      {
        song: "Transcribed Kenneth Acoustic piece (your choice)",
        artist: "Kenneth Acoustic",
        skills:
          "Ear transcription mastery, deep stylistic understanding, internalized arrangement logic",
      },
      {
        song: "Mike Dawes / Andy McKee piece of choice",
        artist: "Various Masters",
        skills:
          "Expanding beyond Kenneth — studying adjacent masters broadens your stylistic range",
      },
    ],
  },
];

// ─── EXTRAS DATA ──────────────────────────────────────────────────────────────
const EXTRAS_DATA = {
  mistakes: [
    {
      n: "01",
      title: "Ignoring the thumb",
      body: "If the thumb is not steady, the whole song feels shaky. Train the thumb on its own until it feels automatic.",
    },
    {
      n: "02",
      title: "Poor nail shape",
      body: "Uneven nails make the tone messy. Keep the right-hand nails smooth, even, and slightly shaped to the fingertip.",
    },
    {
      n: "03",
      title: "Bass louder than melody",
      body: "The melody should usually be the clearest line. If the bass hides it, lower the bass or play the melody with more control.",
    },
    {
      n: "04",
      title: "Not singing the tune",
      body: "If you cannot sing the melody, you probably do not know it well enough yet. Sing it before and while you practice it.",
    },
    {
      n: "05",
      title: "Skipping the song map",
      body: "Do not jump into playing without first knowing the key, chords, melody, and song shape. Build the map first.",
    },
    {
      n: "06",
      title: "Collapsed wrist",
      body: "A loose but supported wrist helps tone and comfort. Check your hand position often so tension does not creep in.",
    },
    {
      n: "07",
      title: "Only copying",
      body: "Learning tabs is useful, but creating your own small ideas is what makes the music yours.",
    },
    {
      n: "08",
      title: "Ignoring dynamics",
      body: "Music sounds alive when some notes are softer and some are stronger. Practice volume changes on purpose.",
    },
    {
      n: "09",
      title: "Rushing songs",
      body: "A song becomes solid by slow, careful work. Do not move on just because you can get through it once.",
    },
    {
      n: "10",
      title: "Not recording",
      body: "Your ears miss things while you are playing. A recording shows the truth, so listen back and fix the real problems.",
    },
  ],
  practiceRules: [
    {
      title: "Slow first",
      body: "Start at a speed where you can stay relaxed and clean. Speed comes after control.",
    },
    {
      title: "Fix the hardest part",
      body: "Do not spend the whole session on easy parts. Find the worst 4 bars and work on them directly.",
    },
    {
      title: "One goal per session",
      body: "Pick one main goal only. That keeps practice focused and makes progress easier to see.",
    },
    {
      title: "Record once a week",
      body: "Make a short recording every week and write down one thing that sounds good and one thing that needs work.",
    },
    {
      title: "Use a metronome",
      body: "A steady beat helps the hands stay honest. Use it often, especially when a part feels shaky.",
    },
    {
      title: "Play from memory",
      body: "When possible, play without looking at the tab. That helps your hands and ears learn the music better.",
    },
    {
      title: "Sing before you play",
      body: "If you can sing the tune first, the guitar part becomes easier to shape.",
    },
    {
      title: "Stop before tension",
      body: "If your hand starts tightening up, pause, reset, and continue with better form.",
    },
  ],
  toneChecklist: [
    {
      title: "Round bass",
      body: "The thumb should sound warm and even, not sharp or clicky.",
    },
    {
      title: "Clear melody",
      body: "The tune should stand out without the listener having to strain.",
    },
    {
      title: "Even fingers",
      body: "I, M, and A should sound more equal over time. None should feel hidden.",
    },
    {
      title: "Clean nails",
      body: "If the sound scratches, smooth the nails again and test them on open strings.",
    },
    {
      title: "Balanced volume",
      body: "Bass should support the music, not cover the tune.",
    },
    {
      title: "No extra noise",
      body: "Watch for string buzz, heavy nail clicks, and noisy hand movement.",
    },
  ],
  performanceChecklist: [
    {
      title: "One full take",
      body: "Play the whole piece without stopping, even if small mistakes happen.",
    },
    {
      title: "Start steady",
      body: "Take one breath, count in, and begin calmly.",
    },
    {
      title: "Keep the pulse",
      body: "Do not let one mistake break the beat.",
    },
    {
      title: "Finish clean",
      body: "Practice the ending as carefully as the beginning.",
    },
    {
      title: "Know the weak spots",
      body: "Before playing for others, mark the risky bars and review them once more.",
    },
    {
      title: "Record the run-through",
      body: "A performance recording shows whether the piece really feels ready.",
    },
  ],
  kenneths_toolbox: [
    {
      tool: "Capo",
      desc: "Helps you use easy chord shapes in different keys while keeping open strings ringing.",
    },
    {
      tool: "Alternating bass",
      desc: "The thumb moves between bass notes in a steady pattern so the song keeps moving.",
    },
    {
      tool: "Pinch",
      desc: "A bass note and a melody note land together to make the rhythm feel stronger.",
    },
    {
      tool: "Shell voicings",
      desc: "Simple chord shapes that use only the most important notes and leave space for melody.",
    },
    {
      tool: "Fills",
      desc: "Small musical ideas that connect one sung line or phrase to the next.",
    },
    {
      tool: "Natural harmonics",
      desc: "Light touches on the string that create a bell-like sound.",
    },
    {
      tool: "Hammer-ons as grace notes",
      desc: "Tiny quick hammer-ons before a melody note can make the phrase sound smoother and more human.",
    },
    {
      tool: "Walking bass",
      desc: "The bass line moves step by step instead of jumping straight to the next chord.",
    },
  ],
  philosophy: [
    {
      title: "Go slow, then move on",
      body: "Do not advance until the level is actually solid. A slow but real foundation is better than a fast one that falls apart.",
    },
    {
      title: "The thumb comes first",
      body: "The thumb is the base of the whole sound. Make it steady before adding harder parts on top.",
    },
    {
      title: "The melody leads",
      body: "Bass and harmony support the tune. The tune should be the line people remember.",
    },
    {
      title: "Learn, then make it yours",
      body: "Studying other players is useful, but the end goal is to create your own version and your own sound.",
    },
    {
      title: "Record often",
      body: "A short weekly recording is one of the fastest ways to notice what is really happening.",
    },
  ],
  mentalModels: [
    {
      title: "Bass, harmony, melody",
      body: "Think of fingerstyle as three layers: the bass keeps time, the middle notes fill space, and the melody carries the song.",
    },
    {
      title: "Build the song in steps",
      body: "Listen first, find the key, map the chords, place the melody, add fills, then play the whole thing.",
    },
    {
      title: "Work on the weak spot",
      body: "Do not practice everything equally. Spend extra time on the part that breaks first.",
    },
    {
      title: "Use small chunks",
      body: "Practice in short sections, then connect them. That makes the whole song more stable.",
    },
    {
      title: "Sing first",
      body: "If you can sing a phrase, you are much closer to playing it well.",
    },
  ],
  plateaus: [
    {
      type: "Thumb stuck",
      solution:
        "Bass changes feel messy → practice the thumb alone through the chord changes for a few minutes every day.",
    },
    {
      type: "Melody buried",
      solution:
        "The tune is hard to hear → lower the bass, bring the melody forward, and record again to check the balance.",
    },
    {
      type: "Songs sound too similar",
      solution:
        "Study a different style for a while — classical, jazz, or flamenco — and borrow one useful idea.",
    },
    {
      type: "Speed stops improving",
      solution:
        "Slow the part down, find the exact hand problem, and fix that before pushing faster again.",
    },
    {
      type: "Creative block",
      solution:
        "Stop copying for a bit and make a short intro, fill, or ending of your own.",
    },
  ],
  blueprint1hr: [
    {
      block: "Warm-up",
      time: "5 min",
      desc: "Open strings, easy finger motion, and relaxed hand position. Start calm.",
    },
    {
      block: "Main technique",
      time: "10 min",
      desc: "Work on one hard skill only, such as thumb control or clean melody notes.",
    },
    {
      block: "Song work",
      time: "15 min",
      desc: "Practice one section of the current song slowly and cleanly.",
    },
    {
      block: "Record and review",
      time: "10 min",
      desc: "Record a short take, listen back, and write one fix.",
    },
    {
      block: "Full song run",
      time: "10 min",
      desc: "Play one piece from start to finish without stopping.",
    },
    {
      block: "Ear or free play",
      time: "10 min",
      desc: "Use the time for singing, listening, or simple creative playing.",
    },
  ],
  blueprint2hr: [
    {
      block: "Second technique",
      time: "15 min",
      desc: "Train a different skill from the first session block.",
    },
    {
      block: "New song map",
      time: "20 min",
      desc: "Listen to a new song and map the chords, melody, and shape.",
    },
    {
      block: "Reference study",
      time: "10 min",
      desc: "Watch or listen to a good performance and note three useful details.",
    },
    {
      block: "Original idea",
      time: "15 min",
      desc: "Write a fill, intro, ending, or small variation of your own.",
    },
    {
      block: "Record and compare",
      time: "10 min",
      desc: "Record the work and compare it with the original goal.",
    },
  ],
};

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export default function GuitarMastery() {
  const [activeTab, setActiveTab] = useState(
    () => loadState().activeTab || "level-0",
  );
  const [expanded, setExpanded] = useState({});
  const [checked, setChecked] = useState(() => loadState().checked || {});
  const [sessionsDone, setSessionsDone] = useState(
    () => loadState().sessionsDone || {},
  );
  const [streak, setStreak] = useState(
    () => loadState().streak || { count: 0, lastDate: null },
  );
  const [extraTab, setExtraTab] = useState("philosophy");

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ activeTab, checked, sessionsDone, streak }),
    );
  }, [activeTab, checked, sessionsDone, streak]);

  const switchTab = (id) => setActiveTab(id);
  const toggle = (k) => setExpanded((p) => ({ ...p, [k]: !p[k] }));
  const checkM = (k) => setChecked((p) => ({ ...p, [k]: !p[k] }));

  const markSession = (key) => {
    const willBeDone = !sessionsDone[key];
    setSessionsDone((p) => ({ ...p, [key]: willBeDone }));
    if (willBeDone) {
      const today = new Date().toISOString().split("T")[0];
      setStreak((prev) => {
        if (prev.lastDate === today) return prev;
        const yesterday = new Date(Date.now() - 86400000)
          .toISOString()
          .split("T")[0];
        return {
          count: prev.lastDate === yesterday ? prev.count + 1 : 1,
          lastDate: today,
        };
      });
    }
  };

  const resetAll = () => {
    if (window.confirm("Reset ALL progress? This cannot be undone.")) {
      setChecked({});
      setSessionsDone({});
      setStreak({ count: 0, lastDate: null });
    }
  };

  const getMilestoneProgress = (levelId) => {
    const ms = LEVELS_DATA[levelId]?.milestones || [];
    const done = ms.filter((_, i) => checked[`m-${levelId}-${i}`]).length;
    return {
      done,
      total: ms.length,
      pct: ms.length ? Math.round((done / ms.length) * 100) : 0,
    };
  };

  const getSessionCount = (levelId) =>
    Object.keys(sessionsDone).filter(
      (k) => k.startsWith(`sess-${levelId}-`) && sessionsDone[k],
    ).length;

  const totalMilestoneDone = LEVELS_DATA.reduce(
    (sum, _, i) => sum + getMilestoneProgress(i).done,
    0,
  );
  const totalMilestones = LEVELS_DATA.reduce(
    (sum, _, i) => sum + getMilestoneProgress(i).total,
    0,
  );
  const totalSessions = Object.values(sessionsDone).filter(Boolean).length;

  const currentLevelId = activeTab.startsWith("level-")
    ? parseInt(activeTab.split("-")[1])
    : null;
  const levelMeta = currentLevelId !== null ? LEVEL_META[currentLevelId] : null;
  const levelData =
    currentLevelId !== null ? LEVELS_DATA[currentLevelId] : null;
  const c = levelMeta?.color || "#f5c542";

  const {
    done: mDone,
    total: mTotal,
    pct: mPct,
  } = currentLevelId !== null
    ? getMilestoneProgress(currentLevelId)
    : { done: 0, total: 0, pct: 0 };

  const tabs = [
    ...LEVEL_META.map((l) => ({ id: `level-${l.id}`, short: l.label })),
    { id: "extras", short: "✦ Extras" },
  ];

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <div style={{ maxWidth: 860, margin: "0 auto", paddingBottom: 80 }}>
        {/* ── HERO ── */}
        <div style={{ padding: "48px 20px 0", textAlign: "center" }}>
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 14,
              letterSpacing: 6,
              color: "#e0e6f0",
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            The Complete Fingerstyle Curriculum
          </div>
          <h1
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(70px,9vw,110px)",
              letterSpacing: 2,
              lineHeight: 0.9,
              color: "#f5f0e8",
              marginBottom: 10,
            }}
          >
            FINGERSTYLE
            <br />
            <span
              style={{ WebkitTextStroke: "1px #ccd4e2", color: "transparent" }}
            >
              MASTERY
            </span>
          </h1>
          <div
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: 22,
              color: "#f5c542",
              marginBottom: 6,
            }}
          >
            P — I — M — A
          </div>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: 20,
              color: "#dfd4bf",
              marginBottom: 24,
              lineHeight: 1.5,
            }}
          >
            Beginner → Advanced Fingerstyle — 9 Levels, step by step
          </p>

          {/* Stats strip */}
          <div
            style={{
              display: "flex",
              gap: 8,
              justifyContent: "center",
              flexWrap: "wrap",
              marginBottom: 20,
            }}
          >
            {[
              {
                label: `🔥 ${streak.count} day streak`,
                bg: streak.count > 0 ? "#f5c54288" : "#ffffff22",
                border: streak.count > 0 ? "#f5c54255" : "#ffffff22",
              },
              {
                label: `✓ ${totalSessions} sessions done`,
                bg: totalSessions > 0 ? "#4ade8055" : "#ffffff22",
                border: totalSessions > 0 ? "#4ade8044" : "#ffffff22",
              },
              {
                label: `★ ${totalMilestoneDone}/${totalMilestones} milestones`,
                bg: totalMilestoneDone > 0 ? "#c084fc55" : "#ffffff22",
                border: totalMilestoneDone > 0 ? "#c084fc44" : "#ffffff22",
              },
            ].map((s, i) => (
              <div
                key={i}
                className="stat-chip"
                style={{
                  padding: "6px 14px",
                  background: s.bg,
                  border: `1px solid ${s.border}`,
                  color: "#f8f1e7",
                  fontSize: 16,
                }}
              >
                {s.label}
              </div>
            ))}
          </div>

          {/* Philosophy pills */}
          <div
            style={{
              display: "flex",
              gap: 6,
              justifyContent: "center",
              flexWrap: "wrap",
              marginBottom: 40,
            }}
          >
            {[
              "Thumb first",
              "Sing before playing",
              "Melody leads",
              "Make it yours",
            ].map((p) => (
              <span
                key={p}
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 13,
                  padding: "4px 10px",
                  border: "1px solid #333344",
                  borderRadius: 2,
                  color: "#dfd4bf",
                  letterSpacing: 1,
                }}
              >
                {p}
              </span>
            ))}
          </div>
        </div>

        {/* ── NAV ── */}
        <div
          style={{
            position: "sticky",
            top: 0,
            zIndex: 100,
            background: "#06070b",
            borderBottom: "1px solid #16161f",
            padding: "0 20px",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 0,
              overflowX: "auto",
              paddingBottom: 1,
              scrollbarWidth: "none",
            }}
          >
            {tabs.map((t) => {
              const isLevel = t.id.startsWith("level-");
              const lid = isLevel ? parseInt(t.id.split("-")[1]) : null;
              const tc = isLevel ? LEVEL_META[lid].color : "#f5c542";
              const isActive = activeTab === t.id;
              const mpct = isLevel ? getMilestoneProgress(lid).pct : 0;
              return (
                <button
                  key={t.id}
                  className="nav-pill"
                  onClick={() => switchTab(t.id)}
                  style={{
                    position: "relative",
                    padding: "14px 14px 12px",
                    border: "none",
                    background: "transparent",
                    color: isActive ? tc : "#ccd4e2",
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 14,
                    letterSpacing: 0.5,
                    cursor: "pointer",
                    borderBottom: isActive
                      ? `2px solid ${tc}`
                      : "2px solid transparent",
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                  }}
                >
                  {t.short}
                  {isLevel && mpct > 0 && (
                    <span
                      style={{
                        display: "block",
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        height: 2,
                        width: `${mpct}%`,
                        background: tc,
                        opacity: 0.35,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── LEVEL CONTENT ── */}
        {currentLevelId !== null && levelMeta && levelData && (
          <div className="fade-in" style={{ padding: "32px 20px 0" }}>
            {/* Level Header */}
            <div style={{ marginBottom: 32 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 14,
                  flexWrap: "wrap",
                  marginBottom: 6,
                }}
              >
                <div
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 14,
                    letterSpacing: 3,
                    color: c,
                    textTransform: "uppercase",
                  }}
                >
                  {levelMeta.label}
                </div>
                <div
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 13,
                    color: "#b6bfd1",
                    letterSpacing: 1,
                  }}
                >
                  {levelMeta.duration}
                </div>
              </div>
              <h2
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(36px,7vw,64px)",
                  letterSpacing: 1,
                  color: "#f5f0e8",
                  lineHeight: 1,
                  marginBottom: 4,
                }}
              >
                {levelMeta.name}
              </h2>
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  fontSize: 20,
                  color: "#dfd4bf",
                  marginBottom: 18,
                }}
              >
                {levelMeta.tagline}
              </div>
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 19,
                  color: "#f1e9dc",
                  lineHeight: 1.7,
                  marginBottom: 20,
                }}
              >
                {levelData.goal}
              </div>

              {/* Progress Bar */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 6,
                }}
              >
                <div
                  className="progress-bar-track"
                  style={{ flex: 1, height: 4 }}
                >
                  <div
                    className="progress-bar-fill"
                    style={{ height: "100%", width: `${mPct}%`, background: c }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 13,
                    color: "#b6bfd1",
                    flexShrink: 0,
                  }}
                >
                  {mDone}/{mTotal} milestones · {mPct}%
                </div>
              </div>
            </div>

            {/* Showcase Card */}
            {levelData.showcase && (
              <div
                style={{
                  background: "#0c0d14",
                  border: `1px solid ${c}33`,
                  borderLeft: `3px solid ${c}`,
                  borderRadius: 6,
                  padding: "16px 20px",
                  marginBottom: 28,
                }}
              >
                <div
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 12,
                    letterSpacing: 2,
                    color: c,
                    textTransform: "uppercase",
                    marginBottom: 8,
                  }}
                >
                  ✦ Level Showcase — Graduation Piece
                </div>
                <div
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 26,
                    color: "#f5f0e8",
                    letterSpacing: 0.5,
                    marginBottom: 4,
                  }}
                >
                  {levelData.showcase.song}
                </div>
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 18,
                    color: "#dfd4bf",
                    lineHeight: 1.6,
                    marginBottom: 6,
                  }}
                >
                  {levelData.showcase.why}
                </div>
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: "italic",
                    fontSize: 17,
                    color: c + "cc",
                  }}
                >
                  Target: {levelData.showcase.target}
                </div>
              </div>
            )}

            {/* Weekly Schedule */}
            <Section title="Weekly Schedule" color={c}>
              {levelData.schedule.map((week, wi) => {
                const wKey = `w-${currentLevelId}-${wi}`;
                const isOpen = !!expanded[wKey];
                return (
                  <div
                    key={wi}
                    style={{
                      marginBottom: 8,
                      border: "1px solid #1a1a24",
                      borderRadius: 6,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      className="card-hover"
                      onClick={() => toggle(wKey)}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "14px 18px",
                        background: "#0e0e16",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          gap: 14,
                          alignItems: "baseline",
                          flexWrap: "wrap",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "'Bebas Neue', sans-serif",
                            fontSize: 24,
                            color: c,
                            letterSpacing: 1,
                          }}
                        >
                          {week.week}
                        </span>
                        <span
                          style={{
                            fontFamily: "'Cormorant Garamond', serif",
                            fontStyle: "italic",
                            fontSize: 18,
                            color: "#e0e6f0",
                          }}
                        >
                          {week.theme}
                        </span>
                      </div>
                      <span
                        className={`expand-btn${isOpen ? " open" : ""}`}
                        style={{
                          color: c,
                          fontSize: 24,
                          lineHeight: 1,
                          flexShrink: 0,
                        }}
                      >
                        +
                      </span>
                    </div>
                    {isOpen && (
                      <div
                        className="slide-open"
                        style={{
                          padding: "4px 18px 18px",
                          background: "#0a0a12",
                        }}
                      >
                        {week.items.map((item, ii) => {
                          const sessKey = `sess-${currentLevelId}-${wi}-${ii}`;
                          const isDone = !!sessionsDone[sessKey];
                          return (
                            <div
                              key={ii}
                              style={{
                                marginTop: 16,
                                paddingTop: 16,
                                borderTop:
                                  ii === 0 ? "none" : "1px solid #1a1a24",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "flex-start",
                                  marginBottom: 10,
                                  gap: 10,
                                  flexWrap: "wrap",
                                }}
                              >
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "baseline",
                                    gap: 10,
                                    flexWrap: "wrap",
                                  }}
                                >
                                  {item.priority && (
                                    <span
                                      style={{
                                        fontFamily: "'DM Mono', monospace",
                                        fontSize: 12,
                                        background: c + "33",
                                        color: c,
                                        padding: "2px 6px",
                                        borderRadius: 2,
                                        letterSpacing: 1,
                                      }}
                                    >
                                      KEY
                                    </span>
                                  )}
                                  <span
                                    style={{
                                      fontFamily: "'DM Mono', monospace",
                                      fontSize: 13,
                                      color: "#c2cbda",
                                      letterSpacing: 0.5,
                                    }}
                                  >
                                    {item.days}
                                  </span>
                                  <span
                                    style={{
                                      fontFamily: "'Cormorant Garamond', serif",
                                      fontWeight: 700,
                                      fontSize: 21,
                                      color: "#f6ede2",
                                    }}
                                  >
                                    {item.focus}
                                  </span>
                                  {item.bpm && (
                                    <span
                                      className="bpm-badge"
                                      style={{
                                        background: "#1a1a28",
                                        color: "#ccd4e2",
                                      }}
                                    >
                                      {item.bpm}
                                    </span>
                                  )}
                                </div>
                                <button
                                  className="sess-btn"
                                  onClick={() => markSession(sessKey)}
                                  style={{
                                    padding: "5px 12px",
                                    background: isDone ? c : "transparent",
                                    border: `1px solid ${isDone ? c : "#2a2a38"}`,
                                    borderRadius: 3,
                                    color: isDone ? "#06070b" : "#c2cbda",
                                    fontFamily: "'DM Mono', monospace",
                                    fontSize: 12,
                                    letterSpacing: 1,
                                    flexShrink: 0,
                                  }}
                                >
                                  {isDone ? "✓ DONE" : "MARK DONE"}
                                </button>
                              </div>
                              <div
                                style={{
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: 6,
                                  marginBottom: 10,
                                }}
                              >
                                {item.tasks.map((task, ti) => (
                                  <div
                                    key={ti}
                                    style={{
                                      display: "flex",
                                      gap: 10,
                                      alignItems: "flex-start",
                                    }}
                                  >
                                    <div
                                      className="priority-dot"
                                      style={{
                                        background: c,
                                        opacity: 0.5,
                                        marginTop: 8,
                                      }}
                                    />
                                    <div
                                      style={{
                                        fontFamily:
                                          "'Cormorant Garamond', serif",
                                        fontSize: 19,
                                        color: "#f1e9dc",
                                        lineHeight: 1.55,
                                      }}
                                    >
                                      {task}
                                    </div>
                                  </div>
                                ))}
                              </div>
                              {item.tip && (
                                <div
                                  style={{
                                    borderLeft: `2px solid ${c}55`,
                                    paddingLeft: 14,
                                    marginTop: 6,
                                  }}
                                >
                                  <div
                                    style={{
                                      fontFamily: "'Cormorant Garamond', serif",
                                      fontStyle: "italic",
                                      fontSize: 18,
                                      color: c + "cc",
                                      lineHeight: 1.55,
                                    }}
                                  >
                                    {item.tip}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </Section>

            {/* Daily Routine */}
            <Section title="Daily Practice Routine" color={c}>
              <div style={{ display: "grid", gap: 6 }}>
                {levelData.routine.map((r, ri) => (
                  <div
                    key={ri}
                    style={{
                      display: "flex",
                      gap: 0,
                      background: "#0e0e16",
                      border: "1px solid #1a1a24",
                      borderRadius: 6,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        padding: "12px 14px",
                        background: c + "18",
                        borderRight: `1px solid ${c}22`,
                        minWidth: 80,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "'DM Mono', monospace",
                          fontSize: 14,
                          color: c,
                          textAlign: "center",
                          letterSpacing: 0.5,
                        }}
                      >
                        {r.time}
                      </div>
                    </div>
                    <div style={{ padding: "12px 16px", flex: 1 }}>
                      <div
                        style={{
                          fontFamily: "'Bebas Neue', sans-serif",
                          fontSize: 19,
                          color: "#f6ede2",
                          letterSpacing: 0.5,
                          marginBottom: 2,
                        }}
                      >
                        {r.block}
                      </div>
                      <div
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontSize: 18,
                          color: "#d6dde9",
                          lineHeight: 1.4,
                        }}
                      >
                        {r.focus}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            {/* Skills Deep Dive */}
            <Section title="Technique Deep Dives" color={c}>
              {levelData.skills.map((skill, si) => {
                const sKey = `sk-${currentLevelId}-${si}`;
                const isOpen = !!expanded[sKey];
                return (
                  <div
                    key={si}
                    style={{
                      marginBottom: 8,
                      border: "1px solid #1a1a24",
                      borderRadius: 6,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      className="card-hover"
                      onClick={() => toggle(sKey)}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "14px 18px",
                        background: "#0e0e16",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontWeight: 700,
                          fontSize: 21,
                          color: "#f6ede2",
                        }}
                      >
                        {skill.name}
                      </span>
                      <span
                        className={`expand-btn${isOpen ? " open" : ""}`}
                        style={{ color: c, fontSize: 24, lineHeight: 1 }}
                      >
                        +
                      </span>
                    </div>
                    {isOpen && (
                      <div
                        className="slide-open"
                        style={{
                          padding: "6px 18px 18px",
                          background: "#0a0a12",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 7,
                            marginBottom: 16,
                            marginTop: 10,
                          }}
                        >
                          {skill.points.map((pt, pi) => (
                            <div
                              key={pi}
                              style={{
                                display: "flex",
                                gap: 10,
                                alignItems: "flex-start",
                              }}
                            >
                              <div
                                className="priority-dot"
                                style={{ background: c, marginTop: 8 }}
                              />
                              <div
                                style={{
                                  fontFamily: "'Cormorant Garamond', serif",
                                  fontSize: 19,
                                  color: "#f1e9dc",
                                  lineHeight: 1.55,
                                }}
                              >
                                {pt}
                              </div>
                            </div>
                          ))}
                        </div>
                        {skill.resources && skill.resources.length > 0 && (
                          <div
                            style={{
                              borderTop: "1px solid #1a1a24",
                              paddingTop: 12,
                            }}
                          >
                            <div
                              style={{
                                fontFamily: "'DM Mono', monospace",
                                fontSize: 12,
                                letterSpacing: 2,
                                color: "#c2cbda",
                                marginBottom: 8,
                              }}
                            >
                              RESOURCES
                            </div>
                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 5,
                              }}
                            >
                              {skill.resources.map((res, ri) => (
                                <div
                                  key={ri}
                                  className="resource-tag"
                                  style={{
                                    fontFamily: "'Cormorant Garamond', serif",
                                    fontSize: 17,
                                    color: "#e0e6f0",
                                    lineHeight: 1.4,
                                  }}
                                >
                                  {res}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </Section>

            {/* Milestones */}
            <Section title="Level Milestones" color={c}>
              <div style={{ marginBottom: 10 }}>
                <div
                  className="progress-bar-track"
                  style={{ height: 3, marginBottom: 14 }}
                >
                  <div
                    className="progress-bar-fill"
                    style={{ height: "100%", width: `${mPct}%`, background: c }}
                  />
                </div>
              </div>
              {levelData.milestones.map((ms, mi) => {
                const mKey = `m-${currentLevelId}-${mi}`;
                const isDone = !!checked[mKey];
                return (
                  <div
                    key={mi}
                    className="milestone-row"
                    onClick={() => checkM(mKey)}
                    style={{
                      display: "flex",
                      gap: 14,
                      alignItems: "flex-start",
                      padding: "10px 0",
                      borderBottom:
                        mi < levelData.milestones.length - 1
                          ? "1px solid #14141e"
                          : "none",
                      opacity: isDone ? 0.65 : 1,
                    }}
                  >
                    <div
                      className="check-box"
                      style={{
                        width: 18,
                        height: 18,
                        border: `1.5px solid ${isDone ? c : "#2a2a38"}`,
                        borderRadius: 3,
                        background: isDone ? c : "transparent",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    >
                      {isDone && (
                        <span
                          style={{
                            color: "#06070b",
                            fontSize: 14,
                            fontWeight: 700,
                          }}
                        >
                          ✓
                        </span>
                      )}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: 19,
                        color: isDone ? "#ccd4e2" : "#f1e9dc",
                        lineHeight: 1.5,
                        textDecoration: isDone ? "line-through" : "none",
                      }}
                    >
                      {ms}
                    </div>
                  </div>
                );
              })}
            </Section>

            {/* Repertoire */}
            <Section title="Level Repertoire" color={c}>
              <div style={{ display: "grid", gap: 8 }}>
                {levelData.repertoire.map((rep, ri) => (
                  <div
                    key={ri}
                    style={{
                      background: "#0e0e16",
                      border: "1px solid #1a1a24",
                      borderRadius: 6,
                      padding: "14px 18px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        gap: 12,
                        alignItems: "baseline",
                        flexWrap: "wrap",
                        marginBottom: 4,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontWeight: 700,
                          fontSize: 21,
                          color: "#f8f1e7",
                        }}
                      >
                        {rep.song}
                      </div>
                      <div
                        style={{
                          fontFamily: "'DM Mono', monospace",
                          fontSize: 13,
                          color: "#c2cbda",
                        }}
                      >
                        {rep.artist}
                      </div>
                    </div>
                    <div
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: 17,
                        color: "#d6dde9",
                        lineHeight: 1.5,
                      }}
                    >
                      {rep.skills}
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          </div>
        )}

        {/* ── EXTRAS ── */}
        {activeTab === "extras" && (
          <div className="fade-in" style={{ padding: "32px 20px 0" }}>
            <div style={{ marginBottom: 28 }}>
              <div
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 13,
                  letterSpacing: 3,
                  color: "#f5c542",
                  marginBottom: 8,
                }}
              >
                REFERENCE LIBRARY
              </div>
              <h2
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 52,
                  letterSpacing: 1,
                  color: "#f5f0e8",
                  marginBottom: 6,
                }}
              >
                The Fingerstyle Guide
              </h2>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  fontSize: 19,
                  color: "#d6dde9",
                  lineHeight: 1.6,
                }}
              >
                Everything outside the weekly schedules: simple rules,
                song-roadmap help, tone advice, practice plans, and the habits
                that help you improve faster.
              </p>
            </div>

            {/* Extras Nav */}
            <div
              style={{
                display: "flex",
                gap: 6,
                flexWrap: "wrap",
                marginBottom: 28,
              }}
            >
              {[
                { id: "roadmap", label: "Roadmap" },
                { id: "practiceRules", label: "Practice Rules" },
                { id: "toneChecklist", label: "Tone" },
                { id: "performanceChecklist", label: "Performance" },
                { id: "philosophy", label: "Philosophy" },
                { id: "kenneths_toolbox", label: "Useful Tools" },
                { id: "mistakes", label: "Mistakes" },
                { id: "mentalModels", label: "Mental Models" },
                { id: "plateaus", label: "Plateaus" },
                { id: "blueprint", label: "Practice Plan" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  className="tab-link"
                  onClick={() => setExtraTab(tab.id)}
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 13,
                    letterSpacing: 1,
                    padding: "6px 14px",
                    background:
                      extraTab === tab.id ? "#f5c54222" : "transparent",
                    border: `1px solid ${extraTab === tab.id ? "#f5c542" : "#2a2a38"}`,
                    borderRadius: 3,
                    color: extraTab === tab.id ? "#f5c542" : "#ccd4e2",
                    cursor: "pointer",
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {extraTab === "roadmap" &&
              (() => {
                const roadmap = LEVELS_DATA.map((level, idx) => ({
                  ...level,
                  meta: LEVEL_META[idx],
                }));
                return (
                  <div className="fade-in" style={{ display: "grid", gap: 10 }}>
                    {roadmap.map((item, i) => (
                      <div
                        key={i}
                        style={{
                          background: "#0e0e16",
                          border: "1px solid #1a1a24",
                          borderRadius: 6,
                          padding: "16px 18px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            gap: 12,
                            flexWrap: "wrap",
                            alignItems: "baseline",
                            marginBottom: 8,
                          }}
                        >
                          <div
                            style={{
                              fontFamily: "'DM Mono', monospace",
                              fontSize: 14,
                              color: item.meta.color,
                              letterSpacing: 2,
                            }}
                          >
                            {item.meta.label}
                          </div>
                          <div
                            style={{
                              fontFamily: "'Bebas Neue', sans-serif",
                              fontSize: 24,
                              color: "#f5f0e8",
                              letterSpacing: 1,
                            }}
                          >
                            {item.meta.name}
                          </div>
                        </div>
                        <div
                          style={{
                            fontFamily: "'Cormorant Garamond', serif",
                            fontSize: 19,
                            color: "#f1e9dc",
                            lineHeight: 1.6,
                            marginBottom: 10,
                          }}
                        >
                          {item.meta.tagline}
                        </div>
                        <div style={{ display: "grid", gap: 6 }}>
                          {(item.repertoire || []).length ? (
                            item.repertoire.map((r, ri) => (
                              <div
                                key={ri}
                                style={{
                                  display: "flex",
                                  gap: 10,
                                  alignItems: "flex-start",
                                }}
                              >
                                <div
                                  style={{
                                    color: item.meta.color,
                                    flexShrink: 0,
                                    fontSize: 19,
                                    marginTop: 2,
                                  }}
                                >
                                  •
                                </div>
                                <div
                                  style={{
                                    fontFamily: "'Cormorant Garamond', serif",
                                    fontSize: 18,
                                    color: "#ebe3d6",
                                    lineHeight: 1.5,
                                  }}
                                >
                                  <strong>{r.song}</strong>
                                  {r.artist ? ` — ${r.artist}` : ""}
                                  {r.skills ? ` · ${r.skills}` : ""}
                                </div>
                              </div>
                            ))
                          ) : (
                            <div
                              style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontSize: 18,
                                color: "#d6dde9",
                              }}
                            >
                              No songs listed here yet.
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}
            {extraTab === "practiceRules" && (
              <div className="fade-in" style={{ display: "grid", gap: 10 }}>
                {EXTRAS_DATA.practiceRules.map((p, pi) => (
                  <div
                    key={pi}
                    style={{
                      background: "#0e0e16",
                      border: "1px solid #1a1a24",
                      borderRadius: 6,
                      padding: "16px 18px",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: 24,
                        color: "#f5c542",
                        letterSpacing: 1,
                        marginBottom: 6,
                      }}
                    >
                      {p.title}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: 19,
                        color: "#f1e9dc",
                        lineHeight: 1.6,
                      }}
                    >
                      {p.body}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {extraTab === "toneChecklist" && (
              <div className="fade-in" style={{ display: "grid", gap: 10 }}>
                {EXTRAS_DATA.toneChecklist.map((t, ti) => (
                  <div
                    key={ti}
                    style={{
                      background: "#0e0e16",
                      border: "1px solid #1a1a24",
                      borderRadius: 6,
                      padding: "16px 18px",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: 24,
                        color: "#60a5fa",
                        letterSpacing: 1,
                        marginBottom: 6,
                      }}
                    >
                      {t.title}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: 19,
                        color: "#f1e9dc",
                        lineHeight: 1.6,
                      }}
                    >
                      {t.body}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {extraTab === "performanceChecklist" && (
              <div className="fade-in" style={{ display: "grid", gap: 10 }}>
                {EXTRAS_DATA.performanceChecklist.map((p, pi) => (
                  <div
                    key={pi}
                    style={{
                      background: "#0e0e16",
                      border: "1px solid #1a1a24",
                      borderRadius: 6,
                      padding: "16px 18px",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: 24,
                        color: "#c084fc",
                        letterSpacing: 1,
                        marginBottom: 6,
                      }}
                    >
                      {p.title}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: 19,
                        color: "#f1e9dc",
                        lineHeight: 1.6,
                      }}
                    >
                      {p.body}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {extraTab === "philosophy" && (
              <div className="fade-in" style={{ display: "grid", gap: 10 }}>
                {EXTRAS_DATA.philosophy.map((p, pi) => (
                  <div
                    key={pi}
                    style={{
                      background: "#0e0e16",
                      border: "1px solid #1a1a24",
                      borderRadius: 6,
                      padding: "18px 20px",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontWeight: 700,
                        fontSize: 28,
                        color: "#f4e9d8",
                        marginBottom: 8,
                      }}
                    >
                      {p.title}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: 20,
                        color: "#f8f1e7",
                        lineHeight: 1.65,
                      }}
                    >
                      {p.body}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {extraTab === "kenneths_toolbox" && (
              <div className="fade-in" style={{ display: "grid", gap: 8 }}>
                {EXTRAS_DATA.kenneths_toolbox.map((t, ti) => (
                  <div
                    key={ti}
                    style={{
                      background: "#0e0e16",
                      border: "1px solid #1a1a24",
                      borderRadius: 6,
                      padding: "14px 18px",
                      display: "flex",
                      gap: 16,
                      flexWrap: "wrap",
                      alignItems: "flex-start",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: 22,
                        color: "#f5c542",
                        letterSpacing: 1,
                        flexShrink: 0,
                        minWidth: 130,
                      }}
                    >
                      {t.tool}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: 20,
                        color: "#f1e9dc",
                        lineHeight: 1.6,
                        flex: 1,
                      }}
                    >
                      {t.desc}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {extraTab === "mistakes" && (
              <div className="fade-in" style={{ display: "grid", gap: 8 }}>
                {EXTRAS_DATA.mistakes.map((m, mi) => (
                  <div
                    key={mi}
                    style={{
                      background: "#0e0e16",
                      border: "1px solid #1a1a24",
                      borderRadius: 6,
                      padding: "16px 18px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: 14,
                        marginBottom: 6,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'DM Mono', monospace",
                          fontSize: 15,
                          color: "#a7b0c4",
                        }}
                      >
                        {m.n}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontWeight: 700,
                          fontSize: 24,
                          color: "#f6ecdf",
                        }}
                      >
                        {m.title}
                      </span>
                    </div>
                    <div
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: 19,
                        color: "#e5ddcf",
                        lineHeight: 1.6,
                      }}
                    >
                      {m.body}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {extraTab === "mentalModels" && (
              <div className="fade-in" style={{ display: "grid", gap: 10 }}>
                {EXTRAS_DATA.mentalModels.map((m, mi) => (
                  <div
                    key={mi}
                    style={{
                      background: "#0e0e16",
                      border: "1px solid #1a1a24",
                      borderRadius: 6,
                      padding: "18px 20px",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontWeight: 700,
                        fontSize: 30,
                        color: "#f4e9d8",
                        marginBottom: 8,
                      }}
                    >
                      {m.title}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: 20,
                        color: "#f8f1e7",
                        lineHeight: 1.65,
                      }}
                    >
                      {m.body}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {extraTab === "plateaus" && (
              <div className="fade-in">
                <div style={{ display: "grid", gap: 8, marginBottom: 28 }}>
                  {EXTRAS_DATA.plateaus.map((p, pi) => (
                    <div
                      key={pi}
                      style={{
                        background: "#0e0e16",
                        border: "1px solid #1a1a24",
                        borderRadius: 6,
                        padding: "14px 18px",
                        display: "flex",
                        gap: 14,
                        flexWrap: "wrap",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "'Bebas Neue', sans-serif",
                          fontSize: 22,
                          color: "#22d3ee",
                          letterSpacing: 1,
                          flexShrink: 0,
                          minWidth: 160,
                        }}
                      >
                        {p.type}
                      </div>
                      <div
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontSize: 20,
                          color: "#f1e9dc",
                          lineHeight: 1.55,
                          flex: 1,
                        }}
                      >
                        {p.solution}
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 21,
                    color: "#f2e6d0",
                    letterSpacing: 1,
                    marginBottom: 12,
                  }}
                >
                  Universal Plateau-Breaking Strategies
                </div>
                {[
                  "Completely remove one layer (bass, melody, or harmony) and rebuild it from scratch at 50% tempo",
                  "Transcribe a player outside of fingerstyle — a jazz pianist, a violin melody, a vocal phrase. Import that language.",
                  "Record yourself and listen back in a different room, on a phone speaker. Brutal honesty is the fastest teacher.",
                  "Play for a non-guitarist and ask 'did the melody come through clearly?' Their answer is more honest than any guitarist's.",
                  "Take 3 days off completely. Return with fresh ears. You'll hear both what improved and what needs work.",
                ].map((s, si) => (
                  <div
                    key={si}
                    style={{ display: "flex", gap: 10, marginBottom: 10 }}
                  >
                    <div
                      style={{
                        color: "#f5c542",
                        flexShrink: 0,
                        fontSize: 19,
                        marginTop: 4,
                      }}
                    >
                      ✦
                    </div>
                    <div
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: 20,
                        color: "#f1e9dc",
                        lineHeight: 1.55,
                      }}
                    >
                      {s}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {extraTab === "blueprint" && (
              <div className="fade-in">
                <div
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 22,
                    color: "#f2e6d0",
                    letterSpacing: 1,
                    marginBottom: 12,
                  }}
                >
                  The 60-Minute Daily Blueprint
                </div>
                <div style={{ display: "grid", gap: 6, marginBottom: 28 }}>
                  {EXTRAS_DATA.blueprint1hr.map((b, bi) => (
                    <div
                      key={bi}
                      style={{
                        display: "flex",
                        gap: 0,
                        background: "#0e0e16",
                        border: "1px solid #1a1a24",
                        borderRadius: 6,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          padding: "12px 14px",
                          background: "#f5c54214",
                          borderRight: "1px solid #f5c54222",
                          minWidth: 70,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <div
                          style={{
                            fontFamily: "'DM Mono', monospace",
                            fontSize: 13,
                            color: "#f5c542",
                            textAlign: "center",
                          }}
                        >
                          {b.time}
                        </div>
                      </div>
                      <div style={{ padding: "12px 16px", flex: 1 }}>
                        <div
                          style={{
                            fontFamily: "'Bebas Neue', sans-serif",
                            fontSize: 18,
                            color: "#f6ede2",
                            letterSpacing: 0.5,
                            marginBottom: 2,
                          }}
                        >
                          {b.block}
                        </div>
                        <div
                          style={{
                            fontFamily: "'Cormorant Garamond', serif",
                            fontSize: 18,
                            color: "#d6dde9",
                            lineHeight: 1.4,
                          }}
                        >
                          {b.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 22,
                    color: "#f2e6d0",
                    letterSpacing: 1,
                    marginBottom: 12,
                  }}
                >
                  Additional 60 Minutes (2-Hour Practitioners)
                </div>
                <div style={{ display: "grid", gap: 6 }}>
                  {EXTRAS_DATA.blueprint2hr.map((b, bi) => (
                    <div
                      key={bi}
                      style={{
                        display: "flex",
                        gap: 0,
                        background: "#0e0e16",
                        border: "1px solid #1a1a24",
                        borderRadius: 6,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          padding: "12px 14px",
                          background: "#c084fc14",
                          borderRight: "1px solid #c084fc22",
                          minWidth: 70,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <div
                          style={{
                            fontFamily: "'DM Mono', monospace",
                            fontSize: 13,
                            color: "#c084fc",
                            textAlign: "center",
                          }}
                        >
                          {b.time}
                        </div>
                      </div>
                      <div style={{ padding: "12px 16px", flex: 1 }}>
                        <div
                          style={{
                            fontFamily: "'Bebas Neue', sans-serif",
                            fontSize: 18,
                            color: "#f6ede2",
                            letterSpacing: 0.5,
                            marginBottom: 2,
                          }}
                        >
                          {b.block}
                        </div>
                        <div
                          style={{
                            fontFamily: "'Cormorant Garamond', serif",
                            fontSize: 18,
                            color: "#d6dde9",
                            lineHeight: 1.4,
                          }}
                        >
                          {b.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div
          style={{
            textAlign: "center",
            padding: "60px 20px 20px",
            borderTop: "1px solid #14141e",
            marginTop: 60,
          }}
        >
          <div
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: 20,
              color: "#ccd4e2",
              lineHeight: 1.8,
            }}
          >
            "The goal is not to play guitar. The goal is to make music."
            <br />
            <span style={{ fontSize: 17, color: "#b6bfd1" }}>
              — The only thing that matters, from Day 1 to the end
            </span>
          </div>
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 12,
              color: "#a7b0c4",
              marginTop: 14,
              letterSpacing: 2,
            }}
          >
            FINGERSTYLE MASTERY SYSTEM · FROM P-I-M-A TO KENNETH ACOUSTIC
          </div>
          <button
            className="reset-btn"
            onClick={resetAll}
            style={{
              marginTop: 24,
              background: "transparent",
              border: "1px solid #2a2a38",
              borderRadius: 3,
              padding: "6px 16px",
              color: "#b6bfd1",
              fontFamily: "'DM Mono', monospace",
              fontSize: 13,
              letterSpacing: 2,
              cursor: "pointer",
            }}
          >
            RESET ALL PROGRESS
          </button>
        </div>
      </div>
    </>
  );
}

// ── Section Helper ─────────────────────────────────────────────────────────────
function Section({ title, color, children }) {
  return (
    <div style={{ marginBottom: 36 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 14,
        }}
      >
        <div
          style={{
            width: 3,
            height: 16,
            background: color,
            borderRadius: 2,
            flexShrink: 0,
          }}
        />
        <div
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 20,
            letterSpacing: 1.5,
            color: "#dfd4bf",
          }}
        >
          {title}
        </div>
      </div>
      {children}
    </div>
  );
}
