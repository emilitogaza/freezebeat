"use client";

import { useEffect, useState } from "react";
import { DEFAULT_SETTINGS, MIN_FREEZE, type Settings } from "@/lib/game";
import { cn } from "@/lib/utils";
import { Card, Chip, DualRange, Range, Switch, Tick } from "./controls";
import { Sheet } from "./sheet";

const PRESETS = [
  { label: "Kids", min: 15, max: 30 },
  { label: "Classic", min: 8, max: 25 },
  { label: "Hard", min: 3, max: 12 },
];

const SWITCHES: { key: keyof Settings; label: string; help: string }[] = [
  {
    key: "countdown",
    label: "Show the countdown",
    help: "Off by default, so even the host is surprised by the stop.",
  },
  {
    key: "randomStart",
    label: "Start songs at a random point",
    help: "Skips slow intros and keeps every round different.",
  },
  {
    key: "shuffle",
    label: "Shuffle the mix",
    help: "Plays the chosen songs in a new order.",
  },
  {
    key: "keepAwake",
    label: "Keep the screen awake",
    help: "The phone must stay on for the stops to happen.",
  },
];

export function SettingsSheet({
  open,
  onClose,
  settings,
  onChange,
}: {
  open: boolean;
  onClose: () => void;
  settings: Settings;
  onChange: (settings: Settings) => void;
}) {
  const set = (patch: Partial<Settings>) => onChange({ ...settings, ...patch });
  const { minPlay, maxPlay } = settings;

  // iOS ignores writes to volume, only the side buttons set it there
  const [canSetVolume, setCanSetVolume] = useState(true);
  useEffect(() => {
    const probe = new Audio();
    probe.volume = 0.5;
    setCanSetVolume(probe.volume === 0.5);
  }, []);

  return (
    <Sheet open={open} onClose={onClose} title="Settings">
      <Card title="How long the music plays">
        <p className="-mt-3 text-ink-dim">
          A random time in this range before each stop. Changes count from the next stop.
        </p>
        <DualRange
          low={minPlay}
          high={maxPlay}
          min={2}
          max={60}
          unit="s"
          labels={["Shortest play time", "Longest play time"]}
          onChange={(low, high) => set({ minPlay: low, maxPlay: high })}
        />
        <div className="grid grid-cols-3 gap-2">
          {PRESETS.map((p) => (
            <Chip
              key={p.label}
              active={p.min === minPlay && p.max === maxPlay}
              onClick={() => set({ minPlay: p.min, maxPlay: p.max })}
              className="flex h-auto flex-col px-2 py-2.5"
            >
              {p.label}
              <span className="font-medium text-sm opacity-70">
                {p.min}–{p.max} s
              </span>
            </Chip>
          ))}
        </div>
      </Card>

      <Card title="After a stop">
        <div role="radiogroup" aria-label="After a stop" className="grid gap-2">
          {[
            {
              auto: false,
              label: "Wait for me",
              help: "The music stays off until you tap Resume. Best when you judge who moved.",
            },
            {
              auto: true,
              label: "Resume by itself",
              help: `After a random freeze of ${MIN_FREEZE} to ${settings.maxFreeze} seconds.`,
            },
          ].map((o) => (
            <Tick
              key={o.label}
              type="radio"
              name="after-stop"
              checked={settings.autoResume === o.auto}
              onChange={() => set({ autoResume: o.auto })}
              className={cn(
                "items-start rounded-4 border-2 p-4 transition-colors",
                settings.autoResume === o.auto
                  ? "border-brand bg-brand/10"
                  : "border-border hover:bg-fill"
              )}
            >
              <span>
                <span className="block font-bold text-lg">{o.label}</span>
                <span className="block text-ink-dim">{o.help}</span>
              </span>
            </Tick>
          ))}
        </div>
        {settings.autoResume && (
          <Range
            label="Longest freeze"
            unit="s"
            min={MIN_FREEZE + 1}
            max={20}
            value={settings.maxFreeze}
            onChange={(v) => set({ maxFreeze: v })}
          />
        )}
      </Card>

      <Card title="During a song">
        <div>
          {SWITCHES.map((s) => (
            <Switch
              key={s.key}
              label={s.label}
              help={s.help}
              checked={Boolean(settings[s.key])}
              onChange={(checked) => set({ [s.key]: checked })}
            />
          ))}
        </div>
      </Card>

      <Card title="Sound">
        {canSetVolume && (
          <Range
            label="Volume"
            unit="%"
            min={0}
            max={100}
            value={Math.round(settings.volume * 100)}
            onChange={(v) => set({ volume: v / 100 })}
          />
        )}
        <p className="-mt-2 text-ink-dim">
          On an iPhone the side buttons set the volume. Connect a speaker so the whole
          room hears the stop.
        </p>
      </Card>

      <button
        type="button"
        onClick={() => onChange(DEFAULT_SETTINGS)}
        className="mt-2 self-center rounded-4 px-4 py-2.5 font-semibold text-ink-dim underline underline-offset-4 transition-colors hover:text-ink"
      >
        Reset to the defaults
      </button>
    </Sheet>
  );
}
