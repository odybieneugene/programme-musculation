# ObjecFIT
Application web de programme de musculation (séances A/B/C illustrées, suivi des charges)

- Tout le code est dans `index.html`, les illustrations dans `img/`
- Hors ligne et installable sur l’écran d’accueil (`manifest.webmanifest`, `sw.js`)
- Données conservées dans le navigateur, copie en JSON, et compte facultatif avec sauvegarde en ligne (Supabase)
- À chaque version : changer `CACHE` dans `sw.js`. Une image modifiée doit changer de nom.
