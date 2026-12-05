import { ImageResponse } from "next/og";

export const alt = "Freezebeat: the music stops. Everybody freezes.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const brand = "#ff2e7e";
const ink = "#06222e";
const inkDim = "#3d5a66";
const fill = "#def1f7";
const snowflake =
  "m10 20-1.25-2.5L6 18M10 4 8.75 6.5 6 6m8 14 1.25-2.5L18 18M14 4l1.25 2.5L18 6m-1 15-3-6h-4m7-12-3 6 1.5 3M2 12h6.5L10 9m10 1-1.5 2 1.5 2m2-2h-6.5L14 15M4 10l1.5 2L4 14m3 7 3-6-1.5-3M7 3l3 6h4";
const tagline = "Freeze dance music that stops at random. In the browser, no account.";
const text = `Freezebeat The music stops. Everybody freezes. ${tagline}`;

async function googleSansFlex() {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;800&text=${encodeURIComponent(text)}`
  ).then((res) => res.text());
  const urls = [...css.matchAll(/src: url\((.+?)\) format\('truetype'\)/g)].map(
    (m) => m[1]
  );
  if (urls.length !== 2)
    throw new Error("Google Sans Flex: expected weights 400 and 800");
  const [regular, heavy] = await Promise.all(
    urls.map((url) => fetch(url).then((res) => res.arrayBuffer()))
  );
  return [
    { name: "Google Sans Flex", data: regular, weight: 400 as const },
    { name: "Google Sans Flex", data: heavy, weight: 800 as const },
  ];
}

export default async function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: fill,
        color: ink,
        fontFamily: "Google Sans Flex",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 72,
            height: 72,
            borderRadius: 32,
            background: brand,
          }}
        >
          <svg
            aria-hidden="true"
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke={ink}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={snowflake} />
          </svg>
        </div>
        <span style={{ fontSize: 44, fontWeight: 800, letterSpacing: "-0.01em" }}>
          Freezebeat
        </span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 116,
          fontWeight: 800,
          letterSpacing: "-0.04em",
          lineHeight: 0.95,
        }}
      >
        <span>The music stops.</span>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <span>Everybody</span>
          <span
            style={{
              marginTop: 12,
              padding: "0 26px 8px",
              borderRadius: 20,
              background: brand,
              transform: "rotate(-2deg)",
            }}
          >
            freezes.
          </span>
        </div>
      </div>
      <span style={{ fontSize: 32, color: inkDim }}>{tagline}</span>
    </div>,
    { ...size, fonts: await googleSansFlex() }
  );
}
