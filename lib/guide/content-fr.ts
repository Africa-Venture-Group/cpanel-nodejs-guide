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
        "Procédure complète étape par étape : de la compilation sur votre PC jusqu'au démarrage vérifié sur cPanel.",
      icon: "upload",
      status: "ready",
      chapters: [
        {
          slug: "preparer-archive",
          title: "Préparer le paquet sur votre PC",
          summary:
            "Compiler l'application en local, assembler la structure CloudLinux Root Layout et générer une archive .zip propre sans node_modules.",
          status: "ready",
          intro: [
            [
              {
                type: "text",
                text: "Cette procédure vous guide depuis votre poste de développement jusqu'à l'archive prête à envoyer sur cPanel. Elle prend ",
              },
              { type: "bold", text: "Next.js comme référence principale" },
              {
                type: "text",
                text: ", tout en précisant l'équivalent exact pour un projet Node.js simple, Express ou Vue.js.",
              },
            ],
            [
              {
                type: "text",
                text: "Avant de commencer, assurez-vous d'avoir lu ",
              },
              {
                type: "link",
                label: "l'arborescence CloudLinux attendue",
                href: "/fr/comprendre-cpanel/architecture-cloudlinux/#structure-attendue",
              },
              { type: "text", text: " et " },
              {
                type: "link",
                label: "la configuration Next.js optimisée",
                href: "/fr/optimiser-nextjs/configuration-et-build/#next-config-optimal",
              },
              { type: "text", text: "." },
            ],
          ],
          sections: [
            {
              id: "verifier-configuration",
              heading: "1. Vérifier la configuration du projet avant de compiler",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Un build mal configuré vous fera perdre du temps une fois sur le serveur. Contrôlez ces quatre points dans votre dépôt local :",
                    },
                  ],
                },
                {
                  type: "steps",
                  items: [
                    [
                      { type: "bold", text: "Mode standalone & images :" },
                      { type: "text", text: " vérifiez que " },
                      { type: "code", text: "next.config.ts" },
                      { type: "text", text: " contient " },
                      { type: "code", text: "output: 'standalone'" },
                      { type: "text", text: " et " },
                      { type: "code", text: "images: { unoptimized: true }" },
                      { type: "text", text: " (" },
                      {
                        type: "link",
                        label: "voir le modèle recommandé",
                        href: "/fr/optimiser-nextjs/configuration-et-build/#next-config-optimal",
                      },
                      { type: "text", text: ")." },
                    ],
                    [
                      { type: "bold", text: "Paquets ESM & routes dynamiques :" },
                      { type: "text", text: " vérifiez qu'aucun paquet ESM-only comme " },
                      { type: "code", text: "next-mdx-remote" },
                      { type: "text", text: " n'est laissé dans " },
                      { type: "code", text: "serverExternalPackages" },
                      { type: "text", text: " et que les pages lisant " },
                      { type: "code", text: "cookies()" },
                      { type: "text", text: " déclarent " },
                      { type: "code", text: "export const dynamic = 'force-dynamic'" },
                      { type: "text", text: " (" },
                      {
                        type: "link",
                        label: "voir les pièges ESM et rendu",
                        href: "/fr/optimiser-nextjs/pieges-esm-et-rendu/",
                      },
                      { type: "text", text: ")." },
                    ],
                    [
                      { type: "bold", text: "Port sortant de la base de données :" },
                      { type: "text", text: " confirmez que le service visé est joignable depuis cPanel — MySQL local ou autorisé, jamais un port bloqué comme " },
                      { type: "code", text: "27017" },
                      { type: "text", text: " (" },
                      {
                        type: "link",
                        label: "voir les ports autorisés",
                        href: "/fr/comprendre-cpanel/vue-d-ensemble/#pare-feu-sortant",
                      },
                      { type: "text", text: ")." },
                    ],
                    [
                      { type: "bold", text: "Dépendances propres :" },
                      { type: "text", text: " supprimez les paquets spécifiques à Vercel (" },
                      { type: "code", text: "@vercel/analytics" },
                      { type: "text", text: ", " },
                      { type: "code", text: "@vercel/speed-insights" },
                      { type: "text", text: ") pour ne rien installer d'inutile sur le mutualisé." },
                    ],
                  ],
                },
              ],
            },
            {
              id: "build-local",
              heading: "2. Compiler le projet sur votre PC",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Dans le dossier du projet Next.js, installez les dépendances exactes puis lancez impérativement le build avec ",
                    },
                    { type: "code", text: "--webpack" },
                    { type: "text", text: " (" },
                    {
                      type: "link",
                      label: "pourquoi éviter Turbopack",
                      href: "/fr/optimiser-nextjs/configuration-et-build/#pourquoi-webpack",
                    },
                    { type: "text", text: ") :" },
                  ],
                },
                {
                  type: "code",
                  filename: "Terminal local (Next.js)",
                  language: "bash",
                  code: `pnpm install --frozen-lockfile
NEXT_TELEMETRY_DISABLED=1 pnpm exec next build --webpack`,
                  caption:
                    "Si votre projet exige des variables d'environnement au build, passez uniquement des valeurs factices (aucun vrai secret dans le bundle client).",
                },
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Si vous déployez un autre type de projet JavaScript, voici l'équivalent exact de cette étape :",
                    },
                  ],
                },
                {
                  type: "table",
                  headers: ["Type de projet", "Commande de build locale", "Ce qu'il faut livrer dans nodeapp/"],
                  rows: [
                    [
                      [{ type: "bold", text: "Next.js (référence)" }],
                      [{ type: "code", text: "pnpm exec next build --webpack" }],
                      [
                        { type: "code", text: ".next/" },
                        { type: "text", text: ", " },
                        { type: "code", text: "public/" },
                        { type: "text", text: ", " },
                        { type: "code", text: "next-server.js" },
                        { type: "text", text: ", " },
                        { type: "code", text: "server.js" },
                        { type: "text", text: ", " },
                        { type: "code", text: "package.json" },
                      ],
                    ],
                    [
                      [{ type: "bold", text: "Node.js simple / Express" }],
                      [{ type: "code", text: "pnpm run build" }, { type: "text", text: " (si TypeScript) ou aucun build" }],
                      [
                        { type: "text", text: "Code compilé (" },
                        { type: "code", text: "dist/" },
                        { type: "text", text: " ou " },
                        { type: "code", text: "src/" },
                        { type: "text", text: "), " },
                        { type: "code", text: "server.js" },
                        { type: "text", text: " (qui écoute sur " },
                        { type: "code", text: "process.env.PORT" },
                        { type: "text", text: "), " },
                        { type: "code", text: "package.json" },
                      ],
                    ],
                    [
                      [{ type: "bold", text: "Vue.js (SPA statique Vite)" }],
                      [{ type: "code", text: "pnpm run build" }, { type: "text", text: " (génère " }, { type: "code", text: "dist/" }, { type: "text", text: ")" }],
                      [
                        { type: "text", text: "Pas de Node.js requis en prod : copiez le contenu de " },
                        { type: "code", text: "dist/" },
                        { type: "text", text: " directement dans " },
                        { type: "code", text: "public_html/" },
                        { type: "text", text: " (0 Mo de RAM)." },
                      ],
                    ],
                    [
                      [{ type: "bold", text: "Vue / Nuxt SSR" }],
                      [{ type: "code", text: "pnpm run build" }, { type: "text", text: " (génère " }, { type: "code", text: ".output/" }, { type: "text", text: ")" }],
                      [
                        { type: "code", text: ".output/" },
                        { type: "text", text: ", un " },
                        { type: "code", text: "server.js" },
                        { type: "text", text: " qui charge " },
                        { type: "code", text: ".env" },
                        { type: "text", text: " puis appelle " },
                        { type: "code", text: ".output/server/index.mjs" },
                        { type: "text", text: "." },
                      ],
                    ],
                  ],
                },
              ],
            },
            {
              id: "assembler-racine",
              heading: "3. Assembler le dossier de déploiement et créer le .zip",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Pour respecter le ",
                    },
                    {
                      type: "link",
                      label: "CloudLinux Root Layout",
                      href: "/fr/comprendre-cpanel/architecture-cloudlinux/#structure-attendue",
                    },
                    {
                      type: "text",
                      text: ", assemblez un dossier propre ",
                    },
                    { type: "code", text: "dist-cpanel/" },
                    {
                      type: "text",
                      text: " où ",
                    },
                    { type: "code", text: "server.js" },
                    {
                      type: "text",
                      text: ", ",
                    },
                    { type: "code", text: "next-server.js" },
                    {
                      type: "text",
                      text: ", ",
                    },
                    { type: "code", text: ".next/" },
                    {
                      type: "text",
                      text: " et ",
                    },
                    { type: "code", text: "package.json" },
                    {
                      type: "text",
                      text: " sont alignés au premier niveau, sans ",
                    },
                    { type: "code", text: "node_modules" },
                    {
                      type: "text",
                      text: " ni ",
                    },
                    { type: "code", text: ".env" },
                    { type: "text", text: " :" },
                  ],
                },
                {
                  type: "code",
                  filename: "Terminal bash (macOS / Linux / Git Bash)",
                  language: "bash",
                  code: `rm -rf dist-cpanel app-cpanel.zip
mkdir -p dist-cpanel/.next dist-cpanel/tmp

# 1. Copier le build standalone et les assets statiques à la racine
cp -r .next/standalone/.next/. dist-cpanel/.next/
cp -r .next/static dist-cpanel/.next/static
rm -rf dist-cpanel/.next/node_modules
find dist-cpanel -type l -delete

if [ -d public ]; then cp -r public dist-cpanel/public; else mkdir -p dist-cpanel/public; fi

# 2. Renommer le serveur Next.js et créer le wrapper server.js
cp .next/standalone/server.js dist-cpanel/next-server.js
date -u +%Y-%m-%dT%H:%M:%SZ > dist-cpanel/tmp/restart.txt

cat > dist-cpanel/server.js <<'EOF'
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const envPath = path.join(__dirname, '.env');
if (typeof process.loadEnvFile === 'function' && fs.existsSync(envPath)) {
  process.loadEnvFile(envPath);
}
process.env.NODE_ENV = process.env.NODE_ENV || 'production';
process.env.HOSTNAME = process.env.HOSTNAME || '0.0.0.0';
require('./next-server.js');
EOF

# 3. Générer un package.json de production uniquement (sans devDependencies ni type:module)
node -e "const fs=require('fs'),pkg=require('./package.json');fs.writeFileSync('dist-cpanel/package.json',JSON.stringify({name:pkg.name,version:pkg.version||'1.0.0',private:true,scripts:{start:'node server.js'},dependencies:pkg.dependencies||{}},null,2)+'\n');"

# 4. Compresser le contenu (pas le dossier parent !)
(cd dist-cpanel && zip -r ../app-cpanel.zip .)`,
                  caption:
                    "Important : compressez le contenu de dist-cpanel/ (avec le point final) afin que server.js soit directement à la racine du .zip.",
                },
                {
                  type: "code",
                  filename: "PowerShell (Windows)",
                  language: "powershell",
                  code: `Remove-Item -Recurse -Force -ErrorAction SilentlyContinue dist-cpanel, app-cpanel.zip
New-Item -ItemType Directory -Force -Path dist-cpanel\.next, dist-cpanel\tmp | Out-Null

Copy-Item -Recurse -Force .next\standalone\.next\* dist-cpanel\.next\
Copy-Item -Recurse -Force .next\static dist-cpanel\.next\static
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue dist-cpanel\.next\node_modules
Get-ChildItem -Recurse -Force dist-cpanel | Where-Object { $_.LinkType } | Remove-Item -Force

if (Test-Path public) { Copy-Item -Recurse -Force public dist-cpanel\public } else { New-Item -ItemType Directory -Force -Path dist-cpanel\public | Out-Null }
Copy-Item -Force .next\standalone\server.js dist-cpanel\next-server.js
[System.IO.File]::WriteAllText((Resolve-Path dist-cpanel\tmp).Path + "\restart.txt", (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ") + "\`n", (New-Object System.Text.UTF8Encoding($false)))

@'
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const envPath = path.join(__dirname, '.env');
if (typeof process.loadEnvFile === 'function' && fs.existsSync(envPath)) {
  process.loadEnvFile(envPath);
}
process.env.NODE_ENV = process.env.NODE_ENV || 'production';
process.env.HOSTNAME = process.env.HOSTNAME || '0.0.0.0';
require('./next-server.js');
'@ | Out-File -FilePath dist-cpanel\server.js -Encoding ascii

node -e "const fs=require('fs'),pkg=require('./package.json');fs.writeFileSync('dist-cpanel/package.json',JSON.stringify({name:pkg.name,version:pkg.version||'1.0.0',private:true,scripts:{start:'node server.js'},dependencies:pkg.dependencies||{}},null,2)+'\n');"
Compress-Archive -Path dist-cpanel\* -DestinationPath app-cpanel.zip -Force`,
                },
                {
                  type: "callout",
                  variant: "note",
                  title: "Astuce macOS / Windows pour les fichiers cachés",
                  segments: [
                    {
                      type: "text",
                      text: "Si vous créez l'archive graphiquement via le Finder ou l'Explorateur Windows, vérifiez que le dossier caché ",
                    },
                    { type: "code", text: ".next" },
                    {
                      type: "text",
                      text: " est bien inclus dans le ",
                    },
                    { type: "code", text: ".zip" },
                    {
                      type: "text",
                      text: ". Les commandes ci-dessus l'incluent systématiquement.",
                    },
                  ],
                },
              ],
            },
            {
              id: "controler-archive",
              heading: "4. Contrôler le contenu avant l'envoi",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Vérifiez ces quatre points dans ",
                    },
                    { type: "code", text: "dist-cpanel/" },
                    { type: "text", text: " avant d'ouvrir cPanel :" },
                  ],
                },
                {
                  type: "bullets",
                  items: [
                    [{ type: "code", text: "server.js" }, { type: "text", text: ", " }, { type: "code", text: "next-server.js" }, { type: "text", text: " et " }, { type: "code", text: "package.json" }, { type: "text", text: " sont au premier niveau." }],
                    [{ type: "code", text: ".next/static/" }, { type: "text", text: " est présent et " }, { type: "code", text: ".next/node_modules/" }, { type: "text", text: " a bien été supprimé." }],
                    [{ type: "text", text: "Aucun dossier " }, { type: "code", text: "node_modules/" }, { type: "text", text: " et aucun fichier " }, { type: "code", text: ".env" }, { type: "text", text: " ne figure dans l'archive." }],
                    [{ type: "text", text: "Le fichier " }, { type: "code", text: "package.json" }, { type: "text", text: " généré ne contient ni " }, { type: "code", text: "devDependencies" }, { type: "text", text: " ni " }, { type: "code", text: "\"type\": \"module\"" }, { type: "text", text: "." }],
                  ],
                },
                {
                  type: "figure",
                  captureId: "CAPTURE-04",
                  alt: "Contenu du dossier local dist-cpanel prêt à être archivé en app-cpanel.zip.",
                  caption: "Dossier local dist-cpanel/ avant compression : léger, aligné à la racine et sans node_modules.",
                  screenTitle: "Poste local — Contenu de dist-cpanel/",
                  captureInstructions:
                    "Ouvrez le dossier dist-cpanel/ (avec les fichiers cachés affichés) ou listez son contenu dans le terminal pour montrer .next, public, tmp, next-server.js, server.js et package.json.",
                  annotations: [
                    {
                      index: 1,
                      label: "Dossier .next avec static/ inclus",
                      description: "Sans .next/node_modules pour éviter toute collision avec CloudLinux.",
                      tone: "primary",
                    },
                    {
                      index: 2,
                      label: "server.js + next-server.js au même niveau",
                      description: "Point d'entrée cPanel séparé du serveur généré par Next.js.",
                      tone: "secondary",
                    },
                    {
                      index: 3,
                      label: "package.json allégé (prod-only)",
                      description: "Contient uniquement dependencies pour accélérer Run NPM Install.",
                      tone: "accent",
                    },
                  ],
                },
              ],
            },
          ],
          related: [
            { moduleSlug: "deploiement-manuel", chapterSlug: "configurer-cpanel" },
            { moduleSlug: "comprendre-cpanel", chapterSlug: "architecture-cloudlinux" },
          ],
        },
        {
          slug: "configurer-cpanel",
          title: "Créer, envoyer et démarrer sur cPanel",
          summary:
            "L'ordre exact dans cPanel : créer l'application, uploader et extraire le .zip, lancer Run NPM Install, poser .env et redémarrer.",
          status: "ready",
          intro: [
            [
              {
                type: "text",
                text: "Une fois ",
              },
              { type: "code", text: "app-cpanel.zip" },
              {
                type: "text",
                text: " prêt sur votre PC, suivez exactement l'ordre ci-dessous dans cPanel. Respecter cet ordre garantit que CloudLinux crée son environnement virtuel ",
              },
              { type: "code", text: "nodevenv" },
              { type: "text", text: " et relie correctement " },
              { type: "code", text: "node_modules" },
              { type: "text", text: "." },
            ],
          ],
          sections: [
            {
              id: "creer-dossier-et-app",
              heading: "1. Créer le dossier et déclarer l'application Node.js",
              blocks: [
                {
                  type: "callout",
                  variant: "important",
                  title: "Respectez cet ordre exact",
                  segments: [
                    { type: "text", text: "Créez toujours l'application dans " },
                    { type: "uiPath", parts: ["Setup Node.js App"] },
                    { type: "text", text: " avant d'exécuter " },
                    { type: "uiButton", label: "Run NPM Install" },
                    { type: "text", text: " : c'est cette création qui initialise le lien symbolique " },
                    { type: "code", text: "node_modules" },
                    { type: "text", text: " vers " },
                    { type: "code", text: "nodevenv" },
                    { type: "text", text: "." },
                  ],
                },
                {
                  type: "steps",
                  items: [
                    [
                      { type: "text", text: "Ouvrez " },
                      { type: "uiPath", parts: ["cPanel", "Files", "File Manager"] },
                      { type: "text", text: ", placez-vous à la racine " },
                      { type: "code", text: "/home/CPANEL_USER/" },
                      { type: "text", text: " et créez le dossier " },
                      { type: "code", text: "nodeapp" },
                      { type: "text", text: " (en dehors de " },
                      { type: "code", text: "public_html" },
                      { type: "text", text: ")." },
                    ],
                    [
                      { type: "text", text: "Ouvrez " },
                      { type: "uiPath", parts: ["cPanel", "Software", "Setup Node.js App"] },
                      { type: "text", text: " et cliquez sur " },
                      { type: "uiButton", label: "+ CREATE APPLICATION" },
                      { type: "text", text: "." },
                    ],
                    [
                      { type: "text", text: "Renseignez les champs suivants :" },
                    ],
                  ],
                },
                {
                  type: "table",
                  headers: ["Champ cPanel", "Valeur à saisir", "Justification"],
                  rows: [
                    [
                      [{ type: "uiField", label: "Node.js version" }],
                      [{ type: "code", text: "22.x" }, { type: "text", text: " (ex. " }, { type: "code", text: "22.24.0" }, { type: "text", text: ")" }],
                      [{ type: "text", text: "Requise pour " }, { type: "code", text: "process.loadEnvFile()" }, { type: "text", text: " dans " }, { type: "code", text: "server.js" }, { type: "text", text: "." }],
                    ],
                    [
                      [{ type: "uiField", label: "Application mode" }],
                      [{ type: "code", text: "Production" }],
                      [{ type: "text", text: "Définit " }, { type: "code", text: "NODE_ENV=production" }, { type: "text", text: "." }],
                    ],
                    [
                      [{ type: "uiField", label: "Application root" }],
                      [{ type: "code", text: "nodeapp" }],
                      [{ type: "text", text: "Chemin physique vers le dossier créé à l'étape 1." }],
                    ],
                    [
                      [{ type: "uiField", label: "Application URL" }],
                      [{ type: "code", text: "APP_DOMAIN" }, { type: "text", text: " ou " }, { type: "code", text: "app.APP_DOMAIN" }],
                      [
                        { type: "text", text: "Domaine ou sous-domaine cible (" },
                        {
                          type: "link",
                          label: "voir domaine vs sous-domaine",
                          href: "/fr/comprendre-cpanel/domaine-et-prerequis/#domaine-ou-sous-domaine",
                        },
                        { type: "text", text: ")." },
                      ],
                    ],
                    [
                      [{ type: "uiField", label: "Application startup file" }],
                      [{ type: "code", text: "server.js" }],
                      [{ type: "text", text: "Point d'entrée wrapper." }],
                    ],
                  ],
                },
                {
                  type: "steps",
                  items: [
                    [
                      { type: "text", text: "Cliquez sur " },
                      { type: "uiButton", label: "CREATE" },
                      { type: "text", text: " en haut à droite. L'application démarre un premier squelette et génère le dossier virtuel." },
                    ],
                  ],
                },
                {
                  type: "figure",
                  captureId: "CAPTURE-05",
                  alt: "Formulaire + CREATE APPLICATION rempli dans cPanel Setup Node.js App.",
                  caption: "Champs exacts à remplir avant de cliquer sur CREATE.",
                  screenTitle: "Setup Node.js App — Création de l'application",
                  captureInstructions:
                    "Capturez l'écran + CREATE APPLICATION avec les champs Node.js version (22.x), Application mode (Production), Application root (nodeapp), Application URL et Application startup file (server.js). Floutez le domaine réel et l'URL cpsess.",
                  annotations: [
                    {
                      index: 1,
                      label: "Version Node.js 22.x",
                      description: "Indispensable pour le chargement natif du .env.",
                      tone: "primary",
                    },
                    {
                      index: 2,
                      label: "Application root : nodeapp",
                      description: "Pointe vers /home/CPANEL_USER/nodeapp.",
                      tone: "secondary",
                    },
                    {
                      index: 3,
                      label: "Startup file : server.js",
                      description: "Correspond au wrapper inclus dans l'archive.",
                      tone: "accent",
                    },
                  ],
                },
              ],
            },
            {
              id: "uploader-et-extraire",
              heading: "2. Envoyer et extraire app-cpanel.zip dans nodeapp",
              blocks: [
                {
                  type: "steps",
                  items: [
                    [
                      { type: "text", text: "Retournez dans " },
                      { type: "uiPath", parts: ["File Manager", "/home/CPANEL_USER/nodeapp/"] },
                      { type: "text", text: "." },
                    ],
                    [
                      { type: "text", text: "Cliquez sur " },
                      { type: "uiButton", label: "Upload" },
                      { type: "text", text: " et déposez " },
                      { type: "code", text: "app-cpanel.zip" },
                      { type: "text", text: "." },
                    ],
                    [
                      { type: "text", text: "Revenez dans " },
                      { type: "code", text: "nodeapp/" },
                      { type: "text", text: ", faites un clic droit sur " },
                      { type: "code", text: "app-cpanel.zip" },
                      { type: "text", text: " puis sélectionnez " },
                      { type: "uiButton", label: "Extract" },
                      { type: "text", text: " vers " },
                      { type: "code", text: "/home/CPANEL_USER/nodeapp" },
                      { type: "text", text: "." },
                    ],
                    [
                      { type: "text", text: "Supprimez " },
                      { type: "code", text: "app-cpanel.zip" },
                      { type: "text", text: " après extraction pour économiser l'espace disque." },
                    ],
                  ],
                },
                {
                  type: "figure",
                  captureId: "CAPTURE-06",
                  alt: "Fenêtre Extract dans cPanel File Manager ciblant /home/CPANEL_USER/nodeapp.",
                  caption: "Extraction de app-cpanel.zip directement dans /home/CPANEL_USER/nodeapp.",
                  screenTitle: "File Manager — Extraction dans nodeapp/",
                  captureInstructions:
                    "Capturez la boîte de dialogue Extract dans File Manager montrant le chemin de destination /home/CPANEL_USER/nodeapp (en masquant le vrai nom d'utilisateur et le jeton cpsess).",
                  annotations: [
                    {
                      index: 1,
                      label: "Destination exacte : /home/CPANEL_USER/nodeapp",
                      description: "Ne pas extraire dans un sous-dossier nodeapp/app-cpanel/.",
                      tone: "primary",
                    },
                  ],
                },
              ],
            },
            {
              id: "run-npm-install",
              heading: "3. Installer les dépendances côté serveur (Run NPM Install)",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Une fois ",
                    },
                    { type: "code", text: "package.json" },
                    {
                      type: "text",
                      text: " extrait dans ",
                    },
                    { type: "code", text: "nodeapp/" },
                    {
                      type: "text",
                      text: ", cPanel le détecte automatiquement dans l'écran d'édition de l'application :",
                    },
                  ],
                },
                {
                  type: "steps",
                  items: [
                    [
                      { type: "text", text: "Retournez dans " },
                      { type: "uiPath", parts: ["Setup Node.js App"] },
                      { type: "text", text: " et ouvrez l'application (icône crayon)." },
                    ],
                    [
                      { type: "text", text: "Sous " },
                      { type: "uiField", label: "Detected configuration files" },
                      { type: "text", text: ", vérifiez que " },
                      { type: "code", text: "package.json" },
                      { type: "text", text: " apparaît, puis cliquez sur " },
                      { type: "uiButton", label: "Run NPM Install" },
                      { type: "text", text: "." },
                    ],
                    [
                      { type: "text", text: "Attendez la confirmation verte. CloudLinux crée alors le lien symbolique " },
                      { type: "code", text: "node_modules" },
                      { type: "text", text: " vers " },
                      { type: "code", text: "nodevenv" },
                      { type: "text", text: " (" },
                      {
                        type: "link",
                        label: "voir pourquoi ce lien est vital",
                        href: "/fr/comprendre-cpanel/architecture-cloudlinux/#structure-attendue",
                      },
                      { type: "text", text: ")." },
                    ],
                  ],
                },
                {
                  type: "figure",
                  captureId: "CAPTURE-07",
                  alt: "Bouton Run NPM Install actif sous Detected configuration files dans Setup Node.js App.",
                  caption: "cPanel détecte package.json et active le bouton Run NPM Install.",
                  screenTitle: "Setup Node.js App — Run NPM Install",
                  captureInstructions:
                    "Capturez la section Detected configuration files montrant package.json détecté et le bouton Run NPM Install cliquable (sans montrer d'identifiant ni de jeton cpsess).",
                  annotations: [
                    {
                      index: 1,
                      label: "package.json détecté",
                      description: "Contient uniquement les dépendances de production.",
                      tone: "secondary",
                    },
                    {
                      index: 2,
                      label: "Bouton Run NPM Install",
                      description: "Installe les paquets dans nodevenv et crée le symlink node_modules.",
                      tone: "accent",
                    },
                  ],
                },
              ],
            },
            {
              id: "env-et-htaccess",
              heading: "4. Créer .env (0600) et vérifier .htaccess",
              blocks: [
                {
                  type: "steps",
                  items: [
                    [
                      { type: "text", text: "Dans " },
                      { type: "uiPath", parts: ["File Manager", "Settings"] },
                      { type: "text", text: ", cochez " },
                      { type: "uiField", label: "Show Hidden Files (dotfiles)" },
                      { type: "text", text: "." },
                    ],
                    [
                      { type: "text", text: "Dans " },
                      { type: "code", text: "/home/CPANEL_USER/nodeapp/" },
                      { type: "text", text: ", créez le fichier " },
                      { type: "code", text: ".env" },
                      { type: "text", text: ", collez vos variables de production (en encodant les caractères spéciaux de " },
                      { type: "code", text: "DATABASE_URL" },
                      { type: "text", text: "), puis passez ses permissions à " },
                      { type: "code", text: "0600" },
                      { type: "text", text: " (" },
                      {
                        type: "link",
                        label: "voir les règles .env et encodage URL",
                        href: "/fr/optimiser-nextjs/base-de-donnees-et-env/#source-unique-env",
                      },
                      { type: "text", text: ")." },
                    ],
                    [
                      { type: "text", text: "Laissez la section " },
                      { type: "uiField", label: "Environment variables" },
                      { type: "text", text: " de l'interface cPanel vide." },
                    ],
                    [
                      { type: "text", text: "Vérifiez " },
                      { type: "code", text: "public_html/.htaccess" },
                      { type: "text", text: " (ou celui du sous-domaine) pour supprimer toute ancienne redirection " },
                      { type: "code", text: "301" },
                      { type: "text", text: " (" },
                      {
                        type: "link",
                        label: "voir le nettoyage .htaccess",
                        href: "/fr/comprendre-cpanel/domaine-et-prerequis/#nettoyer-htaccess",
                      },
                      { type: "text", text: ")." },
                    ],
                  ],
                },
              ],
            },
            {
              id: "demarrer-et-verifier",
              heading: "5. Redémarrer et vérifier la mise en ligne",
              blocks: [
                {
                  type: "steps",
                  items: [
                    [
                      { type: "text", text: "Dans " },
                      { type: "uiPath", parts: ["Setup Node.js App"] },
                      { type: "text", text: ", cliquez sur " },
                      { type: "uiButton", label: "RESTART" },
                      { type: "text", text: " (LiteSpeed prend 2 à 5 secondes pour recharger le processus)." },
                    ],
                    [
                      { type: "text", text: "Ouvrez " },
                      { type: "code", text: "https://APP_DOMAIN/" },
                      { type: "text", text: " ainsi qu'une route dynamique ou API qui lit la base de données pour prouver que " },
                      { type: "code", text: ".env" },
                      { type: "text", text: " est bien chargé." },
                    ],
                    [
                      { type: "text", text: "En cas d'erreur " },
                      { type: "code", text: "500" },
                      { type: "text", text: ", ouvrez " },
                      { type: "code", text: "/home/CPANEL_USER/nodeapp/stderr.log" },
                      { type: "text", text: " dans File Manager pour lire la trace exacte." },
                    ],
                  ],
                },
                {
                  type: "callout",
                  variant: "tip",
                  title: "Pour les mises à jour suivantes",
                  segments: [
                    {
                      type: "text",
                      text: "Lors d'une mise à jour manuelle ultérieure, ne recréez pas l'application et ne touchez pas à ",
                    },
                    { type: "code", text: ".env" },
                    { type: "text", text: ". Remplacez simplement " },
                    { type: "code", text: ".next/" },
                    { type: "text", text: ", " },
                    { type: "code", text: "public/" },
                    { type: "text", text: ", " },
                    { type: "code", text: "next-server.js" },
                    { type: "text", text: " et " },
                    { type: "code", text: "package.json" },
                    { type: "text", text: ", relancez " },
                    { type: "uiButton", label: "Run NPM Install" },
                    { type: "text", text: " uniquement si " },
                    { type: "code", text: "dependencies" },
                    { type: "text", text: " a changé, puis cliquez sur " },
                    { type: "uiButton", label: "RESTART" },
                    { type: "text", text: "." },
                  ],
                },
              ],
            },
          ],
          related: [
            { moduleSlug: "deploiement-manuel", chapterSlug: "preparer-archive" },
            { moduleSlug: "cicd-github-actions", chapterSlug: "workflow-github-actions" },
          ],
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
