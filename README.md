# Python — From Zero to Code

43-slide interactive English workshop for absolute beginners. Real Python execution, editable labs, opt-in challenge hints, presenter-controlled 3D diagrams, a complete quiz game, and speaker notes.

## Run

Requires Node.js 22.12+ (Node 24 recommended) and npm.

```bash
npm install
npx playwright install chromium
npm run dev
```

Open the URL printed by Slidev. Arrow keys navigate outside editors; Ctrl/Command+Enter runs the focused lab. Initial Python startup takes a few seconds. Every lab has Run, Stop, Reset, Clear console and Copy controls.

```bash
npm run typecheck
npm run test:unit
npm run build
npm run test:browser
npm run test
npm run export
npm run preview
```

Browser tests use the production build on port 4173. Build first. PDF output: `output/python-from-zero-to-code.pdf`. Screenshots and the bounds report: `output/playwright/`. Exported PDF uses source listings, explicitly labeled sample outputs and static diagrams. Interactive controls are hidden.

## Architecture

- `slides.md` imports nine chapter files in `pages/`; speaker notes live beside the content.
- `layouts/` supplies consistent slots and chapter/cover compositions.
- `components/python/` separates CodeMirror, output, input and challenge UI.
- `composables/usePython.ts` owns one lazy worker, status, message filtering and timeout.
- `workers/python.worker.ts` loads local Pyodide, executes actual Python, captures streams and destroys temporary namespace proxies.
- `components/animations/` shares one lazy Three.js implementation; semantic wrappers expose individual concepts. Scene resources and GSAP timelines are disposed on unmount; inactive slide animations pause.
- `styles/` centralizes the design system. Shiki highlights Markdown examples; CodeMirror highlights editable Python. UnoCSS supplies utilities and bundled Iconify icons.

## Python, input and offline operation

`npm install` runs `npm run runtime`, copying the pinned Pyodide package (WebAssembly, standard library, loader) into `public/pyodide/`. Re-run that command if these files are missing. They are intentionally not committed. Each execution uses a fresh Python globals dictionary unless `persistent` is explicitly enabled. Stop/timeout kills the worker and discards runtime state; the next run starts a new worker.

`input()` is synchronous Python input, backed by a SharedArrayBuffer/Atomics handshake with the UI. The development server and bundled production server send:

```
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

Serve on localhost or HTTPS. Other hosts must configure these headers. Without isolation, open Input settings and provide one predefined response per input call. These are actual stdin values, not simulated Python output. Execution timeouts pause while waiting for a live answer; Stop always works.

For an offline workshop: install dependencies and Chromium once, build, disconnect the internet, and run `npm run preview`. All runtime files, logos and fonts are local. No external APIs or Python backend are required. Opening `dist/index.html` using file:// is unsupported; use the local server. Additional Python packages are outside course scope. Resource links on the final slide need internet.

## Media and reference

See `media/SOURCES.md` for every external visual asset and licensing, and `docs/REFERENCE.md` for the inspected reference project. No generated images or approximated logos. Production builds include the source inventory and asset license notices in `dist/licenses/`.

## Limitations

3D shapes are educational metaphors rather than memory representations. WebGL failure and PDF export fall back to labeled static diagrams. Editors scroll for longer examples and the complete quiz. Challenge checks compare actual executed stdout; they check demonstrated behavior, not every possible implementation. The worker keeps the UI responsive, but this is not a security sandbox for hostile Python (Pyodide can access browser capabilities). Use trusted workshop examples. Output is capped at 500 lines and input at 64 KiB per answer.

Dependency audit: see `docs/DEPENDENCY-AUDIT.md` for upstream Slidev tooling findings (4 high, 4 low). No automatic major-version downgrade was applied.
