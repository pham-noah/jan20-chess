<p align="center">
  <img src="docs/readme/desktop-lesson.png" width="840" alt="Jan20 on a laptop: the Fork lesson open, its three steps listed, and the ADVANCED step's position drawn on the board">
</p>

<h1 align="center">Jan20</h1>

<p align="center">
  <b>A chess opening trainer that runs on your own machine.</b><br>
  One page, six tabs, no account and no server: write the lines you actually play,<br>
  walk and drill them, review them on a schedule, then train tactics and endgames<br>
  against a bundled Stockfish.
</p>

<p align="center">
  <img src="docs/readme/badge-release.svg" height="28" alt="release v0.1.0">
  <img src="docs/readme/badge-platform.svg" height="28" alt="runs on Android, Windows and the web">
  <img src="docs/readme/badge-checks.svg" height="28" alt="174 browser checks">
  <img src="docs/readme/badge-puzzles.svg" height="28" alt="1,245 Lichess puzzles">
  <img src="docs/readme/badge-licence.svg" height="28" alt="licence GPL-3.0">
  <a href="https://discord.gg/tz42eZyNtD"><img src="docs/readme/badge-discord.svg" height="28" alt="Discord: join the server"></a>
</p>

<p align="center">
  <a href="https://github.com/pham-noah/jan20-chess/releases/download/v0.1.0/Jan20_0.1.0.apk"><img src="docs/readme/button-android.svg" height="40" alt="Get the APK: Android 7 and up, 4.8 MB"></a>
  <a href="https://github.com/pham-noah/jan20-chess/releases/download/v0.1.0/Jan20_0.1.0_x64-setup.exe"><img src="docs/readme/button-windows.svg" height="40" alt="Windows installer: x64, 3.7 MB"></a>
</p>

Most opening trainers make you choose between a tree you can edit and a trainer that
quizzes you. The tree here is the source of truth: every move you play on the board
becomes an edge, and everything else — the walkthrough, the drills, the spaced
repetition, the arena games — reads that same tree. Add a sideline once and it shows up
in all of them.

## Six tabs, in the order you use them

| Tab | What happens there |
| --- | --- |
| **Editor** | Play moves and they become a tree. Branch anywhere, name a line, write a note on any move, ask the engine whether a branch is a mistake. Saved moves draw their arrows on the board — the knight's as an L, because it jumps. |
| **Learn** | **Walk** a line with the moves drawn, **Drill** it from memory, race the clock in **Time**, or play **Arena** against Stockfish while it stays inside your book. Hint, Solve and Notes sit under the board, with per-move commentary. |
| **Review** | Every repertoire position comes back on a `ts-fsrs` schedule at your retention target (90% by default): *Card 1 of 15 · 15 to go*, hint first, answer second, and a strip that counts what is due, new, seen and done this week. |
| **Tactics** | 1,245 rated Lichess puzzles with a theme filter. The hint highlights the piece that moves, the solution plays it out, and a session of 5, 10 or 20 feeds a running rating and streak. |
| **Lessons** | 33 chapters — 22 tactics ideas, 11 endgame ideas — each in three steps: **BASICS**, **ADVANCED**, **REAL GAME**, with *Practise this idea* handing you the matching drill. |
| **Endgames** | 16 drills that end in a real result: *Win this position. Checkmate, or promote and convert.* Hint, Restart, and another position — the pawn endings here are the ones people actually lose. |

## The same app on the phone

<p align="center">
  <img src="docs/readme/phone-learn.png" width="29%" alt="Learn on a phone: the board, Line 1 of 33, Walk, Drill, Time and Arena">
  <img src="docs/readme/phone-editor.png" width="29%" alt="The editor on a phone: the tree, the saved move arrow, Move and Undo">
  <img src="docs/readme/phone-lessons.png" width="29%" alt="Lessons on a phone: groups folded, Fork and Pin cards open">
</p>

<p align="center">
  <sub>Phone shots are the Android build at 390×844; the desktop shots throughout are 1440×900.</sub>
</p>

It is one web codebase with three shells: a **Tauri** window on Windows, macOS and Linux,
a **Capacitor** app on Android, and the plain browser build, which installs as a PWA and
works offline after the first visit. Nothing is uploaded anywhere; the only network calls
are the update check, and fetching the shipped opening packs when you ask for one.

<details>
<summary><b>Everything else it does</b></summary>

- **Eight opening packs** to start from, each a PGN tree: Italian Game and Evans Gambit, Halloween, Alien and Martian gambits for White; Caro-Kann, Sicilian Najdorf and Stafford for Black. Adding the Italian pack puts 33 lines on the board.
- **Premove**, chess.com style: the destination is judged on an empty board, so a rook can pre-move through your own pawn, and a link the reply made impossible is dropped when the turn comes back.
- **Arrows you draw yourself**, plus the saved-move arrows — one straight, the knight's as an L with a rounded corner, because the straight line is a lie about a jumping piece.
- **Gaps**: the engine finds the branches you have not covered, and the editor marks the moves you get wrong most.
- **Notes and tags** per move, per line, per repertoire.
- **Import** a repertoire from PGN, or puzzles from a Lichess CSV, filtered by rating band and capped at the number you ask for.
- **Five board palettes, five piece sets**, light/dark/system, bundled Fraunces and Inter, synthesised move sounds, haptics on the phone.
- **Keyboard**: `←`/`→` walk the tree, `Backspace` takes a move back in the editor, `h` hints, `Enter` moves on in Review, `/` filters lines, `?` shows the rest.
</details>

<details>
<summary><b>Where your data lives</b></summary>

- **The app**: IndexedDB, so it survives a reload and works offline.
- **Desktop**: the repertoire is also written to `jan20-repertoire.json` in the app config folder, through Tauri's filesystem plugin. Edits go straight to disk — no debounce, so closing the window can't lose the last move.
- **Browser**: the same JSON through the File System Access API. You pick the file once; the handle is remembered and a later session asks for one click to resume writing.
- **Phone**: IndexedDB, plus export and share, so a copy can leave the device.
- **Backup** is the JSON file itself — it is the whole repertoire, cards and history included.
</details>

<details>
<summary><b>What the build weighs</b></summary>

| Piece | Raw | Compressed |
| --- | ---: | ---: |
| App JS | 552 kB | 160 kB |
| CSS | 45 kB | 11 kB |
| Piece-set CSS | 201 kB | 61 kB |
| Opening packs | 43 kB | 9.8 kB |
| Stockfish 19 lite (WASM) | 1.8 MB | fetched on first hint |

The service worker precaches the shell (27 files, 2.7 MB), so the app opens and trains
offline; the engine is fetched the first time you ask it something.
</details>

<details>
<summary><b>Run the checks</b></summary>

```sh
npm run test:logic      # 1,452 puzzles replayed with chessops, plus premoves, arrows, lessons, endgames
npm run test:tools      # the engine bridge and the explainer
npm run test:explain    # the sentence the app writes when a move leaves a piece hanging
npm run build           # tsc --noEmit && vite build
```

The browser suites drive the built app on `http://localhost:8099`:

```sh
python3 -m http.server 8099 --directory dist &
for s in e2e e2e-packs e2e-packs2 e2e-modes e2e-polish; do python3 tools/$s.py; done
```

32 + 9 + 58 + 41 + 34 = 174 checks, all passing on the tree this README was written
against, plus 1,452 puzzles replayed in Node — 167 starter, 40 repertoire traps, 1,245 Lichess.
</details>

<details>
<summary><b>Build from source</b></summary>

```sh
npm install
npm run build                       # the web app, into dist/
npx tauri build                     # the desktop window
npx cap sync android && cd android && ./gradlew assembleRelease   # the APK
```

Node 20 or newer. The desktop build wants the Rust toolchain and, on Windows, the WebView2
runtime that ships with Windows 11. The Android build wants an SDK with API 36 and the
JDK that Android Studio bundles.
</details>

## Known limits

- **0.1.0 is the first release.** One APK for every phone — there are no per-ABI splits yet, so it is 4.8 MB where an arm64-only build would be smaller.
- **No sync by design.** Moving a repertoire between devices is moving the JSON file. There is no server to sync through, and none is planned.
- **The engine is lite.** Stockfish 19 single-threaded WASM at 500 ms: enough to say "that move is a mistake", not enough to argue with. Raise the time in Settings if you want it to think.
- **iOS is untested.** The Capacitor iOS dependency is in the tree, but no iOS build has been produced or run.
- **The shipped puzzle pool is fixed** at 1,245 Lichess puzzles. The importer can pull a larger band if you have the CSV.
- **The browser build needs HTTPS or localhost** for the service worker and the file picker, and Safari has no File System Access — there the repertoire stays in IndexedDB.
- **Permissions on Android** are network (update check), install packages (in-app update), and vibration (haptics). No storage permission is requested; nothing leaves the phone.

## Licence

GPL-3.0-or-later, because it links Stockfish and chessground, both GPLv3. See `LICENSE`.

Piece artwork comes from the Lichess project under its own licences — see `PIECES-LICENSES.md`.
Fonts: Fraunces and Inter (SIL OFL 1.1). Puzzles: the Lichess puzzle database, CC0.
