import type { GuideDocument } from "./types";

export const GUIDE_FR: GuideDocument = {
  locale: "fr",
  kicker: "Africa Venture Group — Guide d'ingénierie",
  title: "Déployer Next.js & Node.js sur cPanel",
  description:
    "Guide pratique et vérifié sur le terrain pour préparer, optimiser, déployer et automatiser les applications Next.js et Node.js d'Africa Venture Group sur cPanel (CloudLinux / LiteSpeed).",
  modules: [
    {
      slug: "comprendre-cpanel",
      title: "Comprendre cPanel & CloudLinux",
      description:
        "Fonctionnement réel de l'hébergement mutualisé AVG, arborescence attendue et règles de base avant de livrer.",
      icon: "server",
      status: "ready",
      chapters: [
        {
          slug: "vue-d-ensemble",
          title: "Fonctionnement de l'hébergement",
          summary:
            "Ce qui change entre Vercel/Docker et un serveur cPanel propulsé par CloudLinux et LiteSpeed.",
          status: "ready",
          intro: [
            [
              {
                type: "text",
                text: "Ce guide s'adresse aux développeurs d'Africa Venture Group qui déploient une application ",
              },
              { type: "bold", text: "Next.js" },
              { type: "text", text: " ou " },
              { type: "bold", text: "Node.js" },
              {
                type: "text",
                text: " sur notre hébergement cPanel mutualisé. Il couvre la préparation, le build, le déploiement et la configuration ; il ne couvre pas l'administration root du serveur.",
              },
            ],
            [
              {
                type: "text",
                text: "Sur cPanel avec CloudLinux et LiteSpeed, votre application ne tourne pas dans un conteneur Docker permanent. Le serveur lance un processus ",
              },
              { type: "code", text: "lsnode" },
              {
                type: "text",
                text: " à la demande, applique des quotas stricts de mémoire et de CPU (LVE), puis l'arrête automatiquement après 300 secondes d'inactivité.",
              },
            ],
          ],
          sections: [
            {
              id: "contraintes-reelles",
              heading: "Contraintes réelles de l'environnement",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Le tableau suivant résume les différences concrètes à intégrer dès la conception de votre application :",
                    },
                  ],
                },
                {
                  type: "table",
                  headers: ["Aspect", "Comportement sur cPanel AVG", "Impact sur votre code"],
                  rows: [
                    [
                      [{ type: "bold", text: "Cycle de vie" }],
                      [{ type: "text", text: "Arrêt après 300 s sans requête (cold start au réveil)." }],
                      [{ type: "text", text: "Gardez un démarrage rapide et évitez les tâches de fond en mémoire." }],
                    ],
                    [
                      [{ type: "bold", text: "Redémarrage" }],
                      [
                        { type: "text", text: "Différé via le fichier " },
                        { type: "code", text: "tmp/restart.txt" },
                        { type: "text", text: " ou le bouton " },
                        { type: "uiButton", label: "RESTART" },
                        { type: "text", text: "." },
                      ],
                      [{ type: "text", text: "Mettez à jour l'horodatage de ce fichier à chaque déploiement." }],
                    ],
                    [
                      [{ type: "bold", text: "Accès serveur" }],
                      [{ type: "text", text: "Pas de SSH ; File Manager refuse la lecture des fichiers de plus de 10 Mo." }],
                      [{ type: "text", text: "Déployez en FTPS et videz " }, { type: "code", text: "stderr.log" }, { type: "text", text: " avant qu'il ne grossisse." }],
                    ],
                    [
                      [{ type: "bold", text: "Liens symboliques" }],
                      [{ type: "text", text: "Le serveur FTPS (Pure-FTPd) refuse la création de symlinks distants." }],
                      [{ type: "text", text: "Supprimez tout symlink du paquet de déploiement avant l'envoi." }],
                    ],
                    [
                      [{ type: "bold", text: "API cPanel en CI" }],
                      [{ type: "text", text: "Le port " }, { type: "code", text: "2083" }, { type: "text", text: " est filtré par une protection anti-bot depuis les runners cloud." }],
                      [{ type: "text", text: "Automatisez exclusivement par FTPS explicite (port 21)." }],
                    ],
                  ],
                },
              ],
            },
            {
              id: "pare-feu-sortant",
              heading: "Ports sortants autorisés et bloqués",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Avant de choisir une base de données ou un service externe, vérifiez que le port sortant est joignable depuis cPanel :",
                    },
                  ],
                },
                {
                  type: "bullets",
                  items: [
                    [
                      { type: "bold", text: "Autorisés :" },
                      { type: "text", text: " " },
                      { type: "code", text: "HTTPS (443)" },
                      { type: "text", text: " pour les API externes (Cloudinary, Sentry, webhooks), " },
                      { type: "code", text: "SMTP (465/587)" },
                      { type: "text", text: " pour l'envoi d'e-mails, et " },
                      { type: "code", text: "MySQL (3306)" },
                      { type: "text", text: " en local (" },
                      { type: "code", text: "127.0.0.1" },
                      { type: "text", text: ") ou vers un serveur autorisé." },
                    ],
                    [
                      { type: "bold", text: "Bloqués sur certains comptes :" },
                      { type: "text", text: " ports TCP non standard comme " },
                      { type: "code", text: "27017" },
                      { type: "text", text: " (MongoDB Atlas). Une connexion bloquée provoque un timeout de 30 secondes suivi d'une erreur " },
                      { type: "code", text: "500" },
                      { type: "text", text: "." },
                    ],
                  ],
                },
                {
                  type: "callout",
                  variant: "important",
                  title: "Règle de sécurité",
                  segments: [
                    {
                      type: "text",
                      text: "Ne commitez jamais de mot de passe, jeton, IP privée ou fichier ",
                    },
                    { type: "code", text: ".env" },
                    {
                      type: "text",
                      text: " dans un dépôt Git. Utilisez uniquement des placeholders explicites dans les exemples (",
                    },
                    { type: "code", text: "CPANEL_USER" },
                    { type: "text", text: ", " },
                    { type: "code", text: "DB_PASSWORD" },
                    { type: "text", text: ").", },
                  ],
                },
              ],
            },
          ],
          related: [
            { moduleSlug: "comprendre-cpanel", chapterSlug: "architecture-cloudlinux" },
            { moduleSlug: "optimiser-nextjs", chapterSlug: "configuration-et-build" },
          ],
        },
        {
          slug: "architecture-cloudlinux",
          title: "Arborescence CloudLinux Root Layout",
          summary:
            "La structure exacte de /home/CPANEL_USER/nodeapp/ qui fonctionne sans erreur et la règle absolue sur node_modules.",
          status: "ready",
          intro: [
            [
              {
                type: "text",
                text: "La majorité des échecs de déploiement Node.js sur cPanel viennent d'une mauvaise arborescence : soit le contenu de ",
              },
              { type: "code", text: ".next/standalone/" },
              { type: "text", text: " est laissé dans un sous-dossier, soit le dossier " },
              { type: "code", text: "node_modules" },
              {
                type: "text",
                text: " est uploadé depuis une machine locale.",
              },
            ],
            [
              {
                type: "text",
                text: "Le modèle standard d'Africa Venture Group place les fichiers du build directement à la racine du dossier de l'application (",
              },
              { type: "code", text: "/home/CPANEL_USER/nodeapp/" },
              { type: "text", text: ")." },
            ],
          ],
          sections: [
            {
              id: "structure-attendue",
              heading: "Structure exacte du dossier nodeapp",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Respectez exactement la disposition suivante dans le répertoire racine déclaré dans ",
                    },
                    { type: "uiPath", parts: ["cPanel", "Setup Node.js App"] },
                    { type: "text", text: " :" },
                  ],
                },
                {
                  type: "tree",
                  title: "/home/CPANEL_USER/nodeapp/",
                  lines: [
                    { path: ".next/", note: "Contenu de .next/standalone/.next/ + .next/static/ (sans .next/node_modules)." },
                    { path: "public/", note: "Fichiers statiques copiés depuis le projet." },
                    { path: "tmp/restart.txt", note: "Horodatage UTC mis à jour pour déclencher le redémarrage LiteSpeed." },
                    { path: "next-server.js", note: "Fichier .next/standalone/server.js renommé pour éviter la collision." },
                    { path: "server.js", note: "Point d'entrée déclaré dans cPanel : charge .env puis require('./next-server.js')." },
                    { path: "package.json", note: "Version allégée contenant uniquement les dependencies de production." },
                    { path: ".env", note: "Variables d'environnement serveur (permissions 0600, jamais dans Git).", highlight: "secret" },
                    { path: "node_modules -> nodevenv/...", note: "Symlink géré par CloudLinux via Run NPM Install. NE JAMAIS uploader.", highlight: "generated" },
                    { path: "stderr.log", note: "Journal d'erreurs Node.js écrit par LiteSpeed.", highlight: "generated" },
                  ],
                },
                {
                  type: "callout",
                  variant: "important",
                  title: "Ne jamais uploader node_modules",
                  segments: [
                    {
                      type: "text",
                      text: "Sur CloudLinux, ",
                    },
                    { type: "code", text: "node_modules" },
                    {
                      type: "text",
                      text: " doit rester un lien symbolique vers ",
                    },
                    { type: "code", text: "/home/CPANEL_USER/nodevenv/nodeapp/22/lib/node_modules" },
                    {
                      type: "text",
                      text: ". Uploader un dossier local écrase ce lien et provoque des erreurs de résolution de modules au démarrage.",
                    },
                  ],
                },
              ],
            },
            {
              id: "wrapper-server-js",
              heading: "Rôle du wrapper server.js",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "LiteSpeed lance directement ",
                    },
                    { type: "code", text: "server.js" },
                    {
                      type: "text",
                      text: ". Ce fichier minimal charge ",
                    },
                    { type: "code", text: ".env" },
                    {
                      type: "text",
                      text: " grâce à l'API native de Node 22 (",
                    },
                    { type: "code", text: "process.loadEnvFile" },
                    {
                      type: "text",
                      text: "), sans installer de dépendance supplémentaire, puis démarre ",
                    },
                    { type: "code", text: "next-server.js" },
                    { type: "text", text: " :" },
                  ],
                },
                {
                  type: "code",
                  filename: "server.js",
                  language: "javascript",
                  code: `'use strict';

const fs = require('node:fs');
const path = require('node:path');

const envPath = path.join(__dirname, '.env');
if (typeof process.loadEnvFile === 'function' && fs.existsSync(envPath)) {
  process.loadEnvFile(envPath);
}

process.env.NODE_ENV = process.env.NODE_ENV || 'production';
process.env.HOSTNAME = process.env.HOSTNAME || '0.0.0.0';

require('./next-server.js');`,
                  caption: "Disponible prêt à copier dans templates/server.js.",
                },
              ],
            },
            {
              id: "verification-visuelle",
              heading: "Repères visuels dans File Manager",
              blocks: [
                {
                  type: "figure",
                  captureId: "CAPTURE-01",
                  alt: "Vue du dossier /home/CPANEL_USER/nodeapp/ dans cPanel File Manager montrant les fichiers à la racine et le lien symbolique node_modules.",
                  caption: "Arborescence attendue après extraction et exécution de Run NPM Install.",
                  screenTitle: "File Manager — /home/CPANEL_USER/nodeapp/",
                  captureInstructions:
                    "Ouvrez File Manager sur un compte cPanel actif, naviguez dans le dossier nodeapp et activez l'affichage des fichiers cachés (.env, .next). Masquez le nom d'utilisateur et l'URL contenant le jeton cpsess.",
                  annotations: [
                    {
                      index: 1,
                      label: "Dossiers .next, public et tmp alignés à la racine",
                      description: "Aucun sous-dossier standalone/ : tout est au même niveau que server.js.",
                      tone: "primary",
                    },
                    {
                      index: 2,
                      label: "Icône de lien symbolique sur node_modules",
                      description: "Créé automatiquement par CloudLinux lors de Run NPM Install.",
                      tone: "accent",
                    },
                    {
                      index: 3,
                      label: "server.js, next-server.js et package.json",
                      description: "Wrapper de démarrage, serveur Next.js renommé et manifeste de production uniquement.",
                      tone: "secondary",
                    },
                    {
                      index: 4,
                      label: "Fichier .env en permissions 0600",
                      description: "Visible uniquement quand les fichiers cachés sont activés.",
                      tone: "warning",
                    },
                  ],
                },
              ],
            },
          ],
          related: [
            { moduleSlug: "comprendre-cpanel", chapterSlug: "domaine-et-prerequis" },
            { moduleSlug: "optimiser-nextjs", chapterSlug: "base-de-donnees-et-env" },
          ],
        },
        {
          slug: "domaine-et-prerequis",
          title: "Prérequis, domaine et .htaccess",
          summary:
            "Vérifier la version de Node, choisir entre domaine principal et sous-domaine, et éviter les redirections héritées.",
          status: "ready",
          intro: [
            [
              {
                type: "text",
                text: "Avant de préparer le premier build, vérifiez ces quatre prérequis sur le poste local et dans le compte cPanel cible.",
              },
            ],
          ],
          sections: [
            {
              id: "prerequis-techniques",
              heading: "Vérifier les prérequis",
              blocks: [
                {
                  type: "bullets",
                  items: [
                    [{ type: "bold", text: "Node.js 22 LTS" }, { type: "text", text: " en local et sélectionné dans cPanel (requis pour " }, { type: "code", text: "process.loadEnvFile()" }, { type: "text", text: ")." }],
                    [{ type: "bold", text: "pnpm 9+" }, { type: "text", text: " pour des installations déterministes avec " }, { type: "code", text: "--frozen-lockfile" }, { type: "text", text: "." }],
                    [{ type: "bold", text: "Accès cPanel" }, { type: "text", text: " au compte cible (ou WHM revendeur) avec le module " }, { type: "uiField", label: "Setup Node.js App" }, { type: "text", text: " actif." }],
                    [{ type: "bold", text: "Dossier cible dédié" }, { type: "text", text: " nommé " }, { type: "code", text: "nodeapp" }, { type: "text", text: " hors de " }, { type: "code", text: "public_html" }, { type: "text", text: "." }],
                  ],
                },
              ],
            },
            {
              id: "domaine-ou-sous-domaine",
              heading: "Choisir domaine racine ou sous-domaine",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Si le domaine racine héberge déjà un site existant (par exemple un site WordPress dans ",
                    },
                    { type: "code", text: "public_html" },
                    {
                      type: "text",
                      text: "), ne pointez pas votre application Next.js sur la racine ni sur un sous-chemin comme ",
                    },
                    { type: "code", text: "domaine.com/app" },
                    {
                      type: "text",
                      text: ". Créez plutôt un sous-domaine dédié (ex. ",
                    },
                    { type: "code", text: "formulaire.APP_DOMAIN" },
                    {
                      type: "text",
                      text: ") afin d'isoler complètement le routage et les règles ",
                    },
                    { type: "code", text: ".htaccess" },
                    { type: "text", text: "." },
                  ],
                },
                {
                  type: "callout",
                  variant: "tip",
                  title: "Domaine apex et www",
                  segments: [
                    {
                      type: "text",
                      text: "Si vous migrez depuis un hébergeur externe, vérifiez à la fois l'enregistrement ",
                    },
                    { type: "code", text: "A" },
                    { type: "text", text: " du domaine racine (" },
                    { type: "code", text: "@" },
                    { type: "text", text: ") et celui du sous-domaine " },
                    { type: "code", text: "www" },
                    {
                      type: "text",
                      text: ". Un ",
                    },
                    { type: "code", text: "www" },
                    {
                      type: "text",
                      text: " oublié en CNAME provoque une erreur sur la moitié des visites.",
                    },
                  ],
                },
              ],
            },
            {
              id: "nettoyer-htaccess",
              heading: "Inspecter le fichier .htaccess existant",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Avant de créer l'application Node.js, ouvrez ",
                    },
                    { type: "code", text: "public_html/.htaccess" },
                    {
                      type: "text",
                      text: " (ou celui du sous-domaine) et supprimez toute ancienne règle de redirection ",
                    },
                    { type: "code", text: "301" },
                    {
                      type: "text",
                      text: " vers un autre domaine ou vers ",
                    },
                    { type: "code", text: "www" },
                    {
                      type: "text",
                      text: ". Conservez uniquement les blocs encadrés par ",
                    },
                    { type: "code", text: "CLOUDLINUX PASSENGER CONFIGURATION" },
                    { type: "text", text: " générés automatiquement." },
                  ],
                },
                {
                  type: "figure",
                  captureId: "CAPTURE-02",
                  alt: "Écran Setup Node.js App dans cPanel affichant la liste des applications et le formulaire de création.",
                  caption: "Vue principale de Setup Node.js App avant et après création de l'application.",
                  screenTitle: "cPanel — Setup Node.js App",
                  captureInstructions:
                    "Ouvrez Software ‣ Setup Node.js App dans cPanel et capturez l'écran d'édition d'une application Next.js (Node.js version, Application mode, Application root, Application URL, Application startup file). Floutez le domaine réel et l'URL cpsess.",
                  annotations: [
                    {
                      index: 1,
                      label: "Node.js version : 22.x",
                      description: "Obligatoire pour process.loadEnvFile() et la compatibilité avec le build CI.",
                      tone: "primary",
                    },
                    {
                      index: 2,
                      label: "Application mode : Production",
                      description: "Active les optimisations React et Next.js et définit NODE_ENV=production.",
                      tone: "secondary",
                    },
                    {
                      index: 3,
                      label: "Application root : nodeapp",
                      description: "Dossier créé à côté de public_html, jamais à l'intérieur.",
                      tone: "primary",
                    },
                    {
                      index: 4,
                      label: "Application startup file : server.js",
                      description: "Le wrapper léger qui charge .env avant de démarrer next-server.js.",
                      tone: "accent",
                    },
                  ],
                },
              ],
            },
          ],
          related: [
            { moduleSlug: "optimiser-nextjs", chapterSlug: "configuration-et-build" },
          ],
        },
      ],
    },
    {
      slug: "optimiser-nextjs",
      title: "Optimiser Next.js pour cPanel",
      description:
        "Configuration standalone minimale, build webpack obligatoire, pièges ESM/cookies et gestion sobre des ressources.",
      icon: "zap",
      status: "ready",
      chapters: [
        {
          slug: "configuration-et-build",
          title: "Configuration standalone et build webpack",
          summary:
            "Réduire au maximum la mémoire et le poids du build tout en garantissant la résolution des modules sur CloudLinux.",
          status: "ready",
          intro: [
            [
              {
                type: "text",
                text: "Next.js consomme facilement plusieurs centaines de mégaoctets si vous envoyez le dépôt complet. En mode ",
              },
              { type: "code", text: "standalone" },
              {
                type: "text",
                text: " compilé avec Webpack, seuls les fichiers indispensables au rendu serveur sont livrés sur cPanel.",
              },
            ],
          ],
          sections: [
            {
              id: "next-config-optimal",
              heading: "Configurer next.config.ts pour un hébergement léger",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Appliquez cette configuration de base à tout nouveau projet Next.js destiné à cPanel :",
                    },
                  ],
                },
                {
                  type: "code",
                  filename: "next.config.ts",
                  language: "typescript",
                  code: `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Génère un serveur minimal dans .next/standalone
  output: "standalone",
  compress: true,
  poweredByHeader: false,

  // Évite la charge binaire de Sharp sur hébergement mutualisé
  images: {
    unoptimized: true,
  },

  // Transpile les paquets ESM problématiques sous LiteSpeed lsnode
  transpilePackages: ["next-mdx-remote"],

  // Limite aux seuls paquets binaires natifs réellement requis
  serverExternalPackages: [],
};

export default nextConfig;`,
                  caption: "Modèle complet disponible dans templates/next.config.cpanel.ts.",
                },
                {
                  type: "bullets",
                  items: [
                    [{ type: "code", text: "output: 'standalone'" }, { type: "text", text: " génère uniquement le code exécuté côté serveur." }],
                    [{ type: "code", text: "compress: true" }, { type: "text", text: " et " }, { type: "code", text: "poweredByHeader: false" }, { type: "text", text: " réduisent la taille des réponses et masquent l'en-tête technique." }],
                    [{ type: "code", text: "images: { unoptimized: true }" }, { type: "text", text: " évite les erreurs mémoire liées au traitement d'images Sharp en mutualisé." }],
                  ],
                },
              ],
            },
            {
              id: "pourquoi-webpack",
              heading: "Pourquoi imposer next build --webpack",
              blocks: [
                {
                  type: "callout",
                  variant: "important",
                  title: "Ne pas utiliser Turbopack pour cPanel",
                  segments: [
                    {
                      type: "text",
                      text: "Turbopack réécrit les dépendances externes sous des noms hashés (par exemple ",
                    },
                    { type: "code", text: "mysql2-d001e7885d96d3bd" },
                    {
                      type: "text",
                      text: ") placés dans ",
                    },
                    { type: "code", text: ".next/node_modules/" },
                    {
                      type: "text",
                      text: ". Comme ce dossier contient des symlinks refusés par Pure-FTPd et absents de ",
                    },
                    { type: "code", text: "nodevenv" },
                    {
                      type: "text",
                      text: ", l'application renvoie une erreur ",
                    },
                    { type: "code", text: "500" },
                    { type: "text", text: " au premier appel BDD." },
                  ],
                },
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Compilez toujours avec le drapeau ",
                    },
                    { type: "code", text: "--webpack" },
                    {
                      type: "text",
                      text: " et un plafond mémoire explicite pour éviter les crashs OOM sur les runners CI :",
                    },
                  ],
                },
                {
                  type: "code",
                  filename: "package.json (extrait)",
                  language: "json",
                  code: `{
  "scripts": {
    "build": "cross-env NODE_OPTIONS=\\"--max-old-space-size=2048\\" next build --webpack"
  }
}`,
                },
              ],
            },
            {
              id: "alleger-dependances",
              heading: "Alléger le package.json de production",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Chaque dépendance présente dans ",
                    },
                    { type: "code", text: "dependencies" },
                    {
                      type: "text",
                      text: " est installée sur cPanel lors de ",
                    },
                    { type: "uiButton", label: "Run NPM Install" },
                    {
                      type: "text",
                      text: ". Avant de packager :",
                    },
                  ],
                },
                {
                  type: "steps",
                  items: [
                    [{ type: "text", text: "Supprimez les paquets propres à Vercel (" }, { type: "code", text: "@vercel/analytics" }, { type: "text", text: ", " }, { type: "code", text: "@vercel/speed-insights" }, { type: "text", text: ")." }],
                    [{ type: "text", text: "Excluez complètement " }, { type: "code", text: "devDependencies" }, { type: "text", text: " du " }, { type: "code", text: "package.json" }, { type: "text", text: " envoyé sur cPanel (ESLint, Playwright, Vitest, TypeScript ne servent jamais en production)." }],
                    [{ type: "text", text: "Retirez le champ " }, { type: "code", text: "\"type\": \"module\"" }, { type: "text", text: " du " }, { type: "code", text: "package.json" }, { type: "text", text: " livré afin que " }, { type: "code", text: "server.js" }, { type: "text", text: " s'exécute en CommonJS sans friction." }],
                    [{ type: "text", text: "Supprimez " }, { type: "code", text: ".next/node_modules" }, { type: "text", text: " et tout lien symbolique avant l'envoi FTPS." }],
                  ],
                },
              ],
            },
          ],
          related: [
            { moduleSlug: "optimiser-nextjs", chapterSlug: "pieges-esm-et-rendu" },
            { moduleSlug: "optimiser-nextjs", chapterSlug: "base-de-donnees-et-env" },
          ],
        },
        {
          slug: "pieges-esm-et-rendu",
          title: "Pièges ESM, cookies et rendu dynamique",
          summary:
            "Éviter les erreurs 500 silencieuses causées par les imports ESM dynamiques et les routes ISR lisant des cookies.",
          status: "ready",
          intro: [
            [
              {
                type: "text",
                text: "Deux incompatibilités reviennent systématiquement lorsqu'une application Next.js fonctionnant en local ou sur Vercel échoue uniquement sur cPanel/LiteSpeed.",
              },
            ],
          ],
          sections: [
            {
              id: "transpile-vs-external",
              heading: "Choisir transpilePackages plutôt que serverExternalPackages",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Lorsqu'un paquet ESM-only (comme ",
                    },
                    { type: "code", text: "next-mdx-remote" },
                    {
                      type: "text",
                      text: ") figure dans ",
                    },
                    { type: "code", text: "serverExternalPackages" },
                    {
                      type: "text",
                      text: ", Webpack génère un ",
                    },
                    { type: "code", text: "import(\"...\")" },
                    {
                      type: "text",
                      text: " dynamique au chargement de la route. Sous LiteSpeed ",
                    },
                    { type: "code", text: "lsnode" },
                    {
                      type: "text",
                      text: " avec Node 22, cet appel échoue brutalement avec une réponse vide et l'erreur suivante dans ",
                    },
                    { type: "code", text: "stderr.log" },
                    { type: "text", text: " :" },
                  ],
                },
                {
                  type: "code",
                  language: "text",
                  code: `Error: open EEXIST
    at get (<anonymous>) {
  errno: -17,
  code: 'EEXIST',
  syscall: 'open'
}`,
                },
                {
                  type: "callout",
                  variant: "tip",
                  title: "Solution vérifiée",
                  segments: [
                    {
                      type: "text",
                      text: "Déplacez le paquet de ",
                    },
                    { type: "code", text: "serverExternalPackages" },
                    { type: "text", text: " vers " },
                    { type: "code", text: "transpilePackages" },
                    {
                      type: "text",
                      text: " dans ",
                    },
                    { type: "code", text: "next.config.ts" },
                    {
                      type: "text",
                      text: ". Après le build, vérifiez que le fichier serveur généré ne contient plus aucun ",
                    },
                    { type: "code", text: "import(\"next-mdx-remote/rsc\")" },
                    { type: "text", text: "." },
                  ],
                },
              ],
            },
            {
              id: "force-dynamic-cookies",
              heading: "Déclarer force-dynamic sur les routes lisant des cookies",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Ne combinez jamais ",
                    },
                    { type: "code", text: "export const revalidate = 60" },
                    {
                      type: "text",
                      text: " (ou ",
                    },
                    { type: "code", text: "generateStaticParams()" },
                    {
                      type: "text",
                      text: ") avec une fonction lisant ",
                    },
                    { type: "code", text: "cookies()" },
                    {
                      type: "text",
                      text: " (par exemple une vérification de session). Sur cPanel, ce mélange provoque un plantage au rendu dynamique de la page.",
                    },
                  ],
                },
                {
                  type: "code",
                  filename: "app/(public)/blog/[slug]/page.tsx",
                  language: "typescript",
                  code: `// Remplace revalidate = 60 et generateStaticParams()
export const dynamic = "force-dynamic";`,
                },
              ],
            },
            {
              id: "attention-nouvelles-dependances",
              heading: "Surveiller les paquets ajoutés par des plugins",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Des intégrations comme ",
                    },
                    { type: "code", text: "@sentry/nextjs" },
                    {
                      type: "text",
                      text: " injectent des imports runtime dans chaque route API lors du build. Dès qu'une nouvelle dépendance arrive dans ",
                    },
                    { type: "code", text: "dependencies" },
                    {
                      type: "text",
                      text: ", pensez à relancer ",
                    },
                    { type: "uiButton", label: "Run NPM Install" },
                    { type: "text", text: " puis " },
                    { type: "uiButton", label: "RESTART" },
                    {
                      type: "text",
                      text: " dans cPanel, sinon les routes échoueront avec ",
                    },
                    { type: "code", text: "MODULE_NOT_FOUND" },
                    { type: "text", text: "." },
                  ],
                },
              ],
            },
          ],
          related: [
            { moduleSlug: "optimiser-nextjs", chapterSlug: "configuration-et-build" },
            { moduleSlug: "optimiser-nextjs", chapterSlug: "base-de-donnees-et-env" },
          ],
        },
        {
          slug: "base-de-donnees-et-env",
          title: "Base de données sobre et variables .env",
          summary:
            "Choisir un ORM léger, limiter le pool de connexions, encoder DATABASE_URL et maintenir une source unique de configuration.",
          status: "ready",
          intro: [
            [
              {
                type: "text",
                text: "Deux causes dominent les erreurs ",
              },
              { type: "code", text: "500" },
              {
                type: "text",
                text: " liées aux données sur cPanel : un ORM trop lourd pour les quotas mémoire mutualisés, et la duplication des variables d'environnement entre ",
              },
              { type: "code", text: ".env" },
              { type: "text", text: " et l'interface CloudLinux." },
            ],
          ],
          sections: [
            {
              id: "drizzle-vs-prisma",
              heading: "Privilégier Drizzle ORM + mysql2 sur mutualisé",
              blocks: [
                {
                  type: "table",
                  headers: ["Critère", "Prisma ORM", "Drizzle ORM + mysql2 (recommandé)"],
                  rows: [
                    [
                      [{ type: "bold", text: "Poids / binaires" }],
                      [{ type: "text", text: "Moteur natif lourd, gourmand en disque et en RAM." }],
                      [{ type: "text", text: "Pur JavaScript/TypeScript, empreinte minimale." }],
                    ],
                    [
                      [{ type: "bold", text: "Cold start CloudLinux" }],
                      [{ type: "text", text: "Plus lent après 300 s d'inactivité." }],
                      [{ type: "text", text: "Quasi instantané." }],
                    ],
                    [
                      [{ type: "bold", text: "Pool MySQL" }],
                      [{ type: "text", text: "Peut saturer max_user_connections." }],
                      [
                        { type: "text", text: "Contrôle fin via " },
                        { type: "code", text: "connectionLimit: 2" },
                        { type: "text", text: "." },
                      ],
                    ],
                  ],
                },
                {
                  type: "code",
                  filename: "lib/db/client.ts",
                  language: "typescript",
                  code: `import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

declare global {
  var __drizzle_pool: mysql.Pool | undefined;
}

if (!globalThis.__drizzle_pool) {
  globalThis.__drizzle_pool = mysql.createPool({
    uri: process.env.DATABASE_URL,
    // Reste bas : les comptes MySQL mutualisés limitent les connexions simultanées.
    connectionLimit: 2,
    waitForConnections: true,
    queueLimit: 0,
    connectTimeout: 8000,
  });
}

export const db = drizzle(globalThis.__drizzle_pool, { schema, mode: "default" });`,
                },
              ],
            },
            {
              id: "encodage-database-url",
              heading: "Encoder les caractères spéciaux dans DATABASE_URL",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Si le mot de passe MySQL contient des caractères réservés URI, encodez-les en percent-encoding avant de les placer dans ",
                    },
                    { type: "code", text: "DATABASE_URL" },
                    { type: "text", text: " (une seule fois, sans double encodage) :" },
                  ],
                },
                {
                  type: "table",
                  headers: ["Caractère brut", "Forme encodée", "Pourquoi"],
                  rows: [
                    [[{ type: "code", text: "@" }], [{ type: "code", text: "%40" }], [{ type: "text", text: "Sépare normalement les identifiants de l'hôte." }]],
                    [[{ type: "code", text: "+" }], [{ type: "code", text: "%2B" }], [{ type: "text", text: "Peut être interprété comme un espace." }]],
                    [[{ type: "code", text: "=" }], [{ type: "code", text: "%3D" }], [{ type: "text", text: "Réservé aux paramètres de requête." }]],
                    [[{ type: "code", text: "#" }], [{ type: "code", text: "%23" }], [{ type: "text", text: "Tronque l'URL comme un fragment." }]],
                  ],
                },
              ],
            },
            {
              id: "source-unique-env",
              heading: "Règle de source unique pour les variables d'environnement",
              blocks: [
                {
                  type: "callout",
                  variant: "important",
                  title: "Ne jamais dupliquer entre .env et l'UI cPanel",
                  segments: [
                    {
                      type: "text",
                      text: "Les variables saisies dans l'interface ",
                    },
                    { type: "uiPath", parts: ["Setup Node.js App", "Environment variables"] },
                    {
                      type: "text",
                      text: " sont enregistrées dans ",
                    },
                    { type: "code", text: ".cl.selector/node-selector.json" },
                    {
                      type: "text",
                      text: " et injectées ",
                    },
                    { type: "bold", text: "avant" },
                    {
                      type: "text",
                      text: " le lancement de ",
                    },
                    { type: "code", text: "server.js" },
                    {
                      type: "text",
                      text: ". Comme ",
                    },
                    { type: "code", text: "process.loadEnvFile()" },
                    {
                      type: "text",
                      text: " n'écrase jamais une variable déjà définie, une ancienne valeur ou un collage corrompu dans l'UI prend silencieusement le dessus sur votre ",
                    },
                    { type: "code", text: ".env" },
                    { type: "text", text: "." },
                  ],
                },
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Standard AVG : laissez la section ",
                    },
                    { type: "uiField", label: "Environment variables" },
                    {
                      type: "text",
                      text: " vide dans cPanel et gérez toutes vos variables dans un unique fichier ",
                    },
                    { type: "code", text: "/home/CPANEL_USER/nodeapp/.env" },
                    { type: "text", text: " en permissions " },
                    { type: "code", text: "0600" },
                    { type: "text", text: "." },
                  ],
                },
                {
                  type: "figure",
                  captureId: "CAPTURE-03",
                  alt: "Section Environment variables vide dans Setup Node.js App lorsque .env est utilisé comme source unique.",
                  caption: "État recommandé : la section Environment variables reste vide, seul le fichier .env fait foi.",
                  screenTitle: "Setup Node.js App — Section Environment variables",
                  captureInstructions:
                    "Faites défiler Setup Node.js App jusqu'à la section Environment variables affichant 'NO RESULT FOUND' et le bouton '+ ADD VARIABLE'. Aucun secret ne doit être visible.",
                  annotations: [
                    {
                      index: 1,
                      label: "Section laissée vide volontairement",
                      description: "Évite tout conflit silencieux avec node-selector.json.",
                      tone: "accent",
                    },
                    {
                      index: 2,
                      label: "Source unique : nodeapp/.env (0600)",
                      description: "Chargé automatiquement au démarrage par server.js via process.loadEnvFile().",
                      tone: "primary",
                    },
                  ],
                },
              ],
            },
          ],
          related: [
            { moduleSlug: "comprendre-cpanel", chapterSlug: "architecture-cloudlinux" },
          ],
        },
      ],
    },
    {
      slug: "deploiement-manuel",
      title: "Déploiement manuel",
      description:
        "Procédure complète illustrée pour préparer l'archive locale, créer l'application cPanel et la démarrer proprement.",
      icon: "upload",
      status: "coming-soon",
      chapters: [
        {
          slug: "preparer-archive",
          title: "Préparer l'archive standalone",
          summary: "Générer et vérifier l'archive sans node_modules ni symlinks avant l'envoi.",
          status: "draft",
          intro: [
            [{ type: "text", text: "Ce chapitre sera rédigé dans la prochaine itération après validation des modules 1 et 2 et réception des premières captures." }],
          ],
          sections: [],
        },
        {
          slug: "configurer-cpanel",
          title: "Créer, installer et démarrer sur cPanel",
          summary: "Créer l'application dans Setup Node.js App, lancer Run NPM Install et vérifier les logs.",
          status: "draft",
          intro: [
            [{ type: "text", text: "Ce chapitre sera rédigé avec vos captures pas-à-pas de l'interface cPanel." }],
          ],
          sections: [],
        },
      ],
    },
    {
      slug: "cicd-github-actions",
      title: "CI/CD GitHub Actions & FTPS",
      description:
        "Automatiser les builds et livraisons en toute sécurité avec un compte FTP chrooté et le workflow lftp AVG.",
      icon: "git-branch",
      status: "coming-soon",
      chapters: [
        {
          slug: "compte-ftp-dedie",
          title: "Créer un compte FTPS chrooté",
          summary: "Limiter l'accès de déploiement strictement à /home/CPANEL_USER/nodeapp/.",
          status: "draft",
          intro: [
            [{ type: "text", text: "Ce chapitre détaillera la création du compte FTP dédié et l'ajout des 3 secrets GitHub." }],
          ],
          sections: [],
        },
        {
          slug: "workflow-github-actions",
          title: "Configurer le workflow deploy-cpanel.yml",
          summary: "Expliquer chaque étape du pipeline automatisé (et quand relancer Run NPM Install).",
          status: "draft",
          intro: [
            [{ type: "text", text: "Le fichier modèle est déjà disponible dans templates/deploy-cpanel.yml." }],
          ],
          sections: [],
        },
      ],
    },
    {
      slug: "depannage-et-nodejs",
      title: "Node.js générique & Dépannage",
      description:
        "Playbook des erreurs réelles rencontrées chez AVG et adaptations pour Express, Fastify ou NestJS.",
      icon: "wrench",
      status: "coming-soon",
      chapters: [
        {
          slug: "playbook-erreurs",
          title: "Playbook des erreurs fréquentes",
          summary: "Fiches symptôme → cause → solution (ER_TOO_LONG_IDENT, EEXIST, MODULE_NOT_FOUND, timeout 30 s).",
          status: "draft",
          intro: [
            [{ type: "text", text: "Ce chapitre rassemblera toutes les fiches de diagnostic issues des migrations réelles AVG." }],
          ],
          sections: [],
        },
        {
          slug: "express-fastify-nestjs",
          title: "Adapter Express, Fastify ou NestJS",
          summary: "Conventions d'entrée server.js et gestion de process.env.PORT hors Next.js.",
          status: "draft",
          intro: [
            [{ type: "text", text: "Ce chapitre couvrira les projets Node.js classiques qui n'utilisent pas Next.js." }],
          ],
          sections: [],
        },
      ],
    },
    {
      slug: "surveillance-et-logs",
      title: "Surveillance & Logs",
      description:
        "Phase 2 : health checks HTTP, suivi uptime/SSL et centralisation des journaux d'erreurs serveur.",
      icon: "activity",
      status: "coming-soon",
      chapters: [
        {
          slug: "health-checks-et-logs",
          title: "Health checks et centralisation des logs",
          summary: "Mettre en place le monitoring externe et la remontée de stderr.log sans impacter la RAM.",
          status: "draft",
          intro: [
            [{ type: "text", text: "Ce module évoluera en même temps que la mise en place de la télémétrie AVG." }],
          ],
          sections: [],
        },
      ],
    },
  ],
};
