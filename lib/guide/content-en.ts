import type { GuideDocument } from "./types";

export const GUIDE_EN: GuideDocument = {
  locale: "en",
  kicker: "Africa Venture Group — Engineering Guide",
  title: "Deploy Next.js & Node.js on cPanel",
  description:
    "Field-tested documentation for preparing, optimizing, deploying, and automating Africa Venture Group Next.js and Node.js applications on cPanel (CloudLinux / LiteSpeed).",
  modules: [
    {
      slug: "comprendre-cpanel",
      title: "Understand cPanel & CloudLinux",
      description:
        "How shared hosting behaves at AVG, the exact directory layout, and prerequisites before shipping.",
      icon: "server",
      status: "ready",
      chapters: [
        {
          slug: "vue-d-ensemble",
          title: "How the hosting environment works",
          summary:
            "Key differences between Vercel/Docker and cPanel powered by CloudLinux and LiteSpeed.",
          status: "ready",
          intro: [
            [
              {
                type: "text",
                text: "This guide is for Africa Venture Group developers deploying a ",
              },
              { type: "bold", text: "Next.js" },
              { type: "text", text: " or " },
              { type: "bold", text: "Node.js" },
              {
                type: "text",
                text: " application to shared cPanel hosting. It covers preparation, builds, deployment, and configuration; it doesn't cover root server administration.",
              },
            ],
            [
              {
                type: "text",
                text: "On cPanel with CloudLinux and LiteSpeed, your app doesn't run in a persistent Docker container. The server spawns an ",
              },
              { type: "code", text: "lsnode" },
              {
                type: "text",
                text: " process on demand, enforces strict LVE memory and CPU limits, and stops it after 300 seconds of inactivity.",
              },
            ],
          ],
          sections: [
            {
              id: "contraintes-reelles",
              heading: "Real-world environment constraints",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "The following table summarizes the operational constraints to design for from day one:",
                    },
                  ],
                },
                {
                  type: "table",
                  headers: ["Area", "AVG cPanel behavior", "Impact on your app"],
                  rows: [
                    [
                      [{ type: "bold", text: "Lifecycle" }],
                      [{ type: "text", text: "Exits after 300 s idle (cold start on next request)." }],
                      [{ type: "text", text: "Keep startup fast and avoid in-memory background jobs." }],
                    ],
                    [
                      [{ type: "bold", text: "Restarts" }],
                      [
                        { type: "text", text: "Deferred via " },
                        { type: "code", text: "tmp/restart.txt" },
                        { type: "text", text: " or clicking " },
                        { type: "uiButton", label: "RESTART" },
                        { type: "text", text: "." },
                      ],
                      [{ type: "text", text: "Update the timestamp in that file on every deployment." }],
                    ],
                    [
                      [{ type: "bold", text: "Server access" }],
                      [{ type: "text", text: "No SSH; File Manager won't open files over 10 MB." }],
                      [{ type: "text", text: "Deploy over FTPS and rotate " }, { type: "code", text: "stderr.log" }, { type: "text", text: " before it grows large." }],
                    ],
                    [
                      [{ type: "bold", text: "Symlinks" }],
                      [{ type: "text", text: "Pure-FTPd rejects remote symlink creation." }],
                      [{ type: "text", text: "Remove every symlink from your deployment artifact before upload." }],
                    ],
                    [
                      [{ type: "bold", text: "cPanel API in CI" }],
                      [{ type: "text", text: "Port " }, { type: "code", text: "2083" }, { type: "text", text: " is filtered by anti-bot protection from cloud runners." }],
                      [{ type: "text", text: "Automate exclusively over explicit FTPS (port 21)." }],
                    ],
                  ],
                },
              ],
            },
            {
              id: "pare-feu-sortant",
              heading: "Allowed and blocked outbound ports",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Before choosing a database or external service, verify that cPanel allows outbound traffic on its port:",
                    },
                  ],
                },
                {
                  type: "bullets",
                  items: [
                    [
                      { type: "bold", text: "Allowed:" },
                      { type: "text", text: " " },
                      { type: "code", text: "HTTPS (443)" },
                      { type: "text", text: " for external APIs (Cloudinary, Sentry, webhooks), " },
                      { type: "code", text: "SMTP (465/587)" },
                      { type: "text", text: " for email delivery, and " },
                      { type: "code", text: "MySQL (3306)" },
                      { type: "text", text: " locally (" },
                      { type: "code", text: "127.0.0.1" },
                      { type: "text", text: ") or to an authorized host." },
                    ],
                    [
                      { type: "bold", text: "Blocked on some accounts:" },
                      { type: "text", text: " non-standard TCP ports such as " },
                      { type: "code", text: "27017" },
                      { type: "text", text: " (MongoDB Atlas). Blocked connections hang for 30 seconds before returning " },
                      { type: "code", text: "500" },
                      { type: "text", text: "." },
                    ],
                  ],
                },
                {
                  type: "callout",
                  variant: "important",
                  title: "Security rule",
                  segments: [
                    {
                      type: "text",
                      text: "Never commit passwords, tokens, private IPs, or ",
                    },
                    { type: "code", text: ".env" },
                    {
                      type: "text",
                      text: " files to Git. Always use explicit placeholders in examples (",
                    },
                    { type: "code", text: "CPANEL_USER" },
                    { type: "text", text: ", " },
                    { type: "code", text: "DB_PASSWORD" },
                    { type: "text", text: ")." },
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
          title: "CloudLinux Root Layout",
          summary:
            "The exact /home/CPANEL_USER/nodeapp/ structure that runs reliably and the golden rule for node_modules.",
          status: "ready",
          intro: [
            [
              {
                type: "text",
                text: "Most Node.js deployment failures on cPanel come from the wrong directory structure: either leaving ",
              },
              { type: "code", text: ".next/standalone/" },
              { type: "text", text: " inside a subfolder or uploading a local " },
              { type: "code", text: "node_modules" },
              { type: "text", text: " directory." },
            ],
            [
              {
                type: "text",
                text: "The AVG standard places build files directly at the root of the application directory (",
              },
              { type: "code", text: "/home/CPANEL_USER/nodeapp/" },
              { type: "text", text: ")." },
            ],
          ],
          sections: [
            {
              id: "structure-attendue",
              heading: "Expected nodeapp layout",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Keep the following layout inside the root directory configured in ",
                    },
                    { type: "uiPath", parts: ["cPanel", "Setup Node.js App"] },
                    { type: "text", text: ":" },
                  ],
                },
                {
                  type: "tree",
                  title: "/home/CPANEL_USER/nodeapp/",
                  lines: [
                    { path: ".next/", note: "Contents of .next/standalone/.next/ plus .next/static/ (without .next/node_modules)." },
                    { path: "public/", note: "Static assets copied from the repository." },
                    { path: "tmp/restart.txt", note: "UTC timestamp touched to trigger a LiteSpeed restart." },
                    { path: "next-server.js", note: "Renamed from .next/standalone/server.js to avoid collisions." },
                    { path: "server.js", note: "Startup file declared in cPanel: loads .env then requires './next-server.js'." },
                    { path: "package.json", note: "Production-only manifest containing runtime dependencies only." },
                    { path: ".env", note: "Server environment variables (chmod 0600, never committed).", highlight: "secret" },
                    { path: "node_modules -> nodevenv/...", note: "Symlink managed by CloudLinux via Run NPM Install. NEVER upload.", highlight: "generated" },
                    { path: "stderr.log", note: "Runtime error log written by LiteSpeed.", highlight: "generated" },
                  ],
                },
                {
                  type: "callout",
                  variant: "important",
                  title: "Never upload node_modules",
                  segments: [
                    { type: "text", text: "On CloudLinux, " },
                    { type: "code", text: "node_modules" },
                    { type: "text", text: " must remain a symlink pointing to " },
                    { type: "code", text: "/home/CPANEL_USER/nodevenv/nodeapp/22/lib/node_modules" },
                    {
                      type: "text",
                      text: ". Uploading a local folder replaces that link and breaks runtime module resolution.",
                    },
                  ],
                },
              ],
            },
            {
              id: "wrapper-server-js",
              heading: "Role of the server.js wrapper",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    { type: "text", text: "LiteSpeed starts " },
                    { type: "code", text: "server.js" },
                    { type: "text", text: ". This wrapper loads " },
                    { type: "code", text: ".env" },
                    { type: "text", text: " using Node 22's built-in " },
                    { type: "code", text: "process.loadEnvFile" },
                    { type: "text", text: " API (no extra dependency) and then starts " },
                    { type: "code", text: "next-server.js" },
                    { type: "text", text: ":" },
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
                  caption: "Ready-to-copy template available at templates/server.js.",
                },
              ],
            },
            {
              id: "verification-visuelle",
              heading: "Visual landmarks in File Manager",
              blocks: [
                {
                  type: "figure",
                  captureId: "CAPTURE-01",
                  alt: "cPanel File Manager view of /home/CPANEL_USER/nodeapp/ showing root-aligned files and the node_modules symlink.",
                  caption: "Expected directory layout after extraction and running Run NPM Install.",
                  screenTitle: "File Manager — /home/CPANEL_USER/nodeapp/",
                  captureInstructions:
                    "Open File Manager on an active cPanel account, navigate to nodeapp, and show hidden files (.env, .next). Blur the username and cpsess token in the URL.",
                  annotations: [
                    {
                      index: 1,
                      label: ".next, public, and tmp aligned at root",
                      description: "No nested standalone/ folder: everything sits alongside server.js.",
                      tone: "primary",
                    },
                    {
                      index: 2,
                      label: "Symlink badge on node_modules",
                      description: "Created by CloudLinux when you click Run NPM Install.",
                      tone: "accent",
                    },
                    {
                      index: 3,
                      label: "server.js, next-server.js, and package.json",
                      description: "Startup wrapper, renamed Next.js server, and production-only manifest.",
                      tone: "secondary",
                    },
                    {
                      index: 4,
                      label: ".env with 0600 permissions",
                      description: "Visible when hidden dotfiles are enabled.",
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
          title: "Prerequisites, domain, and .htaccess",
          summary:
            "Check Node versions, choose between root domain and subdomain, and clear conflicting legacy redirects.",
          status: "ready",
          intro: [
            [
              {
                type: "text",
                text: "Before preparing your first build, confirm these four prerequisites locally and on the target cPanel account.",
              },
            ],
          ],
          sections: [
            {
              id: "prerequis-techniques",
              heading: "Verify prerequisites",
              blocks: [
                {
                  type: "bullets",
                  items: [
                    [{ type: "bold", text: "Node.js 22 LTS" }, { type: "text", text: " locally and selected in cPanel (required for " }, { type: "code", text: "process.loadEnvFile()" }, { type: "text", text: ")." }],
                    [{ type: "bold", text: "pnpm 9+" }, { type: "text", text: " for reproducible installs using " }, { type: "code", text: "--frozen-lockfile" }, { type: "text", text: "." }],
                    [{ type: "bold", text: "cPanel access" }, { type: "text", text: " to the target account with " }, { type: "uiField", label: "Setup Node.js App" }, { type: "text", text: " enabled." }],
                    [{ type: "bold", text: "Dedicated root folder" }, { type: "text", text: " named " }, { type: "code", text: "nodeapp" }, { type: "text", text: " outside " }, { type: "code", text: "public_html" }, { type: "text", text: "." }],
                  ],
                },
              ],
            },
            {
              id: "domaine-ou-sous-domaine",
              heading: "Choose a root domain or subdomain",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "If the root domain already serves an existing site (for example WordPress in ",
                    },
                    { type: "code", text: "public_html" },
                    {
                      type: "text",
                      text: "), avoid mounting Next.js on the root or a subpath like ",
                    },
                    { type: "code", text: "domain.com/app" },
                    {
                      type: "text",
                      text: ". Create a dedicated subdomain instead (such as ",
                    },
                    { type: "code", text: "form.APP_DOMAIN" },
                    {
                      type: "text",
                      text: ") to isolate routing and ",
                    },
                    { type: "code", text: ".htaccess" },
                    { type: "text", text: " rules." },
                  ],
                },
                {
                  type: "callout",
                  variant: "tip",
                  title: "Apex and www records",
                  segments: [
                    {
                      type: "text",
                      text: "When migrating from an external host, update both the apex ",
                    },
                    { type: "code", text: "A" },
                    { type: "text", text: " record (" },
                    { type: "code", text: "@" },
                    { type: "text", text: ") and the " },
                    { type: "code", text: "www" },
                    {
                      type: "text",
                      text: " record. A stale ",
                    },
                    { type: "code", text: "www" },
                    { type: "text", text: " CNAME breaks half of visitor requests." },
                  ],
                },
              ],
            },
            {
              id: "nettoyer-htaccess",
              heading: "Inspect the existing .htaccess file",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    { type: "text", text: "Before creating the Node.js app, open " },
                    { type: "code", text: "public_html/.htaccess" },
                    { type: "text", text: " and remove legacy " },
                    { type: "code", text: "301" },
                    { type: "text", text: " redirects to another domain or to " },
                    { type: "code", text: "www" },
                    { type: "text", text: ". Keep only the generated " },
                    { type: "code", text: "CLOUDLINUX PASSENGER CONFIGURATION" },
                    { type: "text", text: " block." },
                  ],
                },
                {
                  type: "figure",
                  captureId: "CAPTURE-02",
                  alt: "cPanel Setup Node.js App configuration form showing version, mode, root, URL, and startup file.",
                  caption: "Setup Node.js App screen after creating a Next.js application.",
                  screenTitle: "cPanel — Setup Node.js App",
                  captureInstructions:
                    "Open Software ‣ Setup Node.js App in cPanel and capture the edit form (Node.js version, Application mode, Application root, Application URL, Application startup file). Blur the real domain and cpsess token.",
                  annotations: [
                    {
                      index: 1,
                      label: "Node.js version: 22.x",
                      description: "Required for process.loadEnvFile() and parity with CI builds.",
                      tone: "primary",
                    },
                    {
                      index: 2,
                      label: "Application mode: Production",
                      description: "Enables React/Next.js optimizations and sets NODE_ENV=production.",
                      tone: "secondary",
                    },
                    {
                      index: 3,
                      label: "Application root: nodeapp",
                      description: "Created beside public_html, never inside it.",
                      tone: "primary",
                    },
                    {
                      index: 4,
                      label: "Application startup file: server.js",
                      description: "Lightweight wrapper that loads .env before starting next-server.js.",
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
      title: "Optimize Next.js for cPanel",
      description:
        "Minimal standalone output, mandatory webpack builds, ESM/cookie pitfalls, and lean resource usage.",
      icon: "zap",
      status: "ready",
      chapters: [
        {
          slug: "configuration-et-build",
          title: "Standalone config and webpack builds",
          summary:
            "Minimize RAM and artifact footprint while keeping module resolution reliable on CloudLinux.",
          status: "ready",
          intro: [
            [
              {
                type: "text",
                text: "Deploying a full Next.js repository consumes far more disk and memory than shared hosting allows. Building in ",
              },
              { type: "code", text: "standalone" },
              {
                type: "text",
                text: " mode with webpack ships only what the server actually executes.",
              },
            ],
          ],
          sections: [
            {
              id: "next-config-optimal",
              heading: "Configure next.config.ts for low resource usage",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Use this baseline configuration for any Next.js app targeting cPanel:",
                    },
                  ],
                },
                {
                  type: "code",
                  filename: "next.config.ts",
                  language: "typescript",
                  code: `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Produces a minimal server inside .next/standalone
  output: "standalone",
  compress: true,
  poweredByHeader: false,

  // Avoid Sharp native binary overhead on shared plans
  images: {
    unoptimized: true,
  },

  // Transpile ESM-only packages that fail under LiteSpeed lsnode
  transpilePackages: ["next-mdx-remote"],

  // Keep only true native/binary server packages external
  serverExternalPackages: [],
};

export default nextConfig;`,
                  caption: "Ready-to-copy template available at templates/next.config.cpanel.ts.",
                },
                {
                  type: "bullets",
                  items: [
                    [{ type: "code", text: "output: 'standalone'" }, { type: "text", text: " outputs only the runtime server files." }],
                    [{ type: "code", text: "compress: true" }, { type: "text", text: " and " }, { type: "code", text: "poweredByHeader: false" }, { type: "text", text: " shrink payloads and hide framework headers." }],
                    [{ type: "code", text: "images: { unoptimized: true }" }, { type: "text", text: " avoids Sharp memory spikes on shared LVE quotas." }],
                  ],
                },
              ],
            },
            {
              id: "pourquoi-webpack",
              heading: "Why next build --webpack is mandatory",
              blocks: [
                {
                  type: "callout",
                  variant: "important",
                  title: "Avoid Turbopack for cPanel builds",
                  segments: [
                    {
                      type: "text",
                      text: "Turbopack rewrites external dependencies to hashed names (such as ",
                    },
                    { type: "code", text: "mysql2-d001e7885d96d3bd" },
                    { type: "text", text: ") inside " },
                    { type: "code", text: ".next/node_modules/" },
                    {
                      type: "text",
                      text: ". Because Pure-FTPd rejects those symlinks and they don't exist in ",
                    },
                    { type: "code", text: "nodevenv" },
                    { type: "text", text: ", database routes fail with HTTP " },
                    { type: "code", text: "500" },
                    { type: "text", text: "." },
                  ],
                },
                {
                  type: "paragraph",
                  segments: [
                    { type: "text", text: "Always build with " },
                    { type: "code", text: "--webpack" },
                    { type: "text", text: " and an explicit Node heap ceiling to avoid CI out-of-memory errors:" },
                  ],
                },
                {
                  type: "code",
                  filename: "package.json (excerpt)",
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
              heading: "Trim production package.json",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    { type: "text", text: "Every entry in " },
                    { type: "code", text: "dependencies" },
                    { type: "text", text: " gets installed on cPanel when you click " },
                    { type: "uiButton", label: "Run NPM Install" },
                    { type: "text", text: ". Before packaging:" },
                  ],
                },
                {
                  type: "steps",
                  items: [
                    [{ type: "text", text: "Remove Vercel-only packages (" }, { type: "code", text: "@vercel/analytics" }, { type: "text", text: ", " }, { type: "code", text: "@vercel/speed-insights" }, { type: "text", text: ")." }],
                    [{ type: "text", text: "Drop " }, { type: "code", text: "devDependencies" }, { type: "text", text: " completely from the shipped " }, { type: "code", text: "package.json" }, { type: "text", text: "." }],
                    [{ type: "text", text: "Omit " }, { type: "code", text: "\"type\": \"module\"" }, { type: "text", text: " in the shipped manifest so CommonJS " }, { type: "code", text: "server.js" }, { type: "text", text: " starts cleanly." }],
                    [{ type: "text", text: "Delete " }, { type: "code", text: ".next/node_modules" }, { type: "text", text: " and all symlinks before FTPS upload." }],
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
          title: "ESM, cookies, and dynamic rendering pitfalls",
          summary:
            "Prevent silent 500 errors caused by dynamic ESM imports and ISR routes reading cookies.",
          status: "ready",
          intro: [
            [
              {
                type: "text",
                text: "Two incompatibilities repeatedly surface when a Next.js app works locally or on Vercel but fails on cPanel/LiteSpeed.",
              },
            ],
          ],
          sections: [
            {
              id: "transpile-vs-external",
              heading: "Prefer transpilePackages over serverExternalPackages",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    { type: "text", text: "When an ESM-only package (such as " },
                    { type: "code", text: "next-mdx-remote" },
                    { type: "text", text: ") is listed in " },
                    { type: "code", text: "serverExternalPackages" },
                    { type: "text", text: ", webpack emits a dynamic " },
                    { type: "code", text: "import(\"...\")" },
                    { type: "text", text: " at route load time. Under LiteSpeed " },
                    { type: "code", text: "lsnode" },
                    { type: "text", text: " on Node 22, that call fails with an empty 500 response and this error in " },
                    { type: "code", text: "stderr.log" },
                    { type: "text", text: ":" },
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
                  title: "Verified fix",
                  segments: [
                    { type: "text", text: "Move the package from " },
                    { type: "code", text: "serverExternalPackages" },
                    { type: "text", text: " to " },
                    { type: "code", text: "transpilePackages" },
                    { type: "text", text: " in " },
                    { type: "code", text: "next.config.ts" },
                    { type: "text", text: ". After building, confirm the route bundle no longer contains " },
                    { type: "code", text: "import(\"next-mdx-remote/rsc\")" },
                    { type: "text", text: "." },
                  ],
                },
              ],
            },
            {
              id: "force-dynamic-cookies",
              heading: "Mark routes that read cookies as force-dynamic",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    { type: "text", text: "Never combine " },
                    { type: "code", text: "export const revalidate = 60" },
                    { type: "text", text: " (or " },
                    { type: "code", text: "generateStaticParams()" },
                    { type: "text", text: ") with calls to " },
                    { type: "code", text: "cookies()" },
                    { type: "text", text: ". On cPanel, mixing static caching and session cookies crashes rendering." },
                  ],
                },
                {
                  type: "code",
                  filename: "app/(public)/blog/[slug]/page.tsx",
                  language: "typescript",
                  code: `// Replaces revalidate = 60 and generateStaticParams()
export const dynamic = "force-dynamic";`,
                },
              ],
            },
            {
              id: "attention-nouvelles-dependances",
              heading: "Watch for plugin-injected dependencies",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    { type: "text", text: "Integrations such as " },
                    { type: "code", text: "@sentry/nextjs" },
                    { type: "text", text: " inject runtime imports into every API route at build time. Whenever a new package is added to " },
                    { type: "code", text: "dependencies" },
                    { type: "text", text: ", click " },
                    { type: "uiButton", label: "Run NPM Install" },
                    { type: "text", text: " and then " },
                    { type: "uiButton", label: "RESTART" },
                    { type: "text", text: " in cPanel to prevent " },
                    { type: "code", text: "MODULE_NOT_FOUND" },
                    { type: "text", text: " errors." },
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
          title: "Lean database setup and .env rules",
          summary:
            "Pick a lightweight ORM, cap connection pools, percent-encode DATABASE_URL, and keep one source of truth for env vars.",
          status: "ready",
          intro: [
            [
              { type: "text", text: "Two mistakes cause most database " },
              { type: "code", text: "500" },
              {
                type: "text",
                text: " errors on cPanel: running an ORM that is too heavy for shared memory limits, and duplicating environment variables across ",
              },
              { type: "code", text: ".env" },
              { type: "text", text: " and the CloudLinux UI." },
            ],
          ],
          sections: [
            {
              id: "drizzle-vs-prisma",
              heading: "Prefer Drizzle ORM + mysql2 on shared hosting",
              blocks: [
                {
                  type: "table",
                  headers: ["Criteria", "Prisma ORM", "Drizzle ORM + mysql2 (recommended)"],
                  rows: [
                    [
                      [{ type: "bold", text: "Footprint / binaries" }],
                      [{ type: "text", text: "Heavy native query engine binary." }],
                      [{ type: "text", text: "Pure JavaScript/TypeScript, minimal footprint." }],
                    ],
                    [
                      [{ type: "bold", text: "CloudLinux cold start" }],
                      [{ type: "text", text: "Slower after 300 s idle exit." }],
                      [{ type: "text", text: "Near-instant startup." }],
                    ],
                    [
                      [{ type: "bold", text: "MySQL pooling" }],
                      [{ type: "text", text: "Can exhaust max_user_connections." }],
                      [
                        { type: "text", text: "Explicitly capped with " },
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
    // Keep low: shared MySQL plans cap concurrent connections per user.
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
              heading: "Percent-encode special characters in DATABASE_URL",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "If your MySQL password contains reserved URI characters, percent-encode them once (don't double-encode) before putting the string in ",
                    },
                    { type: "code", text: "DATABASE_URL" },
                    { type: "text", text: ":" },
                  ],
                },
                {
                  type: "table",
                  headers: ["Raw character", "Encoded form", "Reason"],
                  rows: [
                    [[{ type: "code", text: "@" }], [{ type: "code", text: "%40" }], [{ type: "text", text: "Separates credentials from the host." }]],
                    [[{ type: "code", text: "+" }], [{ type: "code", text: "%2B" }], [{ type: "text", text: "Can be parsed as a space." }]],
                    [[{ type: "code", text: "=" }], [{ type: "code", text: "%3D" }], [{ type: "text", text: "Reserved for query parameters." }]],
                    [[{ type: "code", text: "#" }], [{ type: "code", text: "%23" }], [{ type: "text", text: "Truncates the URL as a fragment." }]],
                  ],
                },
              ],
            },
            {
              id: "source-unique-env",
              heading: "Keep one source of truth for environment variables",
              blocks: [
                {
                  type: "callout",
                  variant: "important",
                  title: "Don't duplicate between .env and the cPanel UI",
                  segments: [
                    { type: "text", text: "Variables added in " },
                    { type: "uiPath", parts: ["Setup Node.js App", "Environment variables"] },
                    { type: "text", text: " are saved to " },
                    { type: "code", text: ".cl.selector/node-selector.json" },
                    { type: "text", text: " and injected " },
                    { type: "bold", text: "before" },
                    { type: "text", text: " " },
                    { type: "code", text: "server.js" },
                    { type: "text", text: " runs. Because " },
                    { type: "code", text: "process.loadEnvFile()" },
                    {
                      type: "text",
                      text: " never overwrites already-set variables, a stale or malformed UI value silently overrides ",
                    },
                    { type: "code", text: ".env" },
                    { type: "text", text: "." },
                  ],
                },
                {
                  type: "paragraph",
                  segments: [
                    { type: "text", text: "AVG standard: leave the " },
                    { type: "uiField", label: "Environment variables" },
                    { type: "text", text: " section empty in cPanel and manage every secret exclusively in " },
                    { type: "code", text: "/home/CPANEL_USER/nodeapp/.env" },
                    { type: "text", text: " with permissions " },
                    { type: "code", text: "0600" },
                    { type: "text", text: "." },
                  ],
                },
                {
                  type: "figure",
                  captureId: "CAPTURE-03",
                  alt: "Empty Environment variables section in Setup Node.js App when .env is the single source of truth.",
                  caption: "Recommended state: leave Environment variables empty and rely solely on nodeapp/.env.",
                  screenTitle: "Setup Node.js App — Environment variables section",
                  captureInstructions:
                    "Scroll down in Setup Node.js App to the Environment variables section showing 'NO RESULT FOUND' and the '+ ADD VARIABLE' button. Make sure no secret is visible.",
                  annotations: [
                    {
                      index: 1,
                      label: "Intentionally left empty",
                      description: "Prevents silent overrides from node-selector.json.",
                      tone: "accent",
                    },
                    {
                      index: 2,
                      label: "Single source: nodeapp/.env (0600)",
                      description: "Loaded automatically at startup by server.js via process.loadEnvFile().",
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
      title: "Manual deployment",
      description:
        "Complete step-by-step walkthrough from building on your local PC to starting and verifying the app on cPanel.",
      icon: "upload",
      status: "ready",
      chapters: [
        {
          slug: "preparer-archive",
          title: "Prepare the package on your PC",
          summary:
            "Build locally, assemble the CloudLinux Root Layout folder, and produce a clean .zip without node_modules.",
          status: "ready",
          intro: [
            [
              {
                type: "text",
                text: "This procedure walks you from your local workstation to an archive ready for cPanel. It uses ",
              },
              { type: "bold", text: "Next.js as the primary reference" },
              {
                type: "text",
                text: ", while also showing the exact equivalent for plain Node.js, Express, and Vue.js projects.",
              },
            ],
            [
              { type: "text", text: "Before starting, review the " },
              {
                type: "link",
                label: "expected CloudLinux directory layout",
                href: "/en/comprendre-cpanel/architecture-cloudlinux/#structure-attendue",
              },
              { type: "text", text: " and " },
              {
                type: "link",
                label: "optimized Next.js configuration",
                href: "/en/optimiser-nextjs/configuration-et-build/#next-config-optimal",
              },
              { type: "text", text: "." },
            ],
          ],
          sections: [
            {
              id: "verifier-configuration",
              heading: "1. Verify project configuration before building",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Catching misconfigurations locally avoids wasted upload cycles. Check these four items in your repository:",
                    },
                  ],
                },
                {
                  type: "steps",
                  items: [
                    [
                      { type: "bold", text: "Standalone mode & images:" },
                      { type: "text", text: " confirm " },
                      { type: "code", text: "next.config.ts" },
                      { type: "text", text: " sets " },
                      { type: "code", text: "output: 'standalone'" },
                      { type: "text", text: " and " },
                      { type: "code", text: "images: { unoptimized: true }" },
                      { type: "text", text: " (" },
                      {
                        type: "link",
                        label: "see recommended config",
                        href: "/en/optimiser-nextjs/configuration-et-build/#next-config-optimal",
                      },
                      { type: "text", text: ")." },
                    ],
                    [
                      { type: "bold", text: "ESM packages & dynamic routes:" },
                      { type: "text", text: " confirm no ESM-only package like " },
                      { type: "code", text: "next-mdx-remote" },
                      { type: "text", text: " remains in " },
                      { type: "code", text: "serverExternalPackages" },
                      { type: "text", text: " and any route calling " },
                      { type: "code", text: "cookies()" },
                      { type: "text", text: " exports " },
                      { type: "code", text: "export const dynamic = 'force-dynamic'" },
                      { type: "text", text: " (" },
                      {
                        type: "link",
                        label: "see ESM and rendering pitfalls",
                        href: "/en/optimiser-nextjs/pieges-esm-et-rendu/",
                      },
                      { type: "text", text: ")." },
                    ],
                    [
                      { type: "bold", text: "Outbound database port:" },
                      { type: "text", text: " confirm your database port is reachable from cPanel — local or allowed MySQL, never blocked ports like " },
                      { type: "code", text: "27017" },
                      { type: "text", text: " (" },
                      {
                        type: "link",
                        label: "see allowed outbound ports",
                        href: "/en/comprendre-cpanel/vue-d-ensemble/#pare-feu-sortant",
                      },
                      { type: "text", text: ")." },
                    ],
                    [
                      { type: "bold", text: "Clean dependencies:" },
                      { type: "text", text: " remove Vercel-specific packages (" },
                      { type: "code", text: "@vercel/analytics" },
                      { type: "text", text: ", " },
                      { type: "code", text: "@vercel/speed-insights" },
                      { type: "text", text: ") so shared hosting installs stay lean." },
                    ],
                  ],
                },
              ],
            },
            {
              id: "build-local",
              heading: "2. Build the project on your local PC",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    { type: "text", text: "Inside your Next.js project folder, install locked dependencies and build with " },
                    { type: "code", text: "--webpack" },
                    { type: "text", text: " (" },
                    {
                      type: "link",
                      label: "why Turbopack is avoided",
                      href: "/en/optimiser-nextjs/configuration-et-build/#pourquoi-webpack",
                    },
                    { type: "text", text: "):" },
                  ],
                },
                {
                  type: "code",
                  filename: "Local terminal (Next.js)",
                  language: "bash",
                  code: `pnpm install --frozen-lockfile
NEXT_TELEMETRY_DISABLED=1 pnpm exec next build --webpack`,
                  caption:
                    "If your build requires environment variables, pass placeholder values only (never embed real secrets in client bundles).",
                },
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "For other JavaScript project types, use the matching build command and artifact:",
                    },
                  ],
                },
                {
                  type: "table",
                  headers: ["Project type", "Local build command", "Files to ship into nodeapp/"],
                  rows: [
                    [
                      [{ type: "bold", text: "Next.js (reference)" }],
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
                      [{ type: "bold", text: "Plain Node.js / Express" }],
                      [{ type: "code", text: "pnpm run build" }, { type: "text", text: " (if TypeScript) or none" }],
                      [
                        { type: "text", text: "Compiled code (" },
                        { type: "code", text: "dist/" },
                        { type: "text", text: " or " },
                        { type: "code", text: "src/" },
                        { type: "text", text: "), " },
                        { type: "code", text: "server.js" },
                        { type: "text", text: " listening on " },
                        { type: "code", text: "process.env.PORT" },
                        { type: "text", text: ", " },
                        { type: "code", text: "package.json" },
                      ],
                    ],
                    [
                      [{ type: "bold", text: "Vue.js (static Vite SPA)" }],
                      [{ type: "code", text: "pnpm run build" }, { type: "text", text: " (outputs " }, { type: "code", text: "dist/" }, { type: "text", text: ")" }],
                      [
                        { type: "text", text: "No Node.js needed in production: upload " },
                        { type: "code", text: "dist/*" },
                        { type: "text", text: " straight into " },
                        { type: "code", text: "public_html/" },
                        { type: "text", text: " (0 MB RAM)." },
                      ],
                    ],
                    [
                      [{ type: "bold", text: "Vue / Nuxt SSR" }],
                      [{ type: "code", text: "pnpm run build" }, { type: "text", text: " (outputs " }, { type: "code", text: ".output/" }, { type: "text", text: ")" }],
                      [
                        { type: "code", text: ".output/" },
                        { type: "text", text: ", a " },
                        { type: "code", text: "server.js" },
                        { type: "text", text: " wrapper loading " },
                        { type: "code", text: ".env" },
                        { type: "text", text: " then importing " },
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
              heading: "3. Assemble the deployment folder and create the .zip",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    { type: "text", text: "To match the " },
                    {
                      type: "link",
                      label: "CloudLinux Root Layout",
                      href: "/en/comprendre-cpanel/architecture-cloudlinux/#structure-attendue",
                    },
                    {
                      type: "text",
                      text: ", assemble a clean ",
                    },
                    { type: "code", text: "dist-cpanel/" },
                    {
                      type: "text",
                      text: " folder where ",
                    },
                    { type: "code", text: "server.js" },
                    { type: "text", text: ", " },
                    { type: "code", text: "next-server.js" },
                    { type: "text", text: ", " },
                    { type: "code", text: ".next/" },
                    { type: "text", text: ", and " },
                    { type: "code", text: "package.json" },
                    { type: "text", text: " sit at the top level — without " },
                    { type: "code", text: "node_modules" },
                    { type: "text", text: " or " },
                    { type: "code", text: ".env" },
                    { type: "text", text: ":" },
                  ],
                },
                {
                  type: "code",
                  filename: "Bash (macOS / Linux / Git Bash)",
                  language: "bash",
                  code: `rm -rf dist-cpanel app-cpanel.zip
mkdir -p dist-cpanel/.next dist-cpanel/tmp

# 1. Copy standalone build and static assets at root
cp -r .next/standalone/.next/. dist-cpanel/.next/
cp -r .next/static dist-cpanel/.next/static
rm -rf dist-cpanel/.next/node_modules
find dist-cpanel -type l -delete

if [ -d public ]; then cp -r public dist-cpanel/public; else mkdir -p dist-cpanel/public; fi

# 2. Rename Next.js server and create server.js wrapper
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

# 3. Write production-only package.json (no devDependencies, no type:module)
node -e "const fs=require('fs'),pkg=require('./package.json');fs.writeFileSync('dist-cpanel/package.json',JSON.stringify({name:pkg.name,version:pkg.version||'1.0.0',private:true,scripts:{start:'node server.js'},dependencies:pkg.dependencies||{}},null,2)+'\n');"

# 4. Zip contents (not the parent folder)
(cd dist-cpanel && zip -r ../app-cpanel.zip .)`,
                  caption:
                    "Important: compress the contents of dist-cpanel/ so server.js sits directly at the root of the .zip archive.",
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
              ],
            },
            {
              id: "controler-archive",
              heading: "4. Verify the archive before uploading",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    { type: "text", text: "Confirm these four checks inside " },
                    { type: "code", text: "dist-cpanel/" },
                    { type: "text", text: " before opening cPanel:" },
                  ],
                },
                {
                  type: "bullets",
                  items: [
                    [{ type: "code", text: "server.js" }, { type: "text", text: ", " }, { type: "code", text: "next-server.js" }, { type: "text", text: ", and " }, { type: "code", text: "package.json" }, { type: "text", text: " sit at the top level." }],
                    [{ type: "code", text: ".next/static/" }, { type: "text", text: " is present and " }, { type: "code", text: ".next/node_modules/" }, { type: "text", text: " has been removed." }],
                    [{ type: "text", text: "No " }, { type: "code", text: "node_modules/" }, { type: "text", text: " folder and no " }, { type: "code", text: ".env" }, { type: "text", text: " file exist in the archive." }],
                    [{ type: "text", text: "The generated " }, { type: "code", text: "package.json" }, { type: "text", text: " omits both " }, { type: "code", text: "devDependencies" }, { type: "text", text: " and " }, { type: "code", text: "\"type\": \"module\"" }, { type: "text", text: "." }],
                  ],
                },
                {
                  type: "figure",
                  captureId: "CAPTURE-04",
                  alt: "Local dist-cpanel folder contents ready to be archived into app-cpanel.zip.",
                  caption: "Local dist-cpanel/ directory before compression: lean, root-aligned, and without node_modules.",
                  screenTitle: "Local workstation — dist-cpanel/ contents",
                  captureInstructions:
                    "Show the contents of dist-cpanel/ (with hidden folders visible) displaying .next, public, tmp, next-server.js, server.js, and package.json.",
                  annotations: [
                    {
                      index: 1,
                      label: ".next folder including static/",
                      description: "Without .next/node_modules so CloudLinux resolution stays clean.",
                      tone: "primary",
                    },
                    {
                      index: 2,
                      label: "server.js + next-server.js side by side",
                      description: "cPanel startup wrapper separated from Next.js server output.",
                      tone: "secondary",
                    },
                    {
                      index: 3,
                      label: "Production-only package.json",
                      description: "Contains only runtime dependencies for fast Run NPM Install.",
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
          title: "Create, upload, and start on cPanel",
          summary:
            "The exact cPanel sequence: create the app, upload and extract the .zip, click Run NPM Install, add .env, and restart.",
          status: "ready",
          intro: [
            [
              { type: "text", text: "Once " },
              { type: "code", text: "app-cpanel.zip" },
              {
                type: "text",
                text: " is ready on your workstation, follow the exact order below in cPanel so CloudLinux initializes ",
              },
              { type: "code", text: "nodevenv" },
              { type: "text", text: " and links " },
              { type: "code", text: "node_modules" },
              { type: "text", text: " cleanly." },
            ],
          ],
          sections: [
            {
              id: "creer-dossier-et-app",
              heading: "1. Create the folder and register the Node.js app",
              blocks: [
                {
                  type: "callout",
                  variant: "important",
                  title: "Follow this exact order",
                  segments: [
                    { type: "text", text: "Always create the application in " },
                    { type: "uiPath", parts: ["Setup Node.js App"] },
                    { type: "text", text: " before clicking " },
                    { type: "uiButton", label: "Run NPM Install" },
                    { type: "text", text: ": creation initializes the " },
                    { type: "code", text: "node_modules" },
                    { type: "text", text: " symlink to " },
                    { type: "code", text: "nodevenv" },
                    { type: "text", text: "." },
                  ],
                },
                {
                  type: "steps",
                  items: [
                    [
                      { type: "text", text: "Open " },
                      { type: "uiPath", parts: ["cPanel", "Files", "File Manager"] },
                      { type: "text", text: ", go to " },
                      { type: "code", text: "/home/CPANEL_USER/" },
                      { type: "text", text: ", and create the " },
                      { type: "code", text: "nodeapp" },
                      { type: "text", text: " folder (outside " },
                      { type: "code", text: "public_html" },
                      { type: "text", text: ")." },
                    ],
                    [
                      { type: "text", text: "Open " },
                      { type: "uiPath", parts: ["cPanel", "Software", "Setup Node.js App"] },
                      { type: "text", text: " and click " },
                      { type: "uiButton", label: "+ CREATE APPLICATION" },
                      { type: "text", text: "." },
                    ],
                    [{ type: "text", text: "Fill in the configuration fields:" }],
                  ],
                },
                {
                  type: "table",
                  headers: ["cPanel field", "Value", "Reason"],
                  rows: [
                    [
                      [{ type: "uiField", label: "Node.js version" }],
                      [{ type: "code", text: "22.x" }, { type: "text", text: " (e.g. " }, { type: "code", text: "22.24.0" }, { type: "text", text: ")" }],
                      [{ type: "text", text: "Required for " }, { type: "code", text: "process.loadEnvFile()" }, { type: "text", text: " in " }, { type: "code", text: "server.js" }, { type: "text", text: "." }],
                    ],
                    [
                      [{ type: "uiField", label: "Application mode" }],
                      [{ type: "code", text: "Production" }],
                      [{ type: "text", text: "Sets " }, { type: "code", text: "NODE_ENV=production" }, { type: "text", text: "." }],
                    ],
                    [
                      [{ type: "uiField", label: "Application root" }],
                      [{ type: "code", text: "nodeapp" }],
                      [{ type: "text", text: "Folder created in step 1." }],
                    ],
                    [
                      [{ type: "uiField", label: "Application URL" }],
                      [{ type: "code", text: "APP_DOMAIN" }, { type: "text", text: " or " }, { type: "code", text: "app.APP_DOMAIN" }],
                      [
                        { type: "text", text: "Target domain or subdomain (" },
                        {
                          type: "link",
                          label: "see domain vs subdomain",
                          href: "/en/comprendre-cpanel/domaine-et-prerequis/#domaine-ou-sous-domaine",
                        },
                        { type: "text", text: ")." },
                      ],
                    ],
                    [
                      [{ type: "uiField", label: "Application startup file" }],
                      [{ type: "code", text: "server.js" }],
                      [{ type: "text", text: "Startup wrapper entry point." }],
                    ],
                  ],
                },
                {
                  type: "steps",
                  items: [
                    [
                      { type: "text", text: "Click " },
                      { type: "uiButton", label: "CREATE" },
                      { type: "text", text: " at the top right." },
                    ],
                  ],
                },
                {
                  type: "figure",
                  captureId: "CAPTURE-05",
                  alt: "Filled + CREATE APPLICATION form in cPanel Setup Node.js App.",
                  caption: "Required fields before clicking CREATE.",
                  screenTitle: "Setup Node.js App — Create application",
                  captureInstructions:
                    "Capture the + CREATE APPLICATION form showing Node.js version (22.x), Application mode (Production), Application root (nodeapp), Application URL, and Application startup file (server.js). Blur the real domain and cpsess token.",
                  annotations: [
                    { index: 1, label: "Node.js 22.x", description: "Required for built-in .env loading.", tone: "primary" },
                    { index: 2, label: "Application root: nodeapp", description: "Points to /home/CPANEL_USER/nodeapp.", tone: "secondary" },
                    { index: 3, label: "Startup file: server.js", description: "Matches the wrapper inside your archive.", tone: "accent" },
                  ],
                },
              ],
            },
            {
              id: "uploader-et-extraire",
              heading: "2. Upload and extract app-cpanel.zip into nodeapp",
              blocks: [
                {
                  type: "steps",
                  items: [
                    [{ type: "text", text: "Open " }, { type: "uiPath", parts: ["File Manager", "/home/CPANEL_USER/nodeapp/"] }, { type: "text", text: "." }],
                    [{ type: "text", text: "Click " }, { type: "uiButton", label: "Upload" }, { type: "text", text: " and select " }, { type: "code", text: "app-cpanel.zip" }, { type: "text", text: "." }],
                    [{ type: "text", text: "Right-click " }, { type: "code", text: "app-cpanel.zip" }, { type: "text", text: " and choose " }, { type: "uiButton", label: "Extract" }, { type: "text", text: " into " }, { type: "code", text: "/home/CPANEL_USER/nodeapp" }, { type: "text", text: "." }],
                    [{ type: "text", text: "Delete " }, { type: "code", text: "app-cpanel.zip" }, { type: "text", text: " once extracted." }],
                  ],
                },
                {
                  type: "figure",
                  captureId: "CAPTURE-06",
                  alt: "File Manager Extract dialog targeting /home/CPANEL_USER/nodeapp.",
                  caption: "Extracting app-cpanel.zip directly into /home/CPANEL_USER/nodeapp.",
                  screenTitle: "File Manager — Extract into nodeapp/",
                  captureInstructions:
                    "Capture the Extract modal in File Manager showing the target path /home/CPANEL_USER/nodeapp (blurring the real username and cpsess token).",
                  annotations: [
                    { index: 1, label: "Target path: /home/CPANEL_USER/nodeapp", description: "Extract at the root of nodeapp, not inside a nested subfolder.", tone: "primary" },
                  ],
                },
              ],
            },
            {
              id: "run-npm-install",
              heading: "3. Install server dependencies (Run NPM Install)",
              blocks: [
                {
                  type: "steps",
                  items: [
                    [{ type: "text", text: "Return to " }, { type: "uiPath", parts: ["Setup Node.js App"] }, { type: "text", text: " and edit the application." }],
                    [{ type: "text", text: "Under " }, { type: "uiField", label: "Detected configuration files" }, { type: "text", text: ", verify " }, { type: "code", text: "package.json" }, { type: "text", text: " is listed, then click " }, { type: "uiButton", label: "Run NPM Install" }, { type: "text", text: "." }],
                    [
                      { type: "text", text: "Wait for the green confirmation. CloudLinux creates the " },
                      { type: "code", text: "node_modules" },
                      { type: "text", text: " symlink to " },
                      { type: "code", text: "nodevenv" },
                      { type: "text", text: " (" },
                      {
                        type: "link",
                        label: "why this symlink matters",
                        href: "/en/comprendre-cpanel/architecture-cloudlinux/#structure-attendue",
                      },
                      { type: "text", text: ")." },
                    ],
                  ],
                },
                {
                  type: "figure",
                  captureId: "CAPTURE-07",
                  alt: "Active Run NPM Install button under Detected configuration files in Setup Node.js App.",
                  caption: "cPanel detects package.json and enables Run NPM Install.",
                  screenTitle: "Setup Node.js App — Run NPM Install",
                  captureInstructions:
                    "Capture the Detected configuration files section showing package.json and the clickable Run NPM Install button (without exposing usernames or cpsess tokens).",
                  annotations: [
                    { index: 1, label: "Detected package.json", description: "Production-only dependency list.", tone: "secondary" },
                    { index: 2, label: "Run NPM Install", description: "Installs packages in nodevenv and creates the node_modules symlink.", tone: "accent" },
                  ],
                },
              ],
            },
            {
              id: "env-et-htaccess",
              heading: "4. Create .env (0600) and check .htaccess",
              blocks: [
                {
                  type: "steps",
                  items: [
                    [{ type: "text", text: "In " }, { type: "uiPath", parts: ["File Manager", "Settings"] }, { type: "text", text: ", enable " }, { type: "uiField", label: "Show Hidden Files (dotfiles)" }, { type: "text", text: "." }],
                    [
                      { type: "text", text: "In " },
                      { type: "code", text: "/home/CPANEL_USER/nodeapp/" },
                      { type: "text", text: ", create " },
                      { type: "code", text: ".env" },
                      { type: "text", text: ", paste your production variables (with percent-encoded special chars in " },
                      { type: "code", text: "DATABASE_URL" },
                      { type: "text", text: "), and set permissions to " },
                      { type: "code", text: "0600" },
                      { type: "text", text: " (" },
                      {
                        type: "link",
                        label: "see .env rules",
                        href: "/en/optimiser-nextjs/base-de-donnees-et-env/#source-unique-env",
                      },
                      { type: "text", text: ")." },
                    ],
                    [{ type: "text", text: "Leave the " }, { type: "uiField", label: "Environment variables" }, { type: "text", text: " UI section empty." }],
                    [
                      { type: "text", text: "Check " },
                      { type: "code", text: "public_html/.htaccess" },
                      { type: "text", text: " to remove any legacy " },
                      { type: "code", text: "301" },
                      { type: "text", text: " redirect (" },
                      {
                        type: "link",
                        label: "see .htaccess cleanup",
                        href: "/en/comprendre-cpanel/domaine-et-prerequis/#nettoyer-htaccess",
                      },
                      { type: "text", text: ")." },
                    ],
                  ],
                },
              ],
            },
            {
              id: "demarrer-et-verifier",
              heading: "5. Restart and verify live",
              blocks: [
                {
                  type: "steps",
                  items: [
                    [{ type: "text", text: "In " }, { type: "uiPath", parts: ["Setup Node.js App"] }, { type: "text", text: ", click " }, { type: "uiButton", label: "RESTART" }, { type: "text", text: "." }],
                    [{ type: "text", text: "Open " }, { type: "code", text: "https://APP_DOMAIN/" }, { type: "text", text: " plus an API or dynamic route that queries the database to verify " }, { type: "code", text: ".env" }, { type: "text", text: " is loaded." }],
                    [{ type: "text", text: "If you see a " }, { type: "code", text: "500" }, { type: "text", text: " error, inspect " }, { type: "code", text: "/home/CPANEL_USER/nodeapp/stderr.log" }, { type: "text", text: " in File Manager." }],
                  ],
                },
                {
                  type: "callout",
                  variant: "tip",
                  title: "Subsequent manual updates",
                  segments: [
                    { type: "text", text: "For future updates, never recreate the app or overwrite " },
                    { type: "code", text: ".env" },
                    { type: "text", text: ". Replace " },
                    { type: "code", text: ".next/" },
                    { type: "text", text: ", " },
                    { type: "code", text: "public/" },
                    { type: "text", text: ", " },
                    { type: "code", text: "next-server.js" },
                    { type: "text", text: ", and " },
                    { type: "code", text: "package.json" },
                    { type: "text", text: ", click " },
                    { type: "uiButton", label: "Run NPM Install" },
                    { type: "text", text: " only if " },
                    { type: "code", text: "dependencies" },
                    { type: "text", text: " changed, then click " },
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
        "Automate builds and safe deployments using a chrooted FTP account and the AVG lftp workflow.",
      icon: "git-branch",
      status: "ready",
      chapters: [
        {
          slug: "compte-ftp-dedie",
          title: "Create a chrooted FTPS account and GitHub secrets",
          summary:
            "Why AVG uses explicit FTPS instead of SSH or the cPanel API, how to scope access strictly to nodeapp/, and how to add the 3 GitHub secrets.",
          status: "ready",
          intro: [
            [
              {
                type: "text",
                text: "Once your first manual deployment succeeds (",
              },
              {
                type: "link",
                label: "see Module 3",
                href: "/en/deploiement-manuel/configurer-cpanel/",
              },
              { type: "text", text: "), every " },
              { type: "code", text: "git push" },
              { type: "text", text: " to " },
              { type: "code", text: "main" },
              {
                type: "text",
                text: " can build and ship automatically. This chapter sets up scoped access on cPanel and GitHub.",
              },
            ],
          ],
          sections: [
            {
              id: "pourquoi-ftps",
              heading: "1. Why explicit FTPS (not SSH or the cPanel API)",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Three automation methods are common on cPanel. The table below explains why AVG standardizes on ",
                    },
                    { type: "bold", text: "explicit FTPS (port 21 + TLS)" },
                    { type: "text", text: " (" },
                    {
                      type: "link",
                      label: "see cPanel constraints",
                      href: "/en/comprendre-cpanel/vue-d-ensemble/#contraintes-reelles",
                    },
                    { type: "text", text: "):" },
                  ],
                },
                {
                  type: "table",
                  headers: ["Method", "Status on AVG cPanel", "Technical reason"],
                  rows: [
                    [
                      [{ type: "bold", text: "SSH / rsync / scp" }],
                      [{ type: "text", text: "Unavailable" }],
                      [{ type: "text", text: "Shell access is disabled on shared CloudLinux accounts." }],
                    ],
                    [
                      [{ type: "bold", text: "cPanel API (port 2083)" }],
                      [{ type: "text", text: "Blocked in CI" }],
                      [{ type: "text", text: "GitHub Actions cloud IPs trigger an anti-bot challenge that blocks automated API calls." }],
                    ],
                    [
                      [{ type: "bold", text: "Chrooted FTPS (port 21, TLS)" }],
                      [{ type: "bold", text: "AVG standard" }],
                      [{ type: "text", text: "Works reliably from GitHub Actions, encrypts credentials and transfers, and stays scoped to the app folder." }],
                    ],
                  ],
                },
              ],
            },
            {
              id: "creer-compte-ftp",
              heading: "2. Create the dedicated chrooted FTP account",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    {
                      type: "text",
                      text: "Never store primary cPanel credentials in GitHub Actions. Create a dedicated account locked to the application directory (least privilege):",
                    },
                  ],
                },
                {
                  type: "steps",
                  items: [
                    [{ type: "text", text: "Open " }, { type: "uiPath", parts: ["cPanel", "Files", "FTP Accounts"] }, { type: "text", text: "." }],
                    [{ type: "text", text: "In " }, { type: "uiField", label: "Log In" }, { type: "text", text: ", enter " }, { type: "code", text: "ghadeploy" }, { type: "text", text: " (and select " }, { type: "code", text: "APP_DOMAIN" }, { type: "text", text: ")." }],
                    [{ type: "text", text: "Generate a strong random password (24+ characters) and save it in your password manager." }],
                    [{ type: "text", text: "In " }, { type: "uiField", label: "Directory" }, { type: "text", text: ", replace the prefilled value with exactly " }, { type: "code", text: "nodeapp" }, { type: "text", text: " (absolute path " }, { type: "code", text: "/home/CPANEL_USER/nodeapp" }, { type: "text", text: ")." }],
                    [{ type: "text", text: "Set " }, { type: "uiField", label: "Quota" }, { type: "text", text: " to " }, { type: "code", text: "Unlimited" }, { type: "text", text: " (or at least 1000 MB), then click " }, { type: "uiButton", label: "Create FTP Account" }, { type: "text", text: "." }],
                  ],
                },
                {
                  type: "callout",
                  variant: "important",
                  title: "Verify Directory before saving",
                  segments: [
                    { type: "text", text: "cPanel defaults to " },
                    { type: "code", text: "public_html/ghadeploy" },
                    { type: "text", text: " or " },
                    { type: "code", text: "ghadeploy" },
                    { type: "text", text: ". Always change it to " },
                    { type: "code", text: "nodeapp" },
                    { type: "text", text: " so FTP root " },
                    { type: "code", text: "/" },
                    { type: "text", text: " maps directly to " },
                    { type: "code", text: "/home/CPANEL_USER/nodeapp/" },
                    { type: "text", text: ", keeping " },
                    { type: "code", text: "public_html" },
                    { type: "text", text: " and other sites unreachable." },
                  ],
                },
                {
                  type: "figure",
                  captureId: "CAPTURE-08",
                  alt: "Create FTP Account form scoped to nodeapp in cPanel.",
                  caption: "Dedicated FTP user ghadeploy@APP_DOMAIN locked to /home/CPANEL_USER/nodeapp.",
                  screenTitle: "cPanel — FTP Accounts (Add FTP Account)",
                  captureInstructions:
                    "Open Files ‣ FTP Accounts and capture the form with Log In = ghadeploy, Directory = nodeapp, Quota = Unlimited (mask password, real domain, and cpsess token).",
                  annotations: [
                    { index: 1, label: "Dedicated user: ghadeploy", description: "Separate from the main cPanel login and easy to revoke.", tone: "primary" },
                    { index: 2, label: "Directory: nodeapp", description: "Strict chroot — FTP / points directly to nodeapp/.", tone: "accent" },
                    { index: 3, label: "Quota: Unlimited or >= 1000 MB", description: "Prevents silent failures while mirroring .next/.", tone: "secondary" },
                  ],
                },
              ],
            },
            {
              id: "recuperer-hote-ftps",
              heading: "3. Pick the right FTPS hostname",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    { type: "text", text: "Prefer the " },
                    { type: "bold", text: "direct cPanel server hostname" },
                    { type: "text", text: " (shown in cPanel's right sidebar or under " },
                    { type: "uiButton", label: "Configure FTP Client" },
                    { type: "text", text: ") or account IP rather than " },
                    { type: "code", text: "ftp.APP_DOMAIN" },
                    { type: "text", text: ", which breaks behind proxies or before DNS cutover." },
                  ],
                },
                {
                  type: "callout",
                  variant: "tip",
                  title: "Why verify-certificate is disabled in lftp",
                  segments: [
                    { type: "text", text: "On shared cPanel servers, the FTPS TLS certificate matches the server hostname rather than each tenant domain. Setting " },
                    { type: "code", text: "ssl:verify-certificate no" },
                    { type: "text", text: " prevents SNI rejections while keeping full TLS encryption for credentials and file transfers (" },
                    { type: "code", text: "ftp:ssl-force true" },
                    { type: "text", text: " and " },
                    { type: "code", text: "ftp:ssl-protect-data true" },
                    { type: "text", text: ")." },
                  ],
                },
              ],
            },
            {
              id: "secrets-github",
              heading: "4. Add the 3 repository secrets on GitHub",
              blocks: [
                {
                  type: "steps",
                  items: [
                    [{ type: "text", text: "Open your repository on GitHub and navigate to " }, { type: "uiPath", parts: ["Settings", "Secrets and variables", "Actions"] }, { type: "text", text: "." }],
                    [{ type: "text", text: "Click " }, { type: "uiButton", label: "New repository secret" }, { type: "text", text: " and create these three secrets with no quotes or trailing spaces:" }],
                  ],
                },
                {
                  type: "table",
                  headers: ["Secret name", "Expected format", "Placeholder example"],
                  rows: [
                    [[{ type: "code", text: "CPANEL_FTP_HOST" }], [{ type: "text", text: "cPanel server hostname or account IP" }], [{ type: "code", text: "CPANEL_HOST" }]],
                    [[{ type: "code", text: "CPANEL_FTP_USER" }], [{ type: "text", text: "Full username including domain" }], [{ type: "code", text: "ghadeploy@APP_DOMAIN" }]],
                    [[{ type: "code", text: "CPANEL_FTP_PASS" }], [{ type: "text", text: "Password for the dedicated FTP user" }], [{ type: "code", text: "FTP_PASSWORD" }]],
                  ],
                },
                {
                  type: "figure",
                  captureId: "CAPTURE-09",
                  alt: "GitHub Actions Secrets page showing CPANEL_FTP_HOST, CPANEL_FTP_USER, and CPANEL_FTP_PASS.",
                  caption: "The 3 required GitHub secrets (values remain encrypted and hidden).",
                  screenTitle: "GitHub — Settings ‣ Secrets and variables ‣ Actions",
                  captureInstructions:
                    "Capture the Repository secrets list showing only the names CPANEL_FTP_HOST, CPANEL_FTP_USER, and CPANEL_FTP_PASS.",
                  annotations: [
                    { index: 1, label: "Exact secret names", description: "Case-sensitive and matching templates/deploy-cpanel.yml.", tone: "primary" },
                    { index: 2, label: "No database secrets in GitHub", description: "Production .env stays strictly on cPanel with 0600 permissions.", tone: "accent" },
                  ],
                },
              ],
            },
            {
              id: "prerequis-premiere-fois",
              heading: "5. What the pipeline does NOT do for you",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    { type: "text", text: "Before running GitHub Actions for the first time, complete these one-time cPanel steps (" },
                    { type: "link", label: "see Module 3", href: "/en/deploiement-manuel/configurer-cpanel/" },
                    { type: "text", text: "):" },
                  ],
                },
                {
                  type: "bullets",
                  items: [
                    [{ type: "text", text: "The app exists in " }, { type: "uiField", label: "Setup Node.js App" }, { type: "text", text: " (Node 22, root " }, { type: "code", text: "nodeapp" }, { type: "text", text: ", startup " }, { type: "code", text: "server.js" }, { type: "text", text: ")." }],
                    [{ type: "text", text: "/home/CPANEL_USER/nodeapp/.env exists with " }, { type: "code", text: "0600" }, { type: "text", text: " permissions (never overwritten by CI)." }],
                    [{ type: "uiButton", label: "Run NPM Install" }, { type: "text", text: " has been executed once to create the " }, { type: "code", text: "node_modules" }, { type: "text", text: " symlink." }],
                  ],
                },
              ],
            },
          ],
          related: [
            { moduleSlug: "cicd-github-actions", chapterSlug: "workflow-github-actions" },
            { moduleSlug: "deploiement-manuel", chapterSlug: "configurer-cpanel" },
          ],
        },
        {
          slug: "workflow-github-actions",
          title: "Configure deploy-cpanel.yml",
          summary:
            "Line-by-line guide to the AVG pipeline (webpack build, CloudLinux packaging, lftp FTPS mirror, restart), monorepos, and Run NPM Install rules.",
          status: "ready",
          intro: [
            [
              { type: "text", text: "This chapter breaks down " },
              { type: "code", text: "templates/deploy-cpanel.yml" },
              { type: "text", text: ". Copy it to " },
              { type: "code", text: ".github/workflows/deploy-cpanel.yml" },
              { type: "text", text: " to enable continuous deployment on every push to " },
              { type: "code", text: "main" },
              { type: "text", text: "." },
            ],
          ],
          sections: [
            {
              id: "fichier-workflow-complet",
              heading: "1. Complete ready-to-copy workflow",
              blocks: [
                {
                  type: "code",
                  filename: ".github/workflows/deploy-cpanel.yml",
                  language: "yaml",
                  code: `name: Deploy to cPanel (CloudLinux Root Layout)

on:
  push:
    branches: [main]
  workflow_dispatch:

concurrency:
  group: cpanel-deploy
  cancel-in-progress: true

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v4
        with:
          version: 9.12.1

      - name: Setup Node.js 22
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Build standalone app with webpack
        env:
          NEXT_TELEMETRY_DISABLED: "1"
          NODE_ENV: production
          NODE_OPTIONS: "--max-old-space-size=2048"
          DATABASE_URL: mysql://build:build@127.0.0.1:3306/build
          JWT_SECRET: build-only-placeholder-secret-at-least-32-chars
        run: pnpm exec next build --webpack

      - name: Package CloudLinux root layout (no node_modules)
        run: |
          rm -rf dist
          mkdir -p dist/.next dist/tmp
          cp -r .next/standalone/.next/. dist/.next/
          cp -r .next/static dist/.next/static
          rm -rf dist/.next/node_modules
          find dist -type l -delete
          if [ -d public ]; then cp -r public dist/public; else mkdir -p dist/public; fi
          cp .next/standalone/server.js dist/next-server.js
          date -u +%Y-%m-%dT%H:%M:%SZ > dist/tmp/restart.txt
          node -e "const fs=require('fs'),pkg=require('./package.json');fs.writeFileSync('dist/package.json',JSON.stringify({name:pkg.name,version:pkg.version||'1.0.0',private:true,scripts:{start:'node server.js'},dependencies:pkg.dependencies||{}},null,2)+'\n');"
          cat > dist/server.js <<'EOF'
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

      - name: Deploy via FTPS and restart Passenger
        env:
          CPANEL_FTP_HOST: \${{ secrets.CPANEL_FTP_HOST }}
          CPANEL_FTP_USER: \${{ secrets.CPANEL_FTP_USER }}
          CPANEL_FTP_PASS: \${{ secrets.CPANEL_FTP_PASS }}
        run: |
          set -euo pipefail
          sudo apt-get update -qq && sudo apt-get install -y -qq lftp
          lftp -u "$CPANEL_FTP_USER","$CPANEL_FTP_PASS" "$CPANEL_FTP_HOST" <<'LFTP_EOF'
          set cmd:fail-exit true
          set ftp:ssl-force true
          set ftp:ssl-protect-data true
          set ssl:verify-certificate no
          set net:max-retries 3
          set net:timeout 30
          mkdir -p -f /.next /public /tmp
          mirror --reverse --dereference --delete --parallel=6 --only-newer dist/.next /.next
          mirror --reverse --dereference --delete --parallel=6 --only-newer dist/public /public
          put dist/next-server.js -o /next-server.js
          put dist/server.js -o /server.js
          put dist/package.json -o /package.json
          put dist/tmp/restart.txt -o /tmp/restart.txt
          bye
          LFTP_EOF
          echo "FTPS deploy complete!"`,
                },
              ],
            },
            {
              id: "anatomie-pipeline",
              heading: "2. What each step does (and why)",
              blocks: [
                {
                  type: "table",
                  headers: ["Block / Option", "Exact role", "Pitfall prevented"],
                  rows: [
                    [
                      [{ type: "code", text: "concurrency" }],
                      [{ type: "text", text: "Cancels an older run when a newer push arrives." }],
                      [{ type: "text", text: "Prevents concurrent " }, { type: "code", text: "lftp" }, { type: "text", text: " sessions from corrupting " }, { type: "code", text: ".next/" }, { type: "text", text: "." }],
                    ],
                    [
                      [{ type: "code", text: "workflow_dispatch" }],
                      [{ type: "text", text: "Adds a manual trigger button in the Actions tab." }],
                      [{ type: "text", text: "Allows redeploying without an empty commit." }],
                    ],
                    [
                      [{ type: "text", text: "Dummy " }, { type: "code", text: "DATABASE_URL" }],
                      [{ type: "text", text: "Satisfies compile-time checks during build." }],
                      [{ type: "text", text: "No real secrets inside workflow YAML or CI logs." }],
                    ],
                    [
                      [{ type: "code", text: "find dist -type l -delete" }],
                      [{ type: "text", text: "Strips every symlink inside " }, { type: "code", text: "dist/" }, { type: "text", text: "." }],
                      [{ type: "text", text: "Pure-FTPd rejects remote symlinks and aborts uploads." }],
                    ],
                    [
                      [{ type: "code", text: "set cmd:fail-exit true" }],
                      [{ type: "text", text: "Fails the job on the first FTPS error." }],
                      [{ type: "text", text: "Avoids false green runs after partial transfers." }],
                    ],
                    [
                      [{ type: "code", text: "mirror --reverse --delete --parallel=6 --only-newer" }],
                      [{ type: "text", text: "Uploads 6 files in parallel, transfers only changed files, and prunes stale chunks." }],
                      [{ type: "text", text: "Fast deploys without stale files piling up in " }, { type: "code", text: ".next/" }, { type: "text", text: "." }],
                    ],
                    [
                      [{ type: "code", text: "put dist/tmp/restart.txt" }],
                      [{ type: "text", text: "Updates " }, { type: "code", text: "tmp/restart.txt" }, { type: "text", text: " as the very last operation." }],
                      [{ type: "text", text: "LiteSpeed restarts only after all new files are in place." }],
                    ],
                  ],
                },
                {
                  type: "callout",
                  variant: "tip",
                  title: "Sensitive files are never overwritten",
                  segments: [
                    { type: "text", text: "The " },
                    { type: "code", text: "lftp" },
                    { type: "text", text: " script only touches " },
                    { type: "code", text: "/.next" },
                    { type: "text", text: ", " },
                    { type: "code", text: "/public" },
                    { type: "text", text: ", " },
                    { type: "code", text: "/next-server.js" },
                    { type: "text", text: ", " },
                    { type: "code", text: "/server.js" },
                    { type: "text", text: ", " },
                    { type: "code", text: "/package.json" },
                    { type: "text", text: ", and " },
                    { type: "code", text: "/tmp/restart.txt" },
                    { type: "text", text: ". It never modifies " },
                    { type: "code", text: "/.env" },
                    { type: "text", text: ", " },
                    { type: "code", text: "/node_modules" },
                    { type: "text", text: ", or " },
                    { type: "code", text: "/stderr.log" },
                    { type: "text", text: "." },
                  ],
                },
              ],
            },
            {
              id: "cas-monorepo",
              heading: "3. Adapt for a monorepo (frontend/ subfolder)",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    { type: "text", text: "If your Next.js app lives inside a subfolder like " },
                    { type: "code", text: "frontend/" },
                    { type: "text", text: ", add these lines at the top of the job:" },
                  ],
                },
                {
                  type: "code",
                  filename: ".github/workflows/deploy-cpanel.yml (monorepo excerpt)",
                  language: "yaml",
                  code: `jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: ./frontend
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 9.12.1
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
          cache-dependency-path: ./frontend/pnpm-lock.yaml`,
                },
              ],
            },
            {
              id: "quand-run-npm-install",
              heading: "4. When to click Run NPM Install manually",
              blocks: [
                {
                  type: "table",
                  headers: ["Change type", "Required action in cPanel after green run"],
                  rows: [
                    [
                      [{ type: "text", text: "React code, pages, styles, API routes, " }, { type: "code", text: "public/" }],
                      [{ type: "bold", text: "None" }, { type: "text", text: " — 100% automatic (" }, { type: "code", text: "tmp/restart.txt" }, { type: "text", text: " triggers restart)." }],
                    ],
                    [
                      [{ type: "text", text: "New or upgraded package in " }, { type: "code", text: "dependencies" }],
                      [{ type: "text", text: "Click " }, { type: "uiButton", label: "Run NPM Install" }, { type: "text", text: " then " }, { type: "uiButton", label: "RESTART" }, { type: "text", text: "." }],
                    ],
                    [
                      [{ type: "text", text: "Build-time plugin (e.g. " }, { type: "code", text: "@sentry/nextjs" }, { type: "text", text: ")" }],
                      [{ type: "text", text: "Click " }, { type: "uiButton", label: "Run NPM Install" }, { type: "text", text: " then " }, { type: "uiButton", label: "RESTART" }, { type: "text", text: " (" }, { type: "link", label: "see MODULE_NOT_FOUND pitfall", href: "/en/optimiser-nextjs/pieges-esm-et-rendu/#attention-nouvelles-dependances" }, { type: "text", text: ")." }],
                    ],
                    [
                      [{ type: "text", text: "Environment variable change in " }, { type: "code", text: ".env" }],
                      [{ type: "text", text: "Edit " }, { type: "code", text: ".env" }, { type: "text", text: " in File Manager then click " }, { type: "uiButton", label: "RESTART" }, { type: "text", text: "." }],
                    ],
                  ],
                },
              ],
            },
            {
              id: "verifier-pipeline",
              heading: "5. Run and troubleshoot your first CI/CD deploy",
              blocks: [
                {
                  type: "steps",
                  items: [
                    [{ type: "text", text: "Push " }, { type: "code", text: ".github/workflows/deploy-cpanel.yml" }, { type: "text", text: " to " }, { type: "code", text: "main" }, { type: "text", text: " (or trigger " }, { type: "uiPath", parts: ["Actions", "Deploy to cPanel", "Run workflow"] }, { type: "text", text: ")." }],
                    [{ type: "text", text: "Confirm every step turns green and the log ends with " }, { type: "code", text: "FTPS deploy complete!" }, { type: "text", text: "." }],
                    [{ type: "text", text: "Open " }, { type: "code", text: "https://APP_DOMAIN/" }, { type: "text", text: " and test a dynamic DB-backed endpoint." }],
                  ],
                },
                {
                  type: "table",
                  headers: ["Error in GitHub Actions log", "Cause", "Fix"],
                  rows: [
                    [
                      [{ type: "code", text: "530 Login authentication failed" }],
                      [{ type: "text", text: "Wrong FTP username or password." }],
                      [{ type: "text", text: "Ensure " }, { type: "code", text: "CPANEL_FTP_USER" }, { type: "text", text: " includes " }, { type: "code", text: "@APP_DOMAIN" }, { type: "text", text: "." }],
                    ],
                    [
                      [{ type: "code", text: "lftp: mirror --delete" }, { type: "text", text: " fails on stale dir" }],
                      [{ type: "text", text: "Legacy " }, { type: "code", text: ".next/" }, { type: "text", text: " files from an older manual or Turbopack build." }],
                      [{ type: "text", text: "Delete " }, { type: "code", text: ".next/" }, { type: "text", text: " once in File Manager and re-run the workflow." }],
                    ],
                    [
                      [{ type: "code", text: "MODULE_NOT_FOUND" }, { type: "text", text: " after green run" }],
                      [{ type: "text", text: "New dependency in " }, { type: "code", text: "package.json" }, { type: "text", text: " missing from " }, { type: "code", text: "nodevenv" }, { type: "text", text: "." }],
                      [{ type: "text", text: "Click " }, { type: "uiButton", label: "Run NPM Install" }, { type: "text", text: " then " }, { type: "uiButton", label: "RESTART" }, { type: "text", text: " in cPanel." }],
                    ],
                  ],
                },
                {
                  type: "figure",
                  captureId: "CAPTURE-10",
                  alt: "Successful Deploy to cPanel (CloudLinux Root Layout) workflow run in GitHub Actions.",
                  caption: "Green GitHub Actions run: webpack build, packaging without node_modules, and FTPS sync.",
                  screenTitle: "GitHub Actions — Successful run",
                  captureInstructions:
                    "Open the Actions tab of a deployed AVG repo and capture the expanded build-and-deploy job showing all green checkmarks.",
                  annotations: [
                    { index: 1, label: "Build standalone app with webpack", description: "Produces a lean CloudLinux-ready artifact.", tone: "primary" },
                    { index: 2, label: "Package CloudLinux root layout", description: "Strips .next/node_modules and symlinks, writes server.js and restart.txt.", tone: "secondary" },
                    { index: 3, label: "Deploy via FTPS and restart Passenger", description: "Encrypted lftp sync and automatic restart.", tone: "accent" },
                  ],
                },
              ],
            },
          ],
          related: [
            { moduleSlug: "cicd-github-actions", chapterSlug: "compte-ftp-dedie" },
            { moduleSlug: "optimiser-nextjs", chapterSlug: "configuration-et-build" },
            { moduleSlug: "depannage-et-nodejs", chapterSlug: "playbook-erreurs" },
          ],
        },
      ],
    },
    {
      slug: "depannage-et-nodejs",
      title: "Generic Node.js & Troubleshooting",
      description:
        "Real errors observed on AVG cPanel hosting and adaptation rules for Express, Fastify, or NestJS.",
      icon: "wrench",
      status: "ready",
      chapters: [
        {
          slug: "playbook-erreurs",
          title: "Real AVG error playbook",
          summary:
            "Only real, verified incidents observed at AVG: exact symptom, root cause, and proven fix.",
          status: "ready",
          intro: [
            [
              { type: "text", text: "This playbook contains " },
              { type: "bold", text: "no invented errors" },
              {
                type: "text",
                text: ": every entry comes from a real incident diagnosed and fixed on AVG's cPanel (CloudLinux / LiteSpeed) hosting. Add new verified cases via Pull Request as the team encounters them.",
              },
            ],
          ],
          sections: [
            {
              id: "erreurs-bdd-et-env",
              heading: "1. Database and environment variables",
              blocks: [
                {
                  type: "table",
                  headers: ["Observed symptom", "Verified cause", "Fix"],
                  rows: [
                    [
                      [{ type: "code", text: "ER_TOO_LONG_IDENT" }, { type: "text", text: " on every SQL query, and edits to " }, { type: "code", text: ".env" }, { type: "text", text: " have no effect" }],
                      [{ type: "code", text: "DATABASE_URL" }, { type: "text", text: " was corrupted (pasted inside itself) in the CloudLinux UI (" }, { type: "code", text: ".cl.selector/node-selector.json" }, { type: "text", text: "). Passenger injects it before " }, { type: "code", text: "server.js" }, { type: "text", text: ", so " }, { type: "code", text: "process.loadEnvFile()" }, { type: "text", text: " never overwrites it." }],
                      [{ type: "text", text: "Clear " }, { type: "uiField", label: "Environment variables" }, { type: "text", text: " in the cPanel UI, keep " }, { type: "code", text: "nodeapp/.env" }, { type: "text", text: " (" }, { type: "code", text: "0600" }, { type: "text", text: ") as the single source of truth, and click " }, { type: "uiButton", label: "RESTART" }, { type: "text", text: " (" }, { type: "link", label: "see single source rule", href: "/en/optimiser-nextjs/base-de-donnees-et-env/#source-unique-env" }, { type: "text", text: ")." }],
                    ],
                    [
                      [{ type: "text", text: "MySQL auth fails even though the password is right" }],
                      [{ type: "text", text: "Unencoded URI characters (" }, { type: "code", text: "@" }, { type: "text", text: ", " }, { type: "code", text: "+" }, { type: "text", text: ", " }, { type: "code", text: "=" }, { type: "text", text: ", " }, { type: "code", text: "#" }, { type: "text", text: ") in " }, { type: "code", text: "DATABASE_URL" }, { type: "text", text: ", or accidental double-encoding (" }, { type: "code", text: "%2540" }, { type: "text", text: ")." }],
                      [{ type: "text", text: "Percent-encode the password exactly once (" }, { type: "code", text: "@" }, { type: "text", text: "→" }, { type: "code", text: "%40" }, { type: "text", text: ", " }, { type: "code", text: "+" }, { type: "text", text: "→" }, { type: "code", text: "%2B" }, { type: "text", text: ", " }, { type: "code", text: "=" }, { type: "text", text: "→" }, { type: "code", text: "%3D" }, { type: "text", text: ", " }, { type: "code", text: "#" }, { type: "text", text: "→" }, { type: "code", text: "%23" }, { type: "text", text: ")." }],
                    ],
                    [
                      [{ type: "text", text: "API hangs ~30 s then returns " }, { type: "code", text: "HTTP 500" }, { type: "text", text: " on an external DB" }],
                      [{ type: "text", text: "cPanel outbound firewall blocks non-standard TCP ports (verified on port " }, { type: "code", text: "27017" }, { type: "text", text: " to MongoDB Atlas while TLS 1.3 handshake succeeded externally)." }],
                      [{ type: "text", text: "Request outbound port access from host support, use local MySQL (" }, { type: "code", text: "3306" }, { type: "text", text: "), or host the app on a Docker VPS." }],
                    ],
                  ],
                },
              ],
            },
            {
              id: "erreurs-build-nextjs",
              heading: "2. Next.js build and LiteSpeed runtime",
              blocks: [
                {
                  type: "table",
                  headers: ["Observed symptom", "Verified cause", "Fix"],
                  rows: [
                    [
                      [{ type: "code", text: "Error: open EEXIST" }, { type: "text", text: " (" }, { type: "code", text: "errno: -17" }, { type: "text", text: ") and empty " }, { type: "code", text: "500" }, { type: "text", text: " on dynamic routes (even nonexistent slugs)" }],
                      [{ type: "text", text: "An ESM-only package (" }, { type: "code", text: "next-mdx-remote" }, { type: "text", text: ") in " }, { type: "code", text: "serverExternalPackages" }, { type: "text", text: " caused webpack to emit a dynamic " }, { type: "code", text: "import(\"next-mdx-remote/rsc\")" }, { type: "text", text: " that crashes under LiteSpeed " }, { type: "code", text: "lsnode" }, { type: "text", text: " + Node 22." }],
                      [{ type: "text", text: "Move it to " }, { type: "code", text: "transpilePackages" }, { type: "text", text: " in " }, { type: "code", text: "next.config.ts" }, { type: "text", text: " and confirm no dynamic " }, { type: "code", text: "import(...)" }, { type: "text", text: " remains in the compiled chunk (" }, { type: "link", label: "see details", href: "/en/optimiser-nextjs/pieges-esm-et-rendu/#transpile-vs-external" }, { type: "text", text: ")." }],
                    ],
                    [
                      [{ type: "text", text: "Crash / " }, { type: "code", text: "HTTP 500" }, { type: "text", text: " on a route combining " }, { type: "code", text: "revalidate" }, { type: "text", text: " and sessions" }],
                      [{ type: "text", text: "Mixing " }, { type: "code", text: "export const revalidate = 60" }, { type: "text", text: " / " }, { type: "code", text: "generateStaticParams()" }, { type: "text", text: " with " }, { type: "code", text: "cookies()" }, { type: "text", text: " in the same route." }],
                      [{ type: "text", text: "Replace with " }, { type: "code", text: "export const dynamic = \"force-dynamic\"" }, { type: "text", text: " (" }, { type: "link", label: "see details", href: "/en/optimiser-nextjs/pieges-esm-et-rendu/#force-dynamic-cookies" }, { type: "text", text: ")." }],
                    ],
                    [
                      [{ type: "code", text: "HTTP 500" }, { type: "text", text: " on DB routes referencing hashed packages (e.g. " }, { type: "code", text: "mysql2-d001e7885d96d3bd" }, { type: "text", text: ")" }],
                      [{ type: "text", text: "Built with Turbopack instead of webpack: Turbopack creates hashed symlinks in " }, { type: "code", text: ".next/node_modules/" }, { type: "text", text: " missing from " }, { type: "code", text: "nodevenv" }, { type: "text", text: "." }],
                      [{ type: "text", text: "Always build with " }, { type: "code", text: "next build --webpack" }, { type: "text", text: " and remove " }, { type: "code", text: ".next/node_modules" }, { type: "text", text: " before upload (" }, { type: "link", label: "see why", href: "/en/optimiser-nextjs/configuration-et-build/#pourquoi-webpack" }, { type: "text", text: ")." }],
                    ],
                    [
                      [{ type: "code", text: "MODULE_NOT_FOUND" }, { type: "text", text: " after a green CI/CD deploy (e.g. " }, { type: "code", text: "@sentry/nextjs/orchestrion-runtime/register" }, { type: "text", text: ")" }],
                      [{ type: "text", text: "New dependency added to " }, { type: "code", text: "package.json" }, { type: "text", text: " but not yet installed in " }, { type: "code", text: "nodevenv" }, { type: "text", text: "." }],
                      [{ type: "text", text: "Open " }, { type: "uiPath", parts: ["Setup Node.js App"] }, { type: "text", text: ", click " }, { type: "uiButton", label: "Run NPM Install" }, { type: "text", text: ", then " }, { type: "uiButton", label: "RESTART" }, { type: "text", text: "." }],
                    ],
                  ],
                },
              ],
            },
            {
              id: "erreurs-ftps-dns-htaccess",
              heading: "3. FTPS deployment, DNS, and .htaccess",
              blocks: [
                {
                  type: "table",
                  headers: ["Observed symptom", "Verified cause", "Fix"],
                  rows: [
                    [
                      [{ type: "text", text: "SSH denied even after importing and authorizing keys in cPanel" }],
                      [{ type: "text", text: "SSH access is disabled on shared hosting accounts." }],
                      [{ type: "text", text: "Use explicit FTPS (port 21) via GitHub Actions (" }, { type: "link", label: "see Module 4", href: "/en/cicd-github-actions/compte-ftp-dedie/" }, { type: "text", text: ")." }],
                    ],
                    [
                      [{ type: "text", text: "cPanel API (" }, { type: "code", text: ":2083" }, { type: "text", text: ") blocked from GitHub Actions" }],
                      [{ type: "text", text: "Anti-bot filtering intercepts automated requests from cloud runner IPs." }],
                      [{ type: "text", text: "Deploy strictly over chrooted FTPS to " }, { type: "code", text: "nodeapp/" }, { type: "text", text: "." }],
                    ],
                    [
                      [{ type: "code", text: "SITE SYMLINK" }, { type: "text", text: " rejected or " }, { type: "code", text: "lftp mirror --delete" }, { type: "text", text: " fails" }],
                      [{ type: "text", text: "Pure-FTPd forbids remote symlinks, or stale " }, { type: "code", text: ".next/" }, { type: "text", text: " files collide with new builds." }],
                      [{ type: "text", text: "Exclude " }, { type: "code", text: "node_modules" }, { type: "text", text: ", run " }, { type: "code", text: "find dist -type l -delete" }, { type: "text", text: ", and delete stale " }, { type: "code", text: ".next/" }, { type: "text", text: " once if needed." }],
                    ],
                    [
                      [{ type: "text", text: "Apex works but " }, { type: "code", text: "www" }, { type: "text", text: " hits the old host (e.g. " }, { type: "code", text: "HTTP 402" }, { type: "text", text: ") or an unexpected " }, { type: "code", text: "301" }],
                      [{ type: "text", text: "Stale " }, { type: "code", text: "www" }, { type: "text", text: " CNAME still pointing to the old host, or legacy " }, { type: "code", text: "301" }, { type: "text", text: " rule in " }, { type: "code", text: "public_html/.htaccess" }, { type: "text", text: "." }],
                      [{ type: "text", text: "Update both " }, { type: "code", text: "@" }, { type: "text", text: " and " }, { type: "code", text: "www" }, { type: "text", text: " " }, { type: "code", text: "A" }, { type: "text", text: " records, and remove legacy redirects while preserving " }, { type: "code", text: "CLOUDLINUX PASSENGER CONFIGURATION" }, { type: "text", text: "." }],
                    ],
                  ],
                },
              ],
            },
            {
              id: "erreur-stderr-10mo",
              heading: "4. Read a stderr.log larger than 10 MB",
              blocks: [
                {
                  type: "paragraph",
                  segments: [
                    { type: "text", text: "cPanel " },
                    { type: "uiField", label: "File Manager" },
                    { type: "text", text: " refuses to open files over 10 MB. When " },
                    { type: "code", text: "stderr.log" },
                    { type: "text", text: " grows too big (observed at 16.9 MB), rotate it to inspect the fresh trace:" },
                  ],
                },
                {
                  type: "steps",
                  items: [
                    [{ type: "text", text: "In " }, { type: "uiPath", parts: ["File Manager", "/home/CPANEL_USER/nodeapp/"] }, { type: "text", text: ", rename " }, { type: "code", text: "stderr.log" }, { type: "text", text: " to " }, { type: "code", text: "stderr.log.old" }, { type: "text", text: "." }],
                    [{ type: "text", text: "Click " }, { type: "uiButton", label: "RESTART" }, { type: "text", text: " (or touch " }, { type: "code", text: "tmp/restart.txt" }, { type: "text", text: ") so LiteSpeed opens a fresh " }, { type: "code", text: "stderr.log" }, { type: "text", text: "." }],
                    [{ type: "text", text: "Reproduce the failing request once." }],
                    [{ type: "text", text: "Open the new small " }, { type: "code", text: "stderr.log" }, { type: "text", text: " to read the exact stack trace." }],
                    [{ type: "text", text: "Delete " }, { type: "code", text: "stderr.log.old" }, { type: "text", text: " to free disk quota." }],
                  ],
                },
              ],
            },
          ],
          related: [
            { moduleSlug: "optimiser-nextjs", chapterSlug: "pieges-esm-et-rendu" },
            { moduleSlug: "cicd-github-actions", chapterSlug: "workflow-github-actions" },
          ],
        },
        {
          slug: "express-fastify-nestjs",
          title: "Adapt Express, Fastify, or NestJS",
          summary:
            "General CloudLinux rules verified for Node.js backends without Next.js.",
          status: "ready",
          intro: [
            [
              { type: "text", text: "The CloudLinux / LiteSpeed rules from " },
              { type: "link", label: "Module 1", href: "/en/comprendre-cpanel/vue-d-ensemble/" },
              { type: "text", text: " apply equally to plain Node.js backends (Express, Fastify, NestJS). Only the build step differs from Next.js." },
            ],
          ],
          sections: [
            {
              id: "regles-communes-nodejs",
              heading: "1. Common CloudLinux rules",
              blocks: [
                {
                  type: "bullets",
                  items: [
                    [{ type: "bold", text: "Bind " }, { type: "code", text: "process.env.PORT" }, { type: "text", text: ":" }, { type: "text", text: " never hardcode a fixed port like " }, { type: "code", text: "3000" }, { type: "text", text: " without reading " }, { type: "code", text: "process.env.PORT" }, { type: "text", text: "." }],
                    [{ type: "bold", text: "Load " }, { type: "code", text: ".env" }, { type: "text", text: " in " }, { type: "code", text: "server.js" }, { type: "text", text: ":" }, { type: "text", text: " reuse the Node 22 wrapper (" }, { type: "code", text: "process.loadEnvFile()" }, { type: "text", text: ") and leave " }, { type: "uiField", label: "Environment variables" }, { type: "text", text: " empty in the UI." }],
                    [{ type: "bold", text: "Build locally / in CI:" }, { type: "text", text: " ship compiled output (" }, { type: "code", text: "dist/" }, { type: "text", text: ") and a production-only " }, { type: "code", text: "package.json" }, { type: "text", text: "." }],
                    [{ type: "bold", text: "Never upload " }, { type: "code", text: "node_modules" }, { type: "text", text: ":" }, { type: "text", text: " click " }, { type: "uiButton", label: "Run NPM Install" }, { type: "text", text: " in cPanel to keep the " }, { type: "code", text: "nodevenv" }, { type: "text", text: " symlink." }],
                  ],
                },
                {
                  type: "code",
                  filename: "server.js (generic Express / NestJS / Fastify template)",
                  language: "javascript",
                  code: `'use strict';

const fs = require('node:fs');
const path = require('node:path');

const envPath = path.join(__dirname, '.env');
if (typeof process.loadEnvFile === 'function' && fs.existsSync(envPath)) {
  process.loadEnvFile(envPath);
}

process.env.NODE_ENV = process.env.NODE_ENV || 'production';

// Replace with your compiled entry point (e.g. ./dist/main.js for NestJS)
require('./dist/index.js');`,
                },
              ],
            },
            {
              id: "perimetre-verifie",
              heading: "2. Open for field additions",
              blocks: [
                {
                  type: "callout",
                  variant: "note",
                  title: "Verified scope",
                  segments: [
                    {
                      type: "text",
                      text: "Migrations documented so far at AVG are primarily Next.js. No Fastify- or NestJS-specific cPanel incident is recorded yet — add verified edge cases here as soon as one is deployed.",
                    },
                  ],
                },
              ],
            },
          ],
          related: [
            { moduleSlug: "depannage-et-nodejs", chapterSlug: "playbook-erreurs" },
            { moduleSlug: "deploiement-manuel", chapterSlug: "preparer-archive" },
          ],
        },
      ],
    },
    {
      slug: "surveillance-et-logs",
      title: "Monitoring & Logs",
      description:
        "Phase 2: HTTP health checks, uptime/SSL alerts, and centralized server error logs.",
      icon: "activity",
      status: "coming-soon",
      chapters: [
        {
          slug: "health-checks-et-logs",
          title: "Health checks and centralized logging",
          summary: "External uptime monitoring and stderr log forwarding with minimal RAM overhead.",
          status: "draft",
          intro: [
            [{ type: "text", text: "This module will be completed alongside the AVG telemetry rollout." }],
          ],
          sections: [],
        },
      ],
    },
  ],
};
