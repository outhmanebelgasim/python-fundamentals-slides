# Dependency audit

Audit performed 25 November 2026. npm reports 4 high and 4 low findings in the Slidev tooling dependency tree. No critical findings. The static build and local runtime do not need an exposed development server. Do not expose the development server or process untrusted presentation files.

- @slidev/cli: high; direct.
- @slidev/client: high; transitive.
- @slidev/parser: low; transitive.
- @slidev/types: low; transitive.
- dompurify: low; transitive.
  - DOMPurify: IN_PLACE: node-removing afterSanitize hook leaves detached subtree event handlers armed, causing DOM XSS: https://github.com/advisories/GHSA-p98j-92pf-mc4p
  - DOMPurify: IN_PLACE returns a force-removed rawtext root whose text carries attacker markup — pure HTML reparse executes: https://github.com/advisories/GHSA-6688-9rhm-gjv2
  - DOMPurify: SMIL attributeName=href guard is skipped when PARSER_MEDIA_TYPE is application/xhtml+xml: https://github.com/advisories/GHSA-c6gr-qvv4-5v3f
  - DOMPurify SAFE_FOR_TEMPLATES bypass: split template expressions survive in attached shadow root content on DOM output modes: https://github.com/advisories/GHSA-cg2g-xh64-v4q7
  - DOMPurify IN_PLACE: hook that removes a parent or sibling leaves the detached subtree's event handlers armed (incomplete fix for GHSA-p98j-92pf-mc4p): https://github.com/advisories/GHSA-mrv2-3pqr-j5jr
- image-size: high; transitive.
  - image-size: JXL and HEIF parsers allow denial of service through infinite loops: https://github.com/advisories/GHSA-5p2g-fcmc-qvqq
  - image-size: ICNS parser allows denial of service through an infinite loop: https://github.com/advisories/GHSA-w3rx-r6r6-pgpr
- monaco-editor: low; transitive.
- pptxgenjs: high; transitive.

Automatic remediation proposes a major Slidev downgrade (53 to 52); it was not applied. Recheck upstream fixes before public hosting.
