# Audit des dépendances

Audit initial du 25 novembre 2026 : npm signalait quatre alertes élevées et quatre faibles dans les dépendances des outils Slidev, sans alerte critique. Le site statique et le moteur local ne nécessitent pas de serveur de développement exposé. Éviter les fichiers de présentation non fiables. Les titres et références des avis ci-dessous sont conservés dans leur forme d’origine.

- @slidev/cli: gravité élevée ; directe.
- @slidev/client: gravité élevée ; transitive.
- @slidev/parser: gravité faible ; transitive.
- @slidev/types: gravité faible ; transitive.
- dompurify: gravité faible ; transitive.
  - DOMPurify: IN_PLACE: node-removing afterSanitize hook leaves detached subtree event handlers armed, causing DOM XSS: https://github.com/advisories/GHSA-p98j-92pf-mc4p
  - DOMPurify: IN_PLACE returns a force-removed rawtext root whose text carries attacker markup — pure HTML reparse executes: https://github.com/advisories/GHSA-6688-9rhm-gjv2
  - DOMPurify: SMIL attributeName=href guard is skipped when PARSER_MEDIA_TYPE is application/xhtml+xml: https://github.com/advisories/GHSA-c6gr-qvv4-5v3f
  - DOMPurify SAFE_FOR_TEMPLATES bypass: split template expressions survive in attached shadow root content on DOM output modes: https://github.com/advisories/GHSA-cg2g-xh64-v4q7
  - DOMPurify IN_PLACE: hook that removes a parent or sibling leaves the detached subtree's event handlers armed (incomplete fix for GHSA-p98j-92pf-mc4p): https://github.com/advisories/GHSA-mrv2-3pqr-j5jr
- image-size: gravité élevée ; transitive.
  - image-size: JXL and HEIF parsers allow denial of service through infinite loops: https://github.com/advisories/GHSA-5p2g-fcmc-qvqq
  - image-size: ICNS parser allows denial of service through an infinite loop: https://github.com/advisories/GHSA-w3rx-r6r6-pgpr
- monaco-editor: gravité faible ; transitive.
- pptxgenjs: gravité élevée ; transitive.

La correction automatique proposait de revenir de Slidev 53 à 52 ; elle n’a pas été appliquée. Vérifier les corrections amont avant un hébergement public. La refonte visuelle ne change pas ces dépendances.
