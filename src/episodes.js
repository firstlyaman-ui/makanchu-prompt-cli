import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_PATH = join(__dirname, "..", "data", "season1.json");

let _cache = null;

export function loadSeason1() {
  if (!_cache) {
    _cache = JSON.parse(readFileSync(DATA_PATH, "utf8"));
  }
  return _cache;
}

/** True only for a clean decimal integer string/number from 1 to 12 (no signs, spaces, leading zeros, exponents, or hex). */
export function isValidEpisodeNumber(n) {
  if (typeof n === "number") return Number.isInteger(n) && n >= 1 && n <= 12;
  return typeof n === "string" && /^(?:[1-9]|1[0-2])$/.test(n);
}

export function getEpisode(n) {
  const data = loadSeason1();
  const ep = isValidEpisodeNumber(n)
    ? data.episodes.find((e) => e.n === Number(n))
    : undefined;
  if (!ep) {
    const list = data.episodes.map((e) => `  ${e.n}. ${e.title}`).join("\n");
    // Don't echo control characters from user input back to the terminal.
    const shown = String(n).replace(/[\u0000-\u001f\u007f-\u009f]/g, "?").slice(0, 40);
    throw new Error(`Invalid episode "${shown}". Use a whole number from 1 to 12. Season 1 has episodes 1–12:\n${list}`);
  }
  return { data, ep };
}
