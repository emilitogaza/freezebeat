import data from "@/content/tracks.json";

export type Track = (typeof data)[number];

export const tracks: Track[] = data;

export const styles = [...new Set(tracks.map((t) => t.style))];
