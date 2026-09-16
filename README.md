# makanchu-prompt-cli

Small open-source CLI that prints **Makanchu Adventures** master prompts for AI video tools (Runway, Kling, Luma, Pika, Sora, and similar).

Paste the output into your generator. Season 1 (12 episodes) ships embedded; the universal trending template is fillable from flags.

## Safety (read this)

**Stylized cartoon / Pixar-like toddler character only.**

- **Never** photorealistic
- **Never** real-human likeness or face clone
- **Never** deepfake / live-action face swap

MAKANCHU is a fictional preschool cartoon character for ages 2–5. If you attach a reference image, use it only for wardrobe / silhouette / color — do **not** copy a real child’s face.

## Install

```bash
git clone https://github.com/firstlyaman-ui/makanchu-prompt-cli.git
cd makanchu-prompt-cli
npm link          # optional: puts `makanchu` on your PATH
# or run directly:
node bin/makanchu.js --help
```

Requires Node.js 18+.

## Commands

| Command | What it prints |
|---------|----------------|
| `makanchu style` | GLOBAL STYLE LOCK + negative prompt |
| `makanchu episode <1-12>` | Filled Season 1 episode master prompt |
| `makanchu shots --episode <n>` | 10-shot list for that episode |
| `makanchu fill --title … --hook …` | Blank trending template with your slots |
| `makanchu list` | Season 1 episode index |

### Examples

```bash
# Style lock + negatives (paste first on every generation)
makanchu style

# Episode 1 master prompt
makanchu episode 1

# 10-shot breakdown for Episode 1
makanchu shots --episode 1

# Custom fill
makanchu fill \
  --title "The Missing Red Flower" \
  --hook "Where did the red flower go?" \
  --problem "one terracotta pot is empty" \
  --beat1 "shiny leaf under ledge" \
  --beat2 "friendly bee by chains" \
  --beat3 "smooth pebble behind pots" \
  --helper "cheerful garden bird" \
  --resolve "finds flower by red pavers; replants" \
  --lesson "look carefully; be kind to plants" \
  --thumb "WHERE'S THE FLOWER?" \
  --with-shots
```

## What’s inside

```
bin/makanchu.js          # CLI entry
src/                     # style, fill, episode helpers
data/season1.json        # Season 1 slots + shots (1–12)
prompts/                 # Source markdown copied from the Makanchu pack
  TRENDING_MASTER_PROMPT.md
  MASTER_PROMPTS_SEASON1.md
  MASTER_PROMPT_ep1.md
```

Prompt text is reused from the Makanchu Adventures source pack — not invented here.

## Character lock (summary)

Cute stylized toddler boy ~2–3; short dark textured hair; large dark curious eyes; gentle shy smile. Outfit: white long-sleeve charcoal-stripe shirt, navy cargo shorts with “Kc” patch, white socks, brown-tan cartoon sandals. World: Sunny Garden Park (grey I-pavers + red accent line, white ledge, bushes, terracotta pots with red flowers).

Catchphrase (every outro): **“Makanchu finds it! See you next adventure!”**

## License

[MIT](./LICENSE)

## Topics

kids · youtube · prompts · cli · javascript
