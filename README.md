# Guide cPanel & Node.js — Africa Venture Group

Documentation officielle d'**Africa Venture Group** pour préparer, optimiser, déployer et automatiser des applications **Next.js** et **Node.js** sur hébergement cPanel (**CloudLinux / LiteSpeed**).

- **Version web interactive (FR / EN)** : https://africa-venture-group.github.io/cpanel-nodejs-guide/
- **Fichiers modèles prêts à copier** : dossier [`templates/`](./templates/)
- **Captures d'écran attendues (vague 1)** : [`CAPTURES-A-PRENDRE.md`](./CAPTURES-A-PRENDRE.md)

## Structure du dépôt

```text
app/
  page.tsx                        # Accueil FR
  en/page.tsx                     # Accueil EN
  fr/[module]/[chapter]/page.tsx  # Chapitres FR (export statique)
  en/[module]/[chapter]/page.tsx  # Chapitres EN (export statique)
components/guide/                 # Interface 3 colonnes (recherche Ctrl+K, TOC, lightbox, code)
lib/guide/                        # Contenu structuré FR & EN + moteur de recherche
templates/                        # server.js, next.config.cpanel.ts, deploy-cpanel.yml, env.example
```

## Lancer en local

```bash
pnpm install
pnpm dev
```

Pour générer l'export statique identique à GitHub Pages :

```bash
NEXT_PUBLIC_BASE_PATH=/cpanel-nodejs-guide pnpm build
```

## Sécurité

Ce dépôt est public afin d'être publié via GitHub Pages. **Aucun secret, mot de passe, jeton, adresse IP privée ou identifiant cPanel réel** ne doit jamais être commité dans ce dépôt. Utilisez exclusivement des placeholders en majuscules (`CPANEL_USER`, `APP_DOMAIN`, `DB_PASSWORD`).

## Droits d'auteur

© Africa Venture Group. Tous droits réservés. Ce guide et ses modèles sont publiés à titre documentaire pour les équipes et partenaires d'Africa Venture Group.
