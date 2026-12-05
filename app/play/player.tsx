"use client";

import { ListMusic, Pause, Play, SkipForward, SlidersHorizontal } from "lucide-react";
import { m } from "motion/react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  between,
  clock,
  DEFAULT_SETTINGS,
  freeze,
  type Game,
  pause,
  play,
  READY,
  type Settings,
  shuffled,
  tick,
} from "@/lib/game";
import { tracks } from "@/lib/tracks";
import { useStored } from "@/lib/use-stored";
import { cn } from "@/lib/utils";
import { SettingsSheet } from "./settings-sheet";
import { SongsSheet } from "./songs-sheet";
import "./play.css";

const COPY = {
  ready: ["Ready?", "Get everyone on the floor, then press play."],
  playing: ["Dance!", "Keep moving. The music stops when you least expect it."],
  paused: ["Paused", "Press play to pick up where you left off."],
  frozen: ["Freeze!", "Nobody moves. Anyone who wobbles is out."],
} as const;

const DEFAULT_MIX = tracks.slice(0, 12).map((t) => t.id);

const BOUNCE = { type: "spring", stiffness: 500, damping: 12 } as const;

function kick(t: number) {
  const attack = 0.12;
  return t < attack
    ? Math.sin(((t / attack) * Math.PI) / 2)
    : ((1 - t) / (1 - attack)) ** 2;
}

export function Player() {
  const audio = useRef<HTMLAudioElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [stored, setSettings] = useStored<Settings>(
    "freezebeat:settings",
    DEFAULT_SETTINGS
  );
  const [storedMix, setMix] = useStored<string[]>("freezebeat:mix", DEFAULT_MIX);
  const settings = useMemo(() => ({ ...DEFAULT_SETTINGS, ...stored }), [stored]);
  const mix = useMemo(() => {
    const ids = Array.isArray(storedMix) ? storedMix : DEFAULT_MIX;
    return tracks.filter((t) => ids.includes(t.id)).map((t) => t.id);
  }, [storedMix]);

  const [game, setGame] = useState<Game>(READY);
  const [order, setOrder] = useState(mix);
  const [current, setCurrent] = useState(mix[0]);
  const [at, setAt] = useState(0);
  const [errors, setErrors] = useState(0);
  const [sheet, setSheet] = useState<"songs" | "settings" | null>(null);

  const settingsRef = useRef(settings);
  const phaseRef = useRef(game.phase);
  useEffect(() => {
    settingsRef.current = settings;
    phaseRef.current = game.phase;
  });

  const track = tracks.find((t) => t.id === current) ?? null;
  const phase = game.phase;
  const playing = phase === "playing";

  useEffect(() => {
    const next = settings.shuffle ? shuffled(mix) : mix;
    setOrder(next);
    if (!next.length) setGame(pause);
    setCurrent((id) =>
      phaseRef.current !== "ready" && id && next.includes(id) ? id : next[0]
    );
  }, [mix, settings.shuffle]);

  useEffect(() => {
    const el = audio.current;
    if (!el) return;
    if (phase === "playing")
      el.play().catch((e) => e.name === "NotAllowedError" && setGame(pause));
    else el.pause();
  }, [phase]);

  useEffect(() => {
    if (audio.current) audio.current.volume = settings.volume;
  }, [settings.volume]);

  useEffect(() => {
    if (phase !== "playing" && phase !== "frozen") return;
    const el = audio.current;
    let last = performance.now();
    const step = () => {
      const now = performance.now();
      const dt = (now - last) / 1000;
      last = now;
      setGame((g) => tick(g, dt, settingsRef.current));
    };
    const id = setInterval(step, 200);
    // Timers are throttled in a hidden tab, timeupdate keeps coming while the music plays
    el?.addEventListener("timeupdate", step);
    return () => {
      clearInterval(id);
      el?.removeEventListener("timeupdate", step);
    };
  }, [phase]);

  const bpm = track?.bpm;
  useEffect(() => {
    const el = stage.current;
    if (!el || !bpm || phase !== "playing") return;
    const beat = 60 / bpm;
    let frame = 0;
    const loop = () => {
      const beats = (audio.current?.currentTime ?? 0) / beat;
      el.style.setProperty("--kick", kick(beats % 1).toFixed(3));
      el.style.setProperty("--side", Math.floor(beats) % 2 ? "1" : "-1");
      frame = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      cancelAnimationFrame(frame);
      el.style.setProperty("--kick", "0");
    };
  }, [phase, bpm]);

  const active = phase !== "ready";
  useEffect(() => {
    if (!active || !settings.keepAwake || !("wakeLock" in navigator)) return;
    let lock: WakeLockSentinel | null = null;
    let done = false;
    const request = () =>
      navigator.wakeLock
        .request("screen")
        .then((l) => {
          if (done) l.release();
          else lock = l;
        })
        .catch(() => {});
    const onVisible = () => {
      if (document.visibilityState === "visible") request();
    };
    request();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      done = true;
      document.removeEventListener("visibilitychange", onVisible);
      lock?.release();
    };
  }, [active, settings.keepAwake]);

  function next() {
    const i = order.indexOf(current);
    const id = order[(i + 1) % order.length];
    const el = audio.current;
    if (id === current && el) {
      el.currentTime = settings.randomStart ? between(0, (el.duration || 0) * 0.4) : 0;
      if (playing) el.play().catch(() => {});
    }
    setCurrent(id);
    setAt(0);
  }

  function start() {
    const el = audio.current;
    if (el?.error) el.load();
    el?.play().catch(() => {});
    setGame((g) => play(g, settingsRef.current));
  }

  function onBig() {
    if (playing) setGame(freeze(settingsRef.current));
    else start();
  }

  const [word, sub] = COPY[phase];
  let note: string = sub;
  if (errors >= order.length)
    note = "The music won't load. Check your connection, then press play.";
  if (!track) note = "Pick at least one song to play.";
  const freezeLeft = Math.ceil(game.freezeFor - game.frozenFor);
  const big = {
    playing: {
      label: "Stop now",
      Icon: Pause,
      tone: "bg-fill-raised text-ink ring-fill-raised/30",
    },
    frozen: {
      label: "Resume",
      Icon: Play,
      tone: "bg-brand text-brand-ink ring-brand/20",
    },
    paused: { label: "Play", Icon: Play, tone: "bg-brand text-brand-ink ring-brand/20" },
    ready: { label: "Play", Icon: Play, tone: "bg-brand text-brand-ink ring-brand/20" },
  }[phase];

  return (
    <div
      ref={stage}
      className={cn(
        "flex min-h-dvh flex-col text-ink transition-colors duration-200",
        playing ? "bg-brand" : "bg-fill"
      )}
    >
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 pt-4 pb-6 sm:max-w-lg sm:pt-8">
        <header className="flex items-center justify-between">
          <Link
            href="/"
            className="fb-bob rounded-2 font-[780] text-xl tracking-[-0.02em]"
          >
            Freezebeat
          </Link>
          <div className="fb-bob flex gap-2">
            <button
              type="button"
              onClick={() => setSheet("songs")}
              aria-label="Choose songs"
              className="grid size-11 place-items-center rounded-4 bg-fill-raised/60 transition-colors hover:bg-fill-raised"
            >
              <ListMusic className="icon-5" />
            </button>
            <button
              type="button"
              onClick={() => setSheet("settings")}
              aria-label="Settings"
              className="grid size-11 place-items-center rounded-4 bg-fill-raised/60 transition-colors hover:bg-fill-raised"
            >
              <SlidersHorizontal className="icon-5" />
            </button>
          </div>
        </header>

        <div className="mt-10 flex flex-col gap-2.5">
          <h1 className="fb-dance text-8xl leading-[0.9]" aria-live="polite">
            {word}
          </h1>
          <p className="fb-bob font-medium text-lg" aria-live="polite">
            {note}
          </p>
          {settings.countdown && playing && (
            <p className="font-bold tabular-nums">
              Next stop in {Math.ceil(game.untilStop)} s
            </p>
          )}
          {settings.countdown && phase === "frozen" && settings.autoResume && (
            <p className="font-bold tabular-nums">
              Music is back in {Math.max(0, freezeLeft)} s
            </p>
          )}
        </div>

        <div className="fb-pump grid flex-1 place-items-center py-10">
          {track ? (
            <m.button
              type="button"
              onClick={onBig}
              initial={false}
              animate={{ borderRadius: playing ? 64 : 48 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.9 }}
              transition={BOUNCE}
              className={cn(
                "flex size-61 flex-col items-center justify-center gap-2 ring-14 transition-colors duration-200",
                big.tone
              )}
            >
              <big.Icon className="icon-16 icon-bold fill-current" />
              <span className="font-[800] text-3xl tracking-[-0.02em]">{big.label}</span>
              {phase === "frozen" && (
                <span className="font-semibold tabular-nums">
                  Frozen {clock(game.frozenFor)}
                </span>
              )}
            </m.button>
          ) : (
            <button
              type="button"
              onClick={() => setSheet("songs")}
              className="flex size-61 flex-col items-center justify-center gap-2 rounded-16 bg-brand text-brand-ink ring-14 ring-brand/20 transition-transform hover:scale-[1.02] active:scale-95"
            >
              <ListMusic className="icon-16 icon-bold" />
              <span className="font-[800] text-3xl tracking-[-0.02em]">Pick songs</span>
            </button>
          )}
        </div>

        {track && (
          <div className="flex items-center gap-3 rounded-6 bg-fill-raised py-3.5 pr-3.5 pl-4.5">
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <p className="fb-bob truncate font-bold text-lg leading-tight">
                {track.title}
              </p>
              <p className="truncate text-ink-dim text-sm">
                {track.style} · {track.bpm} BPM
              </p>
              <div className="flex items-center gap-2.5">
                <div className="h-1.5 flex-1 overflow-hidden rounded-1 bg-brand/20">
                  <div
                    className="h-full rounded-1 bg-brand"
                    style={{ width: `${Math.min(100, (at / track.duration) * 100)}%` }}
                  />
                </div>
                <span className="text-ink-dim text-xs tabular-nums">
                  {clock(at)} / {clock(track.duration)}
                </span>
              </div>
            </div>
            <div className="flex shrink-0 gap-1.5">
              <m.button
                type="button"
                onClick={() => (playing ? setGame(pause) : start())}
                aria-label={playing ? "Pause" : "Play"}
                initial={false}
                animate={{ borderRadius: playing ? 20 : 12 }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.85 }}
                transition={BOUNCE}
                className="grid size-12 shrink-0 place-items-center bg-fill-dark text-ink-flip"
              >
                {playing ? (
                  <Pause className="icon-5 fill-current" />
                ) : (
                  <Play className="icon-5 fill-current" />
                )}
              </m.button>
              <button
                type="button"
                onClick={next}
                aria-label="Next song"
                className="grid size-12 shrink-0 place-items-center rounded-5 border-2 border-border transition-colors hover:bg-fill"
              >
                <SkipForward className="icon-5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* biome-ignore lint/a11y/useMediaCaption: instrumental music, there is nothing to caption */}
      <audio
        ref={audio}
        src={track?.src}
        preload="auto"
        onEnded={next}
        onError={() => {
          setErrors(errors + 1);
          if (errors + 1 < order.length) next();
          else setGame(pause);
        }}
        onTimeUpdate={(e) => setAt(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          if (settingsRef.current.randomStart)
            el.currentTime = between(0, el.duration * 0.4);
        }}
        onCanPlay={(e) => {
          setErrors(0);
          if (phaseRef.current === "playing") e.currentTarget.play().catch(() => {});
        }}
      />

      <SongsSheet
        open={sheet === "songs"}
        onClose={() => setSheet(null)}
        picked={mix}
        onChange={setMix}
        onListen={() => setGame(pause)}
        volume={settings.volume}
      />
      <SettingsSheet
        open={sheet === "settings"}
        onClose={() => setSheet(null)}
        settings={settings}
        onChange={setSettings}
      />
    </div>
  );
}
