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
        "Illustrated step-by-step walkthrough to package, upload, install, and start your app manually.",
      icon: "upload",
      status: "coming-soon",
      chapters: [
        {
          slug: "preparer-archive",
          title: "Prepare the standalone archive",
          summary: "Build and clean the archive without node_modules or symlinks.",
          status: "draft",
          intro: [
            [{ type: "text", text: "Planned for the next iteration after Modules 1 and 2 are reviewed and screenshots are added." }],
          ],
          sections: [],
        },
        {
          slug: "configurer-cpanel",
          title: "Create, install, and start on cPanel",
          summary: "Configure Setup Node.js App, run Run NPM Install, and check logs.",
          status: "draft",
          intro: [
            [{ type: "text", text: "This chapter will include annotated screenshots of the cPanel interface." }],
          ],
          sections: [],
        },
      ],
    },
    {
      slug: "cicd-github-actions",
      title: "CI/CD GitHub Actions & FTPS",
      description:
        "Automate builds and safe deployments using a chrooted FTP account and the AVG lftp workflow.",
      icon: "git-branch",
      status: "coming-soon",
      chapters: [
        {
          slug: "compte-ftp-dedie",
          title: "Create a chrooted FTPS account",
          summary: "Restrict deployment access strictly to /home/CPANEL_USER/nodeapp/.",
          status: "draft",
          intro: [
            [{ type: "text", text: "This chapter will walk through creating the scoped FTP user and adding the 3 GitHub secrets." }],
          ],
          sections: [],
        },
        {
          slug: "workflow-github-actions",
          title: "Configure deploy-cpanel.yml",
          summary: "Walkthrough of each CI step and when to re-run Run NPM Install.",
          status: "draft",
          intro: [
            [{ type: "text", text: "The ready-to-copy workflow template is already available in templates/deploy-cpanel.yml." }],
          ],
          sections: [],
        },
      ],
    },
    {
      slug: "depannage-et-nodejs",
      title: "Generic Node.js & Troubleshooting",
      description:
        "Playbook of real AVG production errors plus guidance for Express, Fastify, and NestJS apps.",
      icon: "wrench",
      status: "coming-soon",
      chapters: [
        {
          slug: "playbook-erreurs",
          title: "Common error playbook",
          summary: "Symptom → root cause → fix cards (ER_TOO_LONG_IDENT, EEXIST, MODULE_NOT_FOUND, 30 s timeout).",
          status: "draft",
          intro: [
            [{ type: "text", text: "This chapter will collect all diagnostic recipes from real AVG migrations." }],
          ],
          sections: [],
        },
        {
          slug: "express-fastify-nestjs",
          title: "Adapt Express, Fastify, or NestJS",
          summary: "Entry-point wrapper and process.env.PORT conventions outside Next.js.",
          status: "draft",
          intro: [
            [{ type: "text", text: "This chapter will cover classic Node.js backends without Next.js." }],
          ],
          sections: [],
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
