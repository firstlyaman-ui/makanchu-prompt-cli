#!/usr/bin/env node
/**
 * makanchu-prompt-cli — print Makanchu Adventures master / episode / shot prompts.
 * Stylized cartoon only. Never photoreal / deepfake.
 */

import { parseArgs as parseArgsStrict } from "node:util";
import { GLOBAL_STYLE_LOCK, NEGATIVE_PROMPT, REFERENCE_PHOTO_RULE, DISCLAIMER } from "./style.js";
import { fillMasterPrompt, fillShotList } from "./fill.js";
import { getEpisode, loadSeason1 } from "./episodes.js";

const VERSION = "1.0.0";

function usage() {
  return `makanchu-prompt-cli v${VERSION}
Print Makanchu Adventures prompts for AI video tools (Runway / Kling / Luma / Pika / Sora / etc.)

USAGE
  makanchu style                          Print GLOBAL STYLE LOCK + negative prompt
  makanchu episode <1-12>                 Print filled Season 1 episode master prompt
  makanchu shots --episode <1-12>         Print 10-shot list for a Season 1 episode
  makanchu fill [options]                 Fill blank trending template with your slots
  makanchu list                           List Season 1 episodes
  makanchu help                           Show this help

FILL OPTIONS
  --title <text>     Episode title
  --hook <text>      Hook question (first 3 seconds)
  --problem <text>   Tiny problem
  --beat1 <text>     Search beat 1
  --beat2 <text>     Search beat 2
  --beat3 <text>     Search beat 3
  --helper <text>    Helper character / guide
  --resolve <text>   Discovery + gentle resolve
  --lesson <text>    Soft one-line lesson
  --thumb <text>     Thumbnail text (3–5 words, ALL CAPS)
  --with-shots       Also print the 10-shot template filled with beats

SAFETY
  ${DISCLAIMER}
  For ages 2–5 preschool storytime. MIT licensed.

EXAMPLES
  makanchu style
  makanchu episode 1
  makanchu shots --episode 1
  makanchu fill --title "The Missing Red Flower" --hook "Where did the red flower go?" \\
    --problem "one terracotta pot is empty" --beat1 "shiny leaf under ledge" \\
    --beat2 "friendly bee by chains" --beat3 "smooth pebble behind pots" \\
    --helper "cheerful garden bird" --resolve "finds flower by red pavers; replants" \\
    --lesson "look carefully; be kind to plants" --thumb "WHERE'S THE FLOWER?"
`;
}

const OPTIONS = {
  help: { type: "boolean", short: "h" },
  version: { type: "boolean", short: "v" },
  episode: { type: "string" },
  n: { type: "string" },
  title: { type: "string" },
  hook: { type: "string" },
  problem: { type: "string" },
  beat1: { type: "string" },
  beat2: { type: "string" },
  beat3: { type: "string" },
  helper: { type: "string" },
  resolve: { type: "string" },
  lesson: { type: "string" },
  thumb: { type: "string" },
  "with-shots": { type: "boolean" },
};

// Flags each command accepts (besides --help/--version, which are always allowed).
const COMMAND_FLAGS = {
  style: [],
  episode: ["episode", "n"],
  ep: ["episode", "n"],
  shots: ["episode", "n"],
  shot: ["episode", "n"],
  fill: ["title", "hook", "problem", "beat1", "beat2", "beat3", "helper", "resolve", "lesson", "thumb", "with-shots"],
  list: [],
  episodes: [],
  help: [],
  version: [],
};

// Commands that take at most one positional argument (the episode number).
const ONE_POSITIONAL = new Set(["episode", "ep", "shots", "shot"]);

function parseArgs(argv) {
  let values;
  let positionals;
  try {
    ({ values, positionals } = parseArgsStrict({ args: argv.slice(2),
      options: OPTIONS,
      strict: true,
      allowPositionals: true,
    }));
  } catch (err) {
    // Unknown flags, missing values, or a value given to a boolean flag.
    throw new Error(`${err.message}\nRun "makanchu --help" for usage.`);
  }

  let cmd;
  let rest;
  if (positionals.length === 0) {
    cmd = values.version ? "version" : "help";
    rest = [];
  } else {
    cmd = positionals[0].toLowerCase();
    rest = positionals.slice(1);
  }

  const allowed = COMMAND_FLAGS[cmd];
  if (allowed) {
    const bad = Object.keys(values).filter(
      (k) => k !== "help" && k !== "version" && !allowed.includes(k),
    );
    if (bad.length) {
      throw new Error(
        `Option${bad.length > 1 ? "s" : ""} ${bad.map((k) => `--${k}`).join(", ")} not valid for "${cmd}".\nRun "makanchu --help" for usage.`,
      );
    }
    const maxPos = ONE_POSITIONAL.has(cmd) ? 1 : 0;
    if (rest.length > maxPos) {
      throw new Error(`Unexpected argument${rest.length - maxPos > 1 ? "s" : ""} for "${cmd}": ${rest.slice(maxPos).join(" ")}`);
    }
  }

  return { cmd, flags: values, positionals: rest };
}

function printStyle() {
  console.log(DISCLAIMER);
  console.log("");
  console.log("═══ GLOBAL STYLE LOCK (always paste first) ═══");
  console.log("");
  console.log(GLOBAL_STYLE_LOCK);
  console.log("");
  console.log("═══ NEGATIVE PROMPT (append every generation) ═══");
  console.log("");
  console.log(NEGATIVE_PROMPT);
  console.log("");
  console.log("═══ REFERENCE PHOTO RULE ═══");
  console.log("");
  console.log(REFERENCE_PHOTO_RULE);
}

function printEpisode(n) {
  const { data, ep } = getEpisode(n);
  console.log(DISCLAIMER);
  console.log("");
  console.log(`═══ EPISODE ${String(ep.n).padStart(2, "0")} — ${ep.title} ═══`);
  console.log(`YouTube: ${ep.ytTitle}`);
  console.log(`Length:  ${ep.length}`);
  console.log(`Lesson:  ${ep.lesson}`);
  console.log(`Thumb:   ${ep.thumbText}`);
  console.log(`Catchphrase: ${data.catchphrase}`);
  console.log("");
  console.log("─── STYLE LOCK (paste first) ───");
  console.log("");
  console.log(GLOBAL_STYLE_LOCK);
  console.log("");
  console.log("─── NEGATIVE ───");
  console.log(NEGATIVE_PROMPT);
  console.log("");
  console.log("─── MASTER EPISODE PROMPT ───");
  console.log("");
  console.log(ep.master);
  console.log("");
  console.log("─── STORY SLOTS ───");
  console.log(`Title:    ${ep.title}`);
  console.log(`Hook:     ${ep.hook}`);
  console.log(`Problem:  ${ep.problem}`);
  console.log(`Beats:    ${ep.beats.join("; ")}`);
  console.log(`Helper:   ${ep.helper}`);
  console.log(`Resolve:  ${ep.resolve}`);
  console.log(`Lesson:   ${ep.lesson}`);
}

function printShots(n) {
  const { ep } = getEpisode(n);
  console.log(DISCLAIMER);
  console.log("");
  console.log(`═══ 10-SHOT LIST — Ep ${ep.n}: ${ep.title} ═══`);
  console.log("For each shot: Style Lock + Negative + one shot line + \"character consistency lock MAKANCHU.\"");
  console.log("");
  ep.shots.forEach((s, i) => {
    console.log(`${i + 1}. ${s}`);
  });
  console.log("");
  console.log("─── NEGATIVE (append every shot) ───");
  console.log(NEGATIVE_PROMPT);
}

function printFill(flags) {
  const slots = {
    title: flags.title,
    hook: flags.hook,
    problem: flags.problem,
    beat1: flags.beat1,
    beat2: flags.beat2,
    beat3: flags.beat3,
    helper: flags.helper,
    resolve: flags.resolve,
    lesson: flags.lesson,
    thumb: flags.thumb,
  };

  console.log(DISCLAIMER);
  console.log("");
  console.log("═══ STYLE LOCK ═══");
  console.log("");
  console.log(GLOBAL_STYLE_LOCK);
  console.log("");
  console.log("═══ NEGATIVE ═══");
  console.log(NEGATIVE_PROMPT);
  console.log("");
  console.log("═══ STORY ENGINE (filled) ═══");
  console.log("");
  const { engine, master, youtube } = fillMasterPrompt(slots);
  console.log(engine);
  console.log("");
  console.log("═══ MASTER GENERATION PROMPT ═══");
  console.log("");
  console.log(master);
  console.log("");
  console.log("═══ YOUTUBE PACK ═══");
  console.log("");
  console.log(youtube);

  if (flags["with-shots"]) {
    console.log("");
    console.log("═══ 10-SHOT TEMPLATE ═══");
    console.log("");
    for (const line of fillShotList(slots)) {
      console.log(line);
    }
  }
}

function printList() {
  const data = loadSeason1();
  console.log(`${data.series} — Season ${data.season}`);
  console.log(DISCLAIMER);
  console.log("");
  for (const ep of data.episodes) {
    console.log(`  ${String(ep.n).padStart(2, "0")}. ${ep.title}  (${ep.thumbText})`);
  }
  console.log("");
  console.log(`Catchphrase: "${data.catchphrase}"`);
}

function main() {
  try {
    const { cmd, flags, positionals } = parseArgs(process.argv);

    if (flags.help && cmd !== "help") {
      console.log(usage());
      return;
    }

    switch (cmd) {
      case "style":
        printStyle();
        break;
      case "episode":
      case "ep": {
        const n = positionals[0] || flags.episode || flags.n;
        if (!n) {
          console.error("Usage: makanchu episode <1-12>");
          process.exit(1);
        }
        printEpisode(n);
        break;
      }
      case "shots":
      case "shot": {
        const n = flags.episode || flags.n || positionals[0];
        if (!n) {
          console.error("Usage: makanchu shots --episode <1-12>");
          process.exit(1);
        }
        printShots(n);
        break;
      }
      case "fill":
        printFill(flags);
        break;
      case "list":
      case "episodes":
        printList();
        break;
      case "help":
      case "--help":
      case "-h":
        console.log(usage());
        break;
      case "version":
      case "--version":
      case "-v":
        console.log(VERSION);
        break;
      default:
        console.error(`Unknown command: ${cmd}\n`);
        console.log(usage());
        process.exit(1);
    }
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

main();
