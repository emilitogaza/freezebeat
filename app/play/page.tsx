import type { Metadata, Viewport } from "next";
import { Player } from "./player";

export const metadata: Metadata = {
  title: "Play · Freezebeat",
  description: "Freeze dance music that stops at random.",
};

export const viewport: Viewport = {
  themeColor: "#ff2e7e",
};

export default function PlayPage() {
  return <Player />;
}
