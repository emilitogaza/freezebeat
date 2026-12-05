"use client";

import { Pause, Play, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { clock } from "@/lib/game";
import { styles, type Track, tracks } from "@/lib/tracks";
import { cn } from "@/lib/utils";
import { Chip, Tick } from "./controls";
import { Sheet } from "./sheet";

export function SongsSheet({
  open,
  onClose,
  picked,
  onChange,
  onListen,
  volume,
}: {
  open: boolean;
  onClose: () => void;
  picked: string[];
  onChange: (ids: string[]) => void;
  onListen: () => void;
  volume: number;
}) {
  const [query, setQuery] = useState("");
  const [style, setStyle] = useState("All");
  const [listening, setListening] = useState<string | null>(null);
  const preview = useRef<HTMLAudioElement | null>(null);

  const needle = query.trim().toLowerCase();
  const shown = tracks.filter(
    (t) =>
      (style === "All" || t.style === style) &&
      (!needle || `${t.title} ${t.style}`.toLowerCase().includes(needle))
  );

  useEffect(() => {
    if (open) return;
    preview.current?.pause();
    setListening(null);
  }, [open]);

  useEffect(() => () => preview.current?.pause(), []);

  function listen(track: Track) {
    preview.current?.pause();
    if (listening === track.id) {
      setListening(null);
      return;
    }
    onListen();
    const audio = new Audio(`${track.src}#t=30`);
    audio.volume = volume;
    audio.onended = () => setListening(null);
    audio.play().catch(() => setListening(null));
    preview.current = audio;
    setListening(track.id);
  }

  const toggle = (id: string) =>
    onChange(picked.includes(id) ? picked.filter((p) => p !== id) : [...picked, id]);

  return (
    <Sheet open={open} onClose={onClose} title="Choose songs">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="text-ink-dim">
          <strong className="font-bold text-ink">
            {picked.length} of {tracks.length}
          </strong>{" "}
          songs in the mix
        </p>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => onChange([...new Set([...picked, ...shown.map((t) => t.id)])])}
            className="rounded-4 px-3 py-2 font-semibold underline underline-offset-4 transition-colors hover:bg-fill-raised"
          >
            Add all shown
          </button>
          <button
            type="button"
            onClick={() => onChange([])}
            className="rounded-4 px-3 py-2 font-semibold underline underline-offset-4 transition-colors hover:bg-fill-raised"
          >
            Clear
          </button>
        </div>
      </div>

      <label className="flex h-14 items-center gap-3 rounded-6 border-2 border-border bg-fill-raised px-5 focus-within:border-brand">
        <Search className="icon-5 shrink-0 text-ink-dim" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by song or style"
          aria-label="Search songs"
          className="h-full min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-ink-dim"
        />
      </label>

      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-6 sm:flex-wrap sm:px-6">
        {["All", ...styles].map((s) => (
          <Chip key={s} active={s === style} onClick={() => setStyle(s)}>
            {s}
          </Chip>
        ))}
      </div>

      {shown.length === 0 && (
        <p className="rounded-6 bg-fill-raised p-6 text-center text-lg">
          No songs match “{query}”. Try a style like disco or latin.
        </p>
      )}

      <ul className="flex flex-col gap-2">
        {shown.map((t) => {
          const on = picked.includes(t.id);
          const playing = listening === t.id;
          return (
            <li
              key={t.id}
              className={cn(
                "flex items-center gap-3 rounded-5 border-2 py-2 pr-2 pl-4 transition-colors",
                on
                  ? "border-fill-raised bg-fill-raised"
                  : "border-border bg-fill-raised/40",
                playing && "border-brand"
              )}
            >
              <Tick
                checked={on}
                onChange={() => toggle(t.id)}
                className="min-h-12 min-w-0 flex-1 items-center"
              >
                <span className="min-w-0">
                  <span className="block truncate font-bold text-lg">{t.title}</span>
                  <span className="block text-ink-dim text-sm">
                    {t.style} · {t.bpm} BPM · {clock(t.duration)}
                  </span>
                </span>
              </Tick>
              <button
                type="button"
                onClick={() => listen(t)}
                aria-label={`${playing ? "Stop listening to" : "Listen to"} ${t.title}`}
                aria-pressed={playing}
                className={cn(
                  "grid size-12 shrink-0 place-items-center rounded-5 transition-colors",
                  playing ? "bg-brand text-brand-ink" : "bg-fill hover:bg-border"
                )}
              >
                {playing ? (
                  <Pause className="icon-5 fill-current" />
                ) : (
                  <Play className="icon-5 fill-current" />
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <p className="mt-2 text-ink-dim text-sm">
        All music by Kevin MacLeod (
        <a
          href="https://incompetech.com"
          className="underline underline-offset-2 hover:text-ink"
        >
          incompetech.com
        </a>
        ), licensed under{" "}
        <a
          href="https://creativecommons.org/licenses/by/4.0/"
          className="underline underline-offset-2 hover:text-ink"
        >
          Creative Commons Attribution 4.0
        </a>
        .
      </p>
    </Sheet>
  );
}
