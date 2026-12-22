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

---

## Liste des captures (vague 2 — Module 3 : Déploiement manuel)

### `CAPTURE-04` — Dossier local `dist-cpanel/`
- **Chapitre** : Module 3 → *Préparer le paquet sur votre PC*
- **Écran à capturer** : dossier local `dist-cpanel/` (fichiers cachés affichés) ou sortie terminal montrant `.next`, `public`, `tmp`, `next-server.js`, `server.js`, `package.json` sans `node_modules`.

### `CAPTURE-05` — Formulaire `+ CREATE APPLICATION`
- **Chapitre** : Module 3 → *Créer, envoyer et démarrer sur cPanel*
- **Écran à capturer** : formulaire `Setup Node.js App ‣ + CREATE APPLICATION` rempli (`22.x`, `Production`, `nodeapp`, `APP_DOMAIN`, `server.js`). Masquer le vrai domaine et le jeton `cpsess`.

### `CAPTURE-06` — Extraction dans `File Manager`
- **Chapitre** : Module 3 → *Créer, envoyer et démarrer sur cPanel*
- **Écran à capturer** : fenêtre `Extract` sur `app-cpanel.zip` ciblant `/home/CPANEL_USER/nodeapp`.

### `CAPTURE-07` — Bouton `Run NPM Install`
- **Chapitre** : Module 3 → *Créer, envoyer et démarrer sur cPanel*
- **Écran à capturer** : section `Detected configuration files` montrant `package.json` détecté et le bouton `Run NPM Install` cliquable.

---

## Liste des captures (vague 3 — Module 4 : CI/CD GitHub Actions & FTPS)

### `CAPTURE-08` — Formulaire `Add FTP Account`
- **Chapitre** : Module 4 → *Créer un compte FTPS chrooté et les secrets GitHub*
- **Écran à capturer** : `cPanel ‣ Files ‣ FTP Accounts` avec `Log In = ghadeploy`, `Directory = nodeapp`, `Quota = Unlimited` (masquer le mot de passe, le domaine réel et `cpsess`).

### `CAPTURE-09` — Secrets GitHub Actions
- **Chapitre** : Module 4 → *Créer un compte FTPS chrooté et les secrets GitHub*
- **Écran à capturer** : `GitHub ‣ Settings ‣ Secrets and variables ‣ Actions` listant uniquement les noms `CPANEL_FTP_HOST`, `CPANEL_FTP_USER` et `CPANEL_FTP_PASS`.

### `CAPTURE-10` — Run GitHub Actions réussi
- **Chapitre** : Module 4 → *Configurer le workflow deploy-cpanel.yml*
- **Écran à capturer** : vue détaillée du job `build-and-deploy` dans l'onglet **Actions** avec toutes les étapes vertes.
