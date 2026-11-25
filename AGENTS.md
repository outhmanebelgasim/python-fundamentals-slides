# Règles du cours Python

- Conserver une application uniquement frontale : Slidev, Vue 3 avec Composition API, TypeScript, Pyodide dans un worker, CodeMirror 6, GSAP, Three.js, UnoCSS et Shiki.
- Lire l’état Git et les fichiers concernés avant de modifier. Préserver le travail non validé. Ne rien supprimer, ne pas réécrire l’historique et ne pas déployer sans autorisation explicite.
- Tout le contenu destiné au public est en français : titres, légendes, commandes personnalisées, retours pédagogiques, notes, commentaires de code, textes de print/input et documentation utilisateur. Conserver la syntaxe Python et les traces techniques authentiques.
- Séparer le contenu dans pages/, l’exécution dans workers/ et composables/, et les interfaces dans components/. Améliorer les composants partagés plutôt que multiplier les éditeurs ou les moteurs de rendu.
- Exécuter du vrai Python. Ne jamais simuler ses sorties en JavaScript. Garder la version Pyodide synchronisée avec les fichiers copiés localement.
- Partager un worker, avec espaces de noms indépendants par défaut. Annuler en quittant la diapositive, sur Arrêter et sur dépassement du délai. Filtrer les messages périmés et libérer les objets PyProxy temporaires.
- Préserver la saisie synchrone réelle par SharedArrayBuffer/Atomics et le repli vers de vraies lignes prédéfinies. Fournir les en-têtes COOP/COEP sur les serveurs.
- Préférer SVG et HTML/CSS pour les concepts : textes vectoriels, flèches alignées, états explicites, lecture pas à pas. Ne pas doubler un même mécanisme en 3D et en 2D.
- Réserver Three.js aux chapitres ou aux situations où la profondeur est utile. Aucun texte pédagogique en texture. Anticrénelage activé, ratio de pixels plafonné à 2 et taille du canvas adaptée à la mise à l’échelle réelle de Slidev.
- Utiliser GSAP pour des séquences brèves, sans rebond ni mouvement perpétuel. Pause sur les diapositives inactives, préférence de mouvement réduit respectée, ressources libérées.
- Expliquer les noms comme des références, pas des contenants matériels fixes. Introduire progressivement le vocabulaire. Réserver les solutions à une action volontaire.
- Centraliser les jetons visuels dans styles/. Viser la projection en 16:9, avec des chapitres sombres et des explications claires. Garder un contraste élevé et des boutons accessibles au clavier.
- Ne générer aucune image ou marque par IA. Utiliser des assets authentiques, locaux, avec couleurs et proportions d’origine ; conserver sources et licences dans media/SOURCES.md et dans la compilation.
- Prévoir un état PDF lisible pour chaque interaction. Aucune explication essentielle ne doit dépendre uniquement d’une animation ou de WebGL.
- Vérifier TypeScript, tests unitaires, exécution réelle dans Chromium, compilation, captures de toutes les diapositives et PDF après une modification importante. Corriger les débordements et rapporter uniquement les résultats exécutés.
- Garder des dépendances minimales et des commits compréhensibles. Exclure les dépendances installées, binaires copiés, compilations et captures de Git.
