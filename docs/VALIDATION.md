# Validation — 25 November 2026

Validated on Node 24.19 and Chromium, using the actual production build.

- `npm run typecheck`: passed.
- `npm run test:unit`: 9 tests passed.
- All 8 Playwright browser cases passed across the final full/targeted verification runs. The full run initially identified the last diagram overflow; the subsequent entire-deck visual run passed after correction. The final shortcut/navigation rerun passed after giving Run priority over CodeMirror's default binding.
- Real Python: stdout, stderr, syntax/runtime errors, fresh namespaces, reset, clear output, Ctrl/Command+Enter, cancellation, timeout, and worker recreation passed.
- Shared-memory interactive input and predefined input passed. Removing isolation headers exercised automatic predefined-input fallback successfully.
- Challenge feedback, opt-in hints/solutions, the complete quiz, deterministic animation controls, and navigation during execution passed.
- Every browser case blocks non-local requests. Local runtime, fonts and logos work without external network access.
- All 43 rendered slides were captured at 1600×900 and visually reviewed. The final bounds report contains `errors: []` and `overflow: []`; all images loaded.
- `npm run build`: passed. Bundled JavaScript, fonts, logos and local Pyodide are in dist/. Asset notices are copied to dist/licenses/ by postbuild.
- `npm run export`: passed; PDF has 43 pages at approximately 16:9. The complete PDF was reviewed as a contact sheet; code, challenge goal labeling, chapter titles and quiz source/output were checked individually.

Generated review artifacts (intentionally ignored by Git):

- `output/python-from-zero-to-code.pdf`
- `output/playwright/slides/01.png` through `43.png`
- `output/playwright/contact-sheet.png`
- `output/playwright/visual-report.json`
- `output/playwright/pdf-contact-sheet.png`

Known limits: see README.md and DEPENDENCY-AUDIT.md. npm reports 4 high and 4 low upstream Slidev tooling findings. No automatic major-version downgrade was applied. Predefined stdin remains necessary on hosts without isolation headers. Runtime state is intentionally lost on Stop/timeout. Challenge validation checks demonstrated stdout rather than proving every possible implementation correct.
