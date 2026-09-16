/** Fill the trending story-engine template from CLI flags. */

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
  } = slots;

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
  } = slots;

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
