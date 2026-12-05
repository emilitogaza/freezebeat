import assert from "node:assert/strict";
import { test } from "node:test";
import {
  between,
  clock,
  DEFAULT_SETTINGS,
  freeze,
  pause,
  play,
  READY,
  shuffled,
  tick,
} from "./game.ts";

const s = DEFAULT_SETTINGS;
const mid = () => 0.5;

test("the music stops between the shortest and longest play time", () => {
  let game = play(READY, s, mid);
  assert.equal(game.untilStop, 16.5);
  game = tick(game, 16, s, mid);
  assert.equal(game.phase, "playing");
  game = tick(game, 1, s, mid);
  assert.equal(game.phase, "frozen");
});

test("a freeze waits for the host unless it resumes by itself", () => {
  const frozen = freeze(s, mid);
  assert.equal(tick(frozen, 600, s, mid).phase, "frozen");
  const auto = { ...s, autoResume: true };
  assert.equal(tick(frozen, frozen.freezeFor - 0.1, auto, mid).phase, "frozen");
  assert.equal(tick(frozen, frozen.freezeFor, auto, mid).phase, "playing");
});

test("a pause keeps the time left until the stop", () => {
  const paused = pause(tick(play(READY, s, mid), 5, s, mid));
  assert.equal(tick(paused, 100, s, mid), paused);
  assert.equal(play(paused, s, () => 0).untilStop, 11.5);
});

test("a resume after a freeze picks a new play time", () => {
  const frozen = freeze(s, mid);
  assert.equal(play(frozen, s, () => 0).untilStop, s.minPlay);
});

test("helpers", () => {
  assert.equal(
    between(10, 5, () => 1),
    10
  );
  assert.equal(clock(65.9), "1:05");
  assert.deepEqual(
    shuffled([1, 2, 3], () => 0.99),
    [1, 2, 3]
  );
  assert.deepEqual([...shuffled([1, 2, 3, 4])].sort(), [1, 2, 3, 4]);
});
