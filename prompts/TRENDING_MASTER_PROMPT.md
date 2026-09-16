# MAKANCHU — Universal Trending Video Master Prompt
Copy-paste into Runway / Kling / Luma / Pika / Sora / etc. Fill the `{{...}}` slots per episode.

---

## 1) GLOBAL STYLE LOCK (always paste first)

Create a wholesome kids YouTube **story** video made to trend with preschool families: **16:9**, **1920×1080**, warm daylight, soft cinematic but gentle, ages 2–5.

**Style:** 3D animated **Pixar-like** toddler character only — bright, clean, child-safe.  
**NOT** photorealistic, **NOT** real-human likeness, **NOT** deepfake, **NOT** live-action face clone.

**Character consistency lock — MAKANCHU:** cute stylized toddler boy ~2–3 years old; short dark textured hair with slight wet look; large dark curious eyes; gentle shy smile; high forehead; small sturdy build.  
**Outfit (identical every shot):** white long-sleeve button shirt with thin charcoal vertical stripes and small black buttons, sleeves cuffed; navy cargo shorts with small red-yellow “Kc” patch on the right thigh and white drawstring; white socks; brown-tan cartoon-strap sandals. Soft natural skin tones; friendly kids-animation proportions.

**World lock — Sunny Garden Park:** interlocking grey I-shaped pavers with a **red paver accent line**; low white concrete ledge; round bright-green trimmed bushes; thin metal posts with dark chains; terracotta pots with vivid red flowers; lush green trees; soft pale sky; misty distant hill. Bright overhead sun, soft shadows.

**Camera / pacing:** eye-level toddler height; smooth slow moves; cozy framing; calm clear beats; looping-friendly; no jump cuts that scare.

**Audio (if supported):** warm parent narrator; soft birds + light breeze; gentle music bed; **no** sudden loud sounds.

**Series catchphrase (every outro):** “Makanchu finds it! See you next adventure!”

**Negative prompt (append every generation):**  
photorealistic real child, real human face clone, deepfake, uncanny valley, scary, horror, dark atmosphere, violence, weapons, romance, text watermarks, logos, distorted hands, extra fingers, adult proportions, noisy grain, shaky cam, jump scares, on-screen UI chrome

**Reference photo rule:** if an image is attached, use only as **wardrobe / silhouette / color** guide. Instruct: “stylized cartoon toddler inspired by outfit and silhouette — do **not** copy a real child’s face.”

---

## 2) TRENDING STORY ENGINE (fill once per video)

**Episode title:** {{EPISODE_TITLE}}  
**Hook question (first 3 seconds):** {{HOOK_QUESTION}}  
**Tiny problem:** {{PROBLEM}}  
**3 search beats (friendly discoveries, not the answer yet):** {{BEAT_1}}, {{BEAT_2}}, {{BEAT_3}}  
**Helper (bird / butterfly / toy / light):** {{HELPER}}  
**Discovery + gentle resolve:** {{RESOLVE}}  
**Soft lesson (one line):** {{LESSON}}  
**Runtime target:** 8–10 minutes (longer YouTube story, not Shorts-first)  
**Thumbnail text (3–5 words, ALL CAPS curiosity):** {{THUMB_TEXT}}

### Master generation prompt (paste after Style Lock)

A gentle 8–10 minute kids adventure titled “{{EPISODE_TITLE}}.”  
Opening hook: MAKANCHU looks to camera in the sunny garden and asks “{{HOOK_QUESTION}}” because {{PROBLEM}}.  
He goes on a tiny wholesome quest through the locked garden world. Search beats: {{BEAT_1}}; {{BEAT_2}}; {{BEAT_3}} — each finds a small friendly discovery but not the final answer. Helper: {{HELPER}} leads him along the red paver line. Climax/resolve: {{RESOLVE}}. Soft lesson: {{LESSON}}.  
Outro: MAKANCHU waves and says “Makanchu finds it! See you next adventure!”  
Keep MAKANCHU’s outfit and face style identical in every shot; wholesome, bright, continuous design.

---

## 3) 10-SHOT TEMPLATE (generate in order, then stitch)

1. **Hook (0:00–0:15)** — Close-medium MAKANCHU; show the problem instantly; curious eyes to camera.  
2. **Setup walk (0:15–1:30)** — Slow toddle along grey + red pavers; name garden pieces.  
3. **Problem (1:30–2:30)** — Feel it gently (sad → curious); restate hook.  
4. **Search A (2:30–3:30)** — {{BEAT_1}}  
5. **Search B (3:30–4:30)** — {{BEAT_2}}  
6. **Search C (4:30–5:30)** — {{BEAT_3}}  
7. **Helper (5:30–6:30)** — {{HELPER}} guides along red pavers.  
8. **Discovery (6:30–7:30)** — Find the answer; two-hand gentle care.  
9. **Resolve (7:30–8:30)** — Fix / return / share; warm satisfaction.  
10. **Outro (8:30–9:30)** — Wave + catchphrase; bright end pose; no baked-in text.

For each shot, paste: **Style Lock + Negative + one shot line + “character consistency lock MAKANCHU.”**

---

## 4) YOUTUBE PACK (trending packaging)

**Title formula:**  
`Makanchu Adventures | {{EPISODE_TITLE}} | Kids Story`

**Alt title (curiosity):**  
`{{HOOK_QUESTION}} | Makanchu Adventures`

**Description seed:**  
Makanchu Adventures — gentle preschool storytime. {{LESSON}}  
Character: MAKANCHU (stylized cartoon toddler).  
#Makanchu #KidsStory #Preschool #ToddlerStorytime #KidsYouTube #GentleAdventure

**Tags:** Makanchu Adventures, kids story, toddler storytime, preschool cartoon, gentle adventure, kids YouTube

**Thumbnail:** big MAKANCHU face (emotion) + one clear prop + {{THUMB_TEXT}} in 3–5 huge words. High contrast. No clutter.

---

## 5) QUICK FILL EXAMPLES

| Slot | Ep1 example |
|------|-------------|
| EPISODE_TITLE | The Missing Red Flower |
| HOOK_QUESTION | Where did the red flower go? |
| PROBLEM | one terracotta pot is empty |
| BEAT_1–3 | shiny leaf under ledge; friendly bee by chains; smooth pebble behind pots |
| HELPER | cheerful garden bird |
| RESOLVE | finds flower by red pavers; replants; tiny watering can |
| LESSON | look carefully; be kind to plants; don’t give up |
| THUMB_TEXT | WHERE’S THE FLOWER? |

---

## 6) TRENDING RULES (don’t break these)

1. Hook question in first 3 seconds.  
2. Same character + same garden every episode (series memory).  
3. One tiny problem → search → helper → kind resolve (never scary stakes).  
4. Catchphrase every outro (recall + series binge).  
5. Long-form story first; Shorts are cutdowns later.  
6. Never photoreal / real-face clone.
