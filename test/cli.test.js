import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { getEpisode, isValidEpisodeNumber } from "../src/episodes.js";
import { sanitizeSlot, fillMasterPrompt, fillShotList } from "../src/fill.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const cli = (...args) => spawnSync(process.execPath, [join(root, "src", "cli.js"), ...args], { encoding: "utf8" });

test("episode numbers: only clean decimal integers 1-12", () => {
  for (const ok of ["1", "9", "10", "12", 1, 12]) assert.equal(isValidEpisodeNumber(ok), true, String(ok));
  for (const bad of ["01", "0", "13", "1.0", "1e0", "0x1", " 1", "1 ", "+1", "-1", "", "abc", "1\n", null, undefined, true, 1.5])
    assert.equal(isValidEpisodeNumber(bad), false, JSON.stringify(bad));
  assert.equal(getEpisode("12").ep.n, 12);
  for (const bad of ["01", "1e0", "0x1", "13"]) assert.throws(() => getEpisode(bad), /Invalid episode/);
});

test("sanitizeSlot strips ANSI and control chars, keeps newline and tab", () => {
  assert.equal(sanitizeSlot("\u001b[31mred\u001b[0m"), "red");
  assert.equal(sanitizeSlot("a\u001b]0;evil title\u0007b"), "ab");
  assert.equal(sanitizeSlot("a\u001b]8;;http://x\u001b\\link"), "alink");
  assert.equal(sanitizeSlot("x\u0000\u0007\u0008\u007fy"), "xy");
  // 0x9B is the 8-bit CSI introducer, so the sequence up to its final byte is removed.
  assert.equal(sanitizeSlot("x\u009b31mz"), "xz");
  assert.equal(sanitizeSlot("x\u009by"), "x");
  assert.equal(sanitizeSlot("x\u009d0;title\u009cy"), "xy");
  assert.equal(sanitizeSlot("line1\nline2\tcol\r\nline3"), "line1\nline2\tcol\nline3");
  assert.equal(sanitizeSlot("plain text — ok"), "plain text — ok");
  assert.equal(sanitizeSlot(undefined), undefined);
});

test("fill output contains no escape sequences from slots", () => {
  const { master } = fillMasterPrompt({ title: "\u001b[2JHello", beat1: "b\u0007" });
  assert.ok(!master.includes("\u001b"));
  assert.ok(master.includes("Hello"));
  const shots = fillShotList({ beat1: "\u001b[31mA", helper: "H\u0000" }).join("\n");
  assert.ok(!/[\u001b\u0000]/.test(shots));
});

test("CLI: help, version, valid commands", () => {
  for (const args of [[], ["--help"], ["-h"], ["help"]]) {
    const r = cli(...args);
    assert.equal(r.status, 0);
    assert.match(r.stdout, /USAGE/);
  }
  assert.equal(cli("--version").stdout.trim(), "1.0.0");
  assert.equal(cli("-v").stdout.trim(), "1.0.0");
  for (const n of ["1", "12"]) assert.equal(cli("episode", n).status, 0);
  assert.equal(cli("ep", "--n", "4").status, 0);
  assert.equal(cli("episode", "--episode", "3").status, 0);
  assert.equal(cli("shots", "--episode", "2").status, 0);
  assert.equal(cli("shots", "3").status, 0);
  assert.equal(cli("shots", "--episode=5").status, 0);
  assert.equal(cli("style").status, 0);
  assert.equal(cli("list").status, 0);
  assert.equal(cli("episodes").status, 0);
  const f = cli("fill", "--title", "T", "--hook", "H", "--with-shots");
  assert.equal(f.status, 0);
  assert.match(f.stdout, /10-SHOT TEMPLATE/);
});

test("CLI: invalid episodes rejected", () => {
  for (const n of ["01", "1e0", "0x1", "1.0", "0", "13", "abc"]) {
    const r = cli("episode", n);
    assert.equal(r.status, 1, n);
    assert.match(r.stderr, /Invalid episode/);
  }
  assert.equal(cli("shots", "--episode", "1e0").status, 1);
  assert.equal(cli("episode").status, 1);
});

test("CLI: unknown flags and bad arguments rejected", () => {
  for (const args of [["fill", "--bogus", "x"], ["style", "--foo"], ["list", "--title", "x"], ["nope"], ["list", "extra"], ["episode", "1", "2"], ["fill", "--title"]]) {
    const r = cli(...args);
    assert.equal(r.status, 1, args.join(" "));
    assert.ok(r.stderr.length > 0);
  }
});

test("CLI: fill strips terminal escapes from slots", () => {
  const r = cli("fill", "--title", "\u001b[31mRED\u001b[0m", "--with-shots");
  assert.equal(r.status, 0);
  assert.ok(!r.stdout.includes("\u001b[31m"));
  assert.ok(r.stdout.includes("RED"));
});
