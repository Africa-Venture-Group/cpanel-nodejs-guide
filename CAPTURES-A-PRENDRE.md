# Captures d'écran à prendre — Modules 1 & 2

Ce fichier liste les **3 premières captures** nécessaires pour illustrer les modules 1 et 2. Envoyez les captures brutes : les éléments sensibles seront masqués et les annotations numérotées (`1`, `2`, `3`, `4`) ajoutées avant intégration dans `public/images/guide/`.

## À masquer systématiquement avant publication
- Le jeton `cpsessXXXXXXXXXX` dans la barre d'adresse du navigateur.
- Les noms d'utilisateur cPanel, adresses e-mail, mots de passe, et vraies IPs serveur.
- Le contenu du fichier `.env` ou de toute clé API.

## Liste des captures (vague 1)

### `CAPTURE-01` — File Manager (`nodeapp/`)
- **Chapitre** : Module 1 → *Arborescence CloudLinux Root Layout*
- **Écran à capturer** : `cPanel ‣ File Manager ‣ /home/CPANEL_USER/nodeapp/`
- **Prérequis visuels** : activer l'option **Show Hidden Files (dotfiles)** dans **Settings** pour voir `.next` et `.env`.
- **Éléments visibles souhaités** :
  1. Dossiers `.next`, `public`, `tmp` alignés à la racine
  2. Icône de lien symbolique sur `node_modules`
  3. `server.js`, `next-server.js`, `package.json`
  4. `.env` avec permissions `0600`

### `CAPTURE-02` — Setup Node.js App (configuration)
- **Chapitre** : Module 1 → *Prérequis, domaine et .htaccess*
- **Écran à capturer** : `cPanel ‣ Software ‣ Setup Node.js App` (vue édition d'une app Next.js)
- **Éléments visibles souhaités** :
  1. `Node.js version` (`22.x`)
  2. `Application mode` (`Production`)
  3. `Application root` (`nodeapp`)
  4. `Application startup file` (`server.js`)

### `CAPTURE-03` — Section Environment variables vide
- **Chapitre** : Module 2 → *Base de données sobre et variables .env*
- **Écran à capturer** : bas de la page `Setup Node.js App` montrant la section **Environment variables** vide (`NO RESULT FOUND` + bouton `+ ADD VARIABLE`).
