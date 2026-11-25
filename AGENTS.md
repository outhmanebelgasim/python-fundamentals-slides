# Python workshop rules

- Keep the course frontend-only: Slidev 53, Vue Composition API, TypeScript, Pyodide worker, CodeMirror 6, Three.js, GSAP, UnoCSS, Shiki, Iconify.
- Read Git status and relevant source before editing. Preserve user work. Never delete or replace files, rewrite history, deploy, or make irreversible changes without explicit approval.
- Keep educational content in pages/, worker execution separate from UI, and reusable scene behavior in composables/. Do not add an editor or renderer for each slide.
- Execute actual Python. No JavaScript emulation, canned runtime outputs, or backend. Keep Pyodide version and copied runtime synchronized.
- Keep one shared worker; fresh execution namespaces by default. Stop, timeout and leaving the active slide must terminate busy execution. Filter stale worker messages. Destroy temporary PyProxy objects.
- input() requires the shared-memory handshake on isolated origins; preserve real predefined-stdin fallback. Send COOP/COEP headers on development and production servers.
- Explain names as references, not physical containers. Introduce every term before using it. Use short familiar examples and speaker notes on every slide. Keep solutions opt-in.
- Centralize typography, semantic colors and spacing in styles/. Target 16:9 projector readability, dark chapter introductions and light explanations.
- No AI-generated images or brand artwork. Download authentic assets, preserve logo colors/proportions and record exact sources, permission and attribution in media/SOURCES.md.
- Pause inactive animations; respect reduced motion, dispose Three.js resources and GSAP timelines. Never require animation or WebGL for essential content. Keep print fallbacks meaningful.
- Run typecheck, unit tests, production build, browser integration tests and PDF export after material changes. Inspect rendered slides and bounds. Record real results, never assumed passes.
- Keep dependencies stable and minimal. Commit meaningful phases; exclude node_modules, runtime copies, build outputs, test reports and screenshots.
