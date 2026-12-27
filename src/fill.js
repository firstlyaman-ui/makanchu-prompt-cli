/** Fill the trending story-engine template from CLI flags. */

// ANSI / VT escape sequences: CSI (ESC [ ... or 0x9B ...), OSC (ESC ] ... BEL/ST),
// DCS/SOS/PM/APC strings, and simple two/three-byte ESC sequences.
const ANSI_SEQUENCE =
  /(?:\u001B\[|\u009B)[0-?]*[ -/]*[@-~]|(?:\u001B\]|\u009D)[^\u0007\u001B\u009C]*(?:\u0007|\u001B\\|\u009C)?|\u001B[PX^_][^\u001B\u009C]*(?:\u001B\\|\u009C)?|\u001B[ -/]*[0-~]/g;

// Non-printable control characters (C0, DEL, C1), excluding tab (\t) and newline (\n).
const CONTROL_CHARS = /[\u0000-\u0008\u000B-\u001F\u007F-\u009F]/g;

/**
 * Strip ANSI escape sequences and non-printable control characters from
 * user-provided text so it cannot manipulate the terminal. Normal newlines
 * and tabs are preserved. Non-string values are returned unchanged.
 */
export function sanitizeSlot(value) {
  if (typeof value !== "string") return value;
  return value
    .replace(/\r\n?/g, "\n")
    .replace(ANSI_SEQUENCE, "")
    .replace(CONTROL_CHARS, "");
}

function sanitizeSlots(slots) {
  const clean = {};
  for (const [key, value] of Object.entries(slots ?? {})) {
    clean[key] = sanitizeSlot(value);
  }
  return clean;
}

export function fillMasterPrompt(slots) {
  const {
    title = "{{EPISODE_TITLE}}",
    hook = "{{HOOK_QUESTION}}",
    problem = "{{PROBLEM}}",
    beat1 = "{{BEAT_1}}",
    beat2 = "{{BEAT_2}}",
    beat3 = "{{BEAT_3}}",
    helper = "{{HELPER}}",
    resolve = "{{RESOLVE}}",
    lesson = "{{LESSON}}",
    thumb = "{{THUMB_TEXT}}",
  } = sanitizeSlots(slots);

  const engine = `**Episode title:** ${title}
**Hook question (first 3 seconds):** ${hook}
**Tiny problem:** ${problem}
**3 search beats (friendly discoveries, not the answer yet):** ${beat1}; ${beat2}; ${beat3}
**Helper (bird / butterfly / toy / light):** ${helper}
**Discovery + gentle resolve:** ${resolve}
**Soft lesson (one line):** ${lesson}
**Runtime target:** 8–10 minutes (longer YouTube story, not Shorts-first)
**Thumbnail text (3–5 words, ALL CAPS curiosity):** ${thumb}`;

  const master = `A gentle 8–10 minute kids adventure titled "${title}."
Opening hook: MAKANCHU looks to camera in the sunny garden and asks "${hook}" because ${problem}.
He goes on a tiny wholesome quest through the locked garden world. Search beats: ${beat1}; ${beat2}; ${beat3} — each finds a small friendly discovery but not the final answer. Helper: ${helper} leads him along the red paver line. Climax/resolve: ${resolve}. Soft lesson: ${lesson}.
Outro: MAKANCHU waves and says "Makanchu finds it! See you next adventure!"
Keep MAKANCHU's outfit and face style identical in every shot; wholesome, bright, continuous design.`;

  const youtube = `**Title:** Makanchu Adventures | ${title} | Kids Story
**Alt:** ${hook} | Makanchu Adventures
**Description seed:** Makanchu Adventures — gentle preschool storytime. ${lesson}
Character: MAKANCHU (stylized cartoon toddler).
#Makanchu #KidsStory #Preschool #ToddlerStorytime #KidsYouTube #GentleAdventure
**Thumbnail:** big MAKANCHU face (emotion) + one clear prop + ${thumb} in 3–5 huge words. High contrast. No clutter.`;

  return { engine, master, youtube };
}

export function fillShotList(slots) {
  const {
    beat1 = "{{BEAT_1}}",
    beat2 = "{{BEAT_2}}",
    beat3 = "{{BEAT_3}}",
    helper = "{{HELPER}}",
  } = sanitizeSlots(slots);

  return [
    "1. **Hook (0:00–0:15)** — Close-medium MAKANCHU; show the problem instantly; curious eyes to camera.",
    "2. **Setup walk (0:15–1:30)** — Slow toddle along grey + red pavers; name garden pieces.",
    "3. **Problem (1:30–2:30)** — Feel it gently (sad → curious); restate hook.",
    `4. **Search A (2:30–3:30)** — ${beat1}`,
    `5. **Search B (3:30–4:30)** — ${beat2}`,
    `6. **Search C (4:30–5:30)** — ${beat3}`,
    `7. **Helper (5:30–6:30)** — ${helper} guides along red pavers.`,
    "8. **Discovery (6:30–7:30)** — Find the answer; two-hand gentle care.",
    "9. **Resolve (7:30–8:30)** — Fix / return / share; warm satisfaction.",
    '10. **Outro (8:30–9:30)** — Wave + catchphrase; bright end pose; no baked-in text.',
  ];
}
