export type Phase = "ready" | "playing" | "paused" | "frozen";

export type Settings = {
  minPlay: number;
  maxPlay: number;
  autoResume: boolean;
  maxFreeze: number;
  countdown: boolean;
  randomStart: boolean;
  shuffle: boolean;
  keepAwake: boolean;
  volume: number;
};

export const DEFAULT_SETTINGS: Settings = {
  minPlay: 8,
  maxPlay: 25,
  autoResume: false,
  maxFreeze: 8,
  countdown: false,
  randomStart: true,
  shuffle: true,
  keepAwake: true,
  volume: 0.8,
};

export const MIN_FREEZE = 3;

export type Game = {
  phase: Phase;
  untilStop: number;
  frozenFor: number;
  freezeFor: number;
};

export const READY: Game = {
  phase: "ready",
  untilStop: 0,
  frozenFor: 0,
  freezeFor: 0,
};

type Rand = () => number;

export const between = (min: number, max: number, rand: Rand = Math.random) =>
  min + rand() * Math.max(0, max - min);

export function play(game: Game, s: Settings, rand?: Rand): Game {
  if (game.phase === "playing") return game;
  const untilStop =
    game.phase === "paused" && game.untilStop > 0
      ? game.untilStop
      : between(s.minPlay, s.maxPlay, rand);
  return { ...game, phase: "playing", untilStop };
}

export function pause(game: Game): Game {
  return game.phase === "playing" ? { ...game, phase: "paused" } : game;
}

export function freeze(s: Settings, rand?: Rand): Game {
  return {
    phase: "frozen",
    untilStop: 0,
    frozenFor: 0,
    freezeFor: between(MIN_FREEZE, Math.max(MIN_FREEZE, s.maxFreeze), rand),
  };
}

export function tick(game: Game, dt: number, s: Settings, rand?: Rand): Game {
  if (game.phase === "playing") {
    const untilStop = game.untilStop - dt;
    return untilStop <= 0 ? freeze(s, rand) : { ...game, untilStop };
  }
  if (game.phase === "frozen") {
    const frozenFor = game.frozenFor + dt;
    return s.autoResume && frozenFor >= game.freezeFor
      ? play({ ...game, frozenFor }, s, rand)
      : { ...game, frozenFor };
  }
  return game;
}

export function shuffled<T>(items: readonly T[], rand: Rand = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
