import { transformerTwoslash } from "@shikijs/vitepress-twoslash";
import { createFileSystemTypesCache } from "@shikijs/vitepress-twoslash/cache-fs";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "url";
import { comlink } from "vite-plugin-comlink";
import { nodePolyfills } from "vite-plugin-node-polyfills";
import { defineConfig } from "vitepress";
import lightbox from "vitepress-plugin-lightbox";

const description =
  "Hedystia is a TypeScript ecosystem for APIs, databases and reactive interfaces, with an ORM, UI, routing, caching, validation and integrations.";

export default defineConfig({
  lang: "en-US",
  title: "Hedystia",
  description,
  ignoreDeadLinks: true,
  lastUpdated: false,
  appearance: "dark",
  sitemap: {
    hostname: "https://docs.hedystia.com",
  },
  markdown: {
    theme: {
      light: "github-light",
      dark: "github-dark",
    },
    codeTransformers: [
      transformerTwoslash({
        typesCache: createFileSystemTypesCache(),
      }),
    ],
    languages: ["js", "ts", "javascript", "typescript", "jsx", "tsx", "bash", "vue", "json", "yml"],
    config: (md) => {
      md.use(lightbox, {});
    },
  },
  buildEnd() {
    process.exit(0);
  },
  head: [
    [
      "meta",
      {
        name: "viewport",
        content: "width=device-width,initial-scale=1,user-scalable=no",
      },
    ],
    [
      "link",
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
    ],
    [
      "link",
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossorigin: "",
      },
    ],
    [
      "link",
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=ABeeZee:ital@0;1&family=Days+One&display=swap",
      },
    ],
    [
      "link",
      {
        rel: "icon",
        href: "/logo.png",
      },
    ],
    [
      "meta",
      {
        property: "og:image",
        content: "https://docs.hedystia.com/og.png",
      },
    ],
    [
      "meta",
      {
        property: "og:title",
        content: "Hedystia - TypeScript Ecosystem for APIs, Data and UI",
      },
    ],
    [
      "meta",
      {
        property: "og:description",
        content: description,
      },
    ],
    [
      "meta",
      {
        property: "twitter:card",
        content: "summary_large_image",
      },
    ],
    [
      "meta",
      {
        property: "twitter:image",
        content: "https://docs.hedystia.com/og.png",
      },
    ],
    [
      "link",
      {
        rel: "canonical",
        href: "https://docs.hedystia.com",
      },
    ],
  ],
  vite: {
    clearScreen: false,
    server: {
      watch: {
        usePolling: true,
      },
    },
    experimental: {
      enableNativePlugin: false,
    },
    resolve: {
      alias: [
        {
          find: /^.*\/VPNavBarSearch\.vue$/,
          replacement: fileURLToPath(new URL("./theme/navbar-search.vue", import.meta.url)),
        },
      ],
    },
    plugins: [
      nodePolyfills({
        include: ["path", "crypto"],
      }),
      tailwindcss(),
      comlink(),
    ],
    worker: {
      plugins: () => [comlink()],
    },
    optimizeDeps: {
      exclude: [
        "@nolebase/vitepress-plugin-inline-link-preview/client",
        ".vitepress/cache",
        "@rollup/browser",
      ],
    },
    ssr: {
      noExternal: ["@nolebase/vitepress-plugin-inline-link-preview", "@nolebase/ui"],
    },
  },
  themeConfig: {
    search: {
      provider: "local",
      options: {
        detailedView: true,
      },
    },
    logo: "/logo.png",
    nav: [
      {
        text: "Docs",
        link: "/framework/introduction",
      },
      {
        text: "Blog",
        link: "/blog",
      },
    ],
    sidebar: {
      "/": [
        {
          text: "Framework",
          collapsed: false,
          items: [
            { text: "Introduction", link: "/framework/introduction" },
            { text: "Getting Started", link: "/framework/getting-started" },
            { text: "Overview", link: "/framework/overview" },
            { text: "Routing", link: "/framework/routing" },
            { text: "Handlers", link: "/framework/handlers" },
            { text: "Context", link: "/framework/context" },
            { text: "Testing", link: "/framework/test" },
            { text: "Conditional Routes", link: "/framework/conditional-routes" },
            { text: "Subscriptions", link: "/framework/subscriptions" },
            { text: "Middleware", link: "/framework/middleware" },
            { text: "Error Handling", link: "/framework/error-handling" },
            { text: "Plugins", link: "/framework/plugins" },
            { text: "Best Practices", link: "/framework/best-practices" },
          ],
        },
        {
          text: "Client",
          collapsed: false,
          items: [
            { text: "Overview", link: "/client/overview" },
            { text: "Typed Requests", link: "/client/typed-requests" },
            { text: "Reactive Queries", link: "/client/query" },
            { text: "View Router", link: "/client/router" },
          ],
        },
        {
          text: "Plugins",
          collapsed: false,
          items: [
            { text: "Overview", link: "/plugins/overview" },
            { text: "Types", link: "/plugins/types" },
            { text: "Swagger", link: "/plugins/swagger" },
            { text: "Adapter", link: "/plugins/adapter" },
            { text: "Astro", link: "/plugins/astro" },
            { text: "Better Auth", link: "/plugins/better-auth" },
          ],
        },
      ],
      "/billing/": [
        {
          text: "Billing",
          items: [
            { text: "Welcome", link: "/billing/start" },
            {
              text: "Installation",
              collapsed: false,
              items: [
                { text: "Requirements", link: "/billing/installation/require" },
                { text: "Install", link: "/billing/installation/install" },
                { text: "Webserver", link: "/billing/installation/webserver" },
                { text: "Pterodactyl", link: "/billing/installation/pterodactyl" },
              ],
            },
            {
              text: "Upgrade",
              collapsed: false,
              items: [{ text: "Updating", link: "/billing/upgrade/update" }],
            },
            {
              text: "Admin",
              collapsed: false,
              items: [{ text: "Admin Area", link: "/billing/admin/admin-area" }],
            },
            {
              text: "Extensions",
              collapsed: false,
              items: [{ text: "Introduction", link: "/billing/extensions/intro" }],
            },
          ],
        },
      ],
      "/cache/": [
        {
          text: "Cache",
          items: [
            { text: "Start", link: "/cache/start" },
            { text: "Methods", link: "/cache/methods" },
          ],
        },
      ],
      "/db/": [
        {
          text: "Database",
          items: [
            { text: "Getting Started", link: "/db/start" },
            { text: "Schema Definition", link: "/db/schema" },
            { text: "Relations", link: "/db/relations" },
            { text: "Queries", link: "/db/queries" },
          ],
        },
        {
          text: "Drivers",
          collapsed: false,
          items: [
            { text: "SQLite", link: "/db/drivers/sqlite" },
            { text: "MySQL", link: "/db/drivers/mysql" },
            { text: "PostgreSQL", link: "/db/drivers/postgres" },
            { text: "File (Local)", link: "/db/drivers/file" },
            { text: "S3 (Cloud)", link: "/db/drivers/s3" },
          ],
        },
        {
          text: "Tools",
          collapsed: false,
          items: [
            { text: "Migrations", link: "/db/migrations" },
            { text: "CLI", link: "/db/cli" },
          ],
        },
        {
          text: "Guides",
          collapsed: false,
          items: [{ text: "Full Example", link: "/db/example" }],
        },
      ],
      "/websocket/": [
        {
          text: "WebSocket",
          items: [{ text: "Getting Started", link: "/websocket/start" }],
        },
      ],
      "/validations/": [
        {
          text: "Validations",
          items: [
            { text: "Welcome", link: "/validations/start" },
            { text: "API Reference", link: "/validations/api-reference" },
          ],
        },
      ],
      "/stats/": [
        {
          text: "Github Stats",
          items: [
            { text: "Start", link: "/stats/start" },
            { text: "Usage", link: "/stats/usage" },
            { text: "Themes", link: "/stats/themes" },
          ],
        },
      ],
      "/editor/": [
        {
          text: "Editor",
          items: [{ text: "Getting Started", link: "/editor/start" }],
        },
        {
          text: "Guides",
          collapsed: false,
          items: [
            { text: "Languages", link: "/editor/languages" },
            { text: "Features", link: "/editor/features" },
            { text: "Auto Typings", link: "/editor/auto-typings" },
            { text: "Configuration", link: "/editor/configuration" },
            { text: "API", link: "/editor/api" },
          ],
        },
      ],
      "/view/": [
        {
          text: "View",
          items: [{ text: "Getting Started", link: "/view/start" }],
        },
        {
          text: "Signals",
          collapsed: false,
          items: [
            { text: "Signals", link: "/view/signals/signals" },
            { text: "Batch & Untrack", link: "/view/signals/batch" },
            { text: "Memo", link: "/view/signals/memo" },
          ],
        },
        {
          text: "Effects",
          collapsed: false,
          items: [
            { text: "effect", link: "/view/effects/effect" },
            { text: "on", link: "/view/effects/on" },
            { text: "once", link: "/view/effects/once" },
            { text: "watch", link: "/view/effects/watch" },
            { text: "watchAll", link: "/view/effects/watchAll" },
          ],
        },
        {
          text: "JSX",
          collapsed: false,
          items: [
            { text: "JSX", link: "/view/jsx/jsx" },
            { text: "Reactive Patterns", link: "/view/jsx/reactive" },
          ],
        },
        {
          text: "Flow",
          collapsed: false,
          items: [
            { text: "Show", link: "/view/flow/show" },
            { text: "For", link: "/view/flow/for" },
            { text: "Index", link: "/view/flow/index-component" },
            { text: "Switch & Match", link: "/view/flow/switch" },
            { text: "Portal", link: "/view/flow/portal" },
          ],
        },
        {
          text: "Data",
          collapsed: false,
          items: [
            { text: "Store", link: "/view/store/store" },
            { text: "Context", link: "/view/context/context" },
            { text: "Load", link: "/view/fetch/load" },
            { text: "Action", link: "/view/fetch/action" },
          ],
        },
        {
          text: "Component",
          collapsed: false,
          items: [
            { text: "Render", link: "/view/render/render" },
            { text: "Static Builds & Islands", link: "/view/render/static" },
            { text: "Lifecycle", link: "/view/lifecycle/lifecycle" },
          ],
        },
        {
          text: "Component API",
          collapsed: false,
          items: [
            { text: "Overview", link: "/view/components/overview" },
            { text: "Hooks", link: "/view/hooks/hooks" },
            { text: "Components", link: "/view/components/components" },
            { text: "Rendering", link: "/view/components/rendering" },
            { text: "Server Rendering", link: "/view/components/server" },
          ],
        },
        {
          text: "Utilities",
          collapsed: false,
          items: [
            { text: "Scheduler", link: "/view/scheduler/scheduler" },
            { text: "Style", link: "/view/style/style" },
            { text: "Text", link: "/view/text/text" },
          ],
        },
      ],
    },
    outline: {
      level: [2, 3],
      label: "On this page",
    },
    socialLinks: [
      { icon: "github", link: "https://github.com/Hedystia/Hedystia" },
      { icon: "discord", link: "https://hedystia.com/discord" },
    ],
    editLink: {
      text: "Edit this page on GitHub",
      pattern: "https://github.com/Hedystia/Docs/edit/main/docs/:path",
    },
  },
  transformPageData(pageData) {
    const path = pageData.relativePath;

    if (path.startsWith("blog/")) {
      const blogVersion = path.match(/blog\/([^/]+)\//)?.[1];
      if (blogVersion) {
        pageData.frontmatter ??= {};
        pageData.frontmatter.head ??= [];

        const imagePath = `/blog/${blogVersion}/cover.png`;

        pageData.frontmatter.head.push([
          "meta",
          {
            property: "og:image",
            content: `https://docs.hedystia.com${imagePath}`,
          },
        ]);

        pageData.frontmatter.head.push([
          "meta",
          {
            property: "twitter:image",
            content: `https://docs.hedystia.com${imagePath}`,
          },
        ]);
      }
    }
  },
});
