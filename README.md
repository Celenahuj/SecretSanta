# 🎅 Secret Santa — Pass & Play

Single Page Application pour organiser un Secret Santa sur un seul appareil partagé.

**Stack :** React 19 + Vite · Tailwind CSS v4 (thème personnalisé) · Motion (`motion/react`) · TypeScript

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de production dans dist/
```

## Fonctionnalités

| Écran | Contenu |
|---|---|
| **Accueil** | Composition « ho ho ho » animée (apparition, boule qui se balance, flocons qui tournent), CTA |
| **Participants** | Ajout par Entrée ou bouton `+`, refus du vide et des doublons (insensible à la casse), suppression, liste animée (entrée/sortie), lancement bloqué sous 3 participants |
| **Tirage** | Chacun touche son prénom → carte qui se retourne en 3D → « J'ai retenu, cacher ». Le nom du destinataire n'est inséré dans le DOM qu'au moment de la révélation. Récapitulatif complet protégé par une modale « Attention aux spoilers » |

- **Algorithme** (`src/lib/tirage.ts`) : mélange Fisher-Yates puis cercle (chacun offre au suivant) → personne ne se tire soi-même.
- **Persistance** : toute la session (écran, liste, tirage, qui a déjà vu) est sauvegardée dans le `localStorage`.

## Structure

```
src/
├── App.tsx                 # état global + transitions entre écrans
├── components/
│   ├── ecran/              # les 3 écrans
│   ├── tirage/             # carte de révélation
│   ├── layout/             # décors (neige, illustrations)
│   └── ui/                 # Button, BoutonRetour, Modale
├── hooks/useLocalStorage.ts
└── lib/                    # tirage, validation, chemins d'assets
```

## Déploiement

- **Vercel** : importer le dépôt, preset « Vite », aucune config nécessaire.
- **GitHub Pages** : le workflow `.github/workflows/deploy.yml` construit et publie l’app à chaque push sur `main` (dans *Settings → Pages*, choisir la source « GitHub Actions »).

**Démo en ligne :** https://celenahuj.github.io/SecretSanta/
