# Freezebeat

Freeze dance music that stops at random. Open it on a phone, connect a speaker and press play. The music stops somewhere between a shortest and a longest time you set, and everybody freezes.

- Runs in the browser, no account and no backend.
- 20 upbeat, royalty-free songs by Kevin MacLeod.
- Settings for the play time, how a stop ends, a countdown, shuffle, random start points and keeping the screen awake. They are saved in the browser.

The landing page is `/` and the app is `/play`. Next.js 16, React 19, Tailwind 4 and TypeScript, with the page content in `content/landing.json`.

## Run it

Needs Node 22 or later and pnpm 12.

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000. To try it on a phone on the same Wi-Fi, open `http://<your computer's IP>:3000/play`. Keeping the screen awake only works over HTTPS or on localhost.

| Command          | What it does                          |
| ---------------- | ------------------------------------- |
| `pnpm dev`       | Starts the dev server                 |
| `pnpm build`     | Builds for production                 |
| `pnpm check`     | Formats and lints with Biome          |
| `pnpm typecheck` | Checks the types                      |
| `pnpm test`      | Tests the game logic in `lib/game.ts` |

## Deploy

Import the repository on Vercel. There is nothing to set up: no environment variables, no database and no storage. The songs in `public/music` are served as static files.

## Music

All songs by Kevin MacLeod ([incompetech.com](https://incompetech.com)), licensed under [Creative Commons: By Attribution 4.0](https://creativecommons.org/licenses/by/4.0/).

- [Disco con Tutti](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1200091), Disco, 115 BPM
- [Funky Chunk](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1500054), Funk, 115 BPM
- [Enter the Party](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100240), Funk, 120 BPM
- [Show Your Moves](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100751), Electro, 136 BPM
- [Electro Cabello](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1400048), Disco, 117 BPM
- [Beachfront Celebration](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1200022), Latin, 120 BPM
- [Peppy Pepe](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100115), Latin, 124 BPM
- [Notanico Merengue](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100130), Latin, 120 BPM
- [Pinball Spring](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100741), Electro, 116 BPM
- [Feelin Good](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100475), Rock, 131 BPM
- [Dance Monster](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100272), Electro, 120 BPM
- [Leblon](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100866), Latin, 122 BPM
- [Voxel Revolution](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN2000025), Electro, 122 BPM
- [Bit Shift](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1600045), 8-bit, 130 BPM
- [Monkeys Spinning Monkeys](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1400011), Silly, 144 BPM
- [Fluffing a Duck](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100768), Silly, 122 BPM
- [Stringed Disco](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100059), Disco, 118 BPM
- [Your Call](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1500010), Funk, 120 BPM
- [Blue Ska](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1600011), Ska, 110 BPM
- [Pookatori and Friends](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1700002), Electro, 124 BPM

To add a song, put the mp3 in `public/music` and add it to `content/tracks.json`.
