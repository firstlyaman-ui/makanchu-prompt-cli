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

export function getEpisode(n) {
  const data = loadSeason1();
  const ep = data.episodes.find((e) => e.n === Number(n));
  if (!ep) {
    const list = data.episodes.map((e) => `  ${e.n}. ${e.title}`).join("\n");
    throw new Error(`Episode ${n} not found. Season 1 has episodes 1–12:\n${list}`);
  }
  return { data, ep };
}
