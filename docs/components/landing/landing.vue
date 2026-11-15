<template>
    <div id="hedystia-landing" class="relative min-h-screen bg-[#050505] text-gray-100 overflow-hidden font-sans transition-colors duration-300">
        <div class="relative z-10 max-w-7xl mx-auto px-6">
            <!-- Hero Section -->
            <section class="flex flex-col xl:flex-row items-center xl:items-start justify-between gap-12 lg:gap-20 pt-24 pb-24">

                <!-- Hero Text Info -->
                <div class="flex-1 flex flex-col items-center xl:items-start text-center xl:text-left z-20">
                    <!-- Pill Badge -->
                    <a :href="latestBlog.href" class="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide border border-white/10 bg-white/5 text-gray-300 backdrop-blur-md hover:bg-white/10 hover:text-white transition-all cursor-pointer">
                        <MegaphoneIcon class="w-3.5 h-3.5 text-purple-400" />
                        {{ latestBlog.title }}
                    </a>

                    <h1 class="text-6xl sm:text-7xl md:text-8xl font-extrabold tracking-tight mb-2 text-white" style="font-family: 'Days One', sans-serif;">
                        Hedystia
                    </h1>
                    <h2 class="text-2xl sm:text-3xl font-bold tracking-tight mb-6" style="font-family: 'Days One', sans-serif;">
                        <span class="text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400">Build your whole </span>
                        <span class="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 drop-shadow-sm filter blur-[0.3px]">application.</span>
                    </h2>

                    <p class="text-lg md:text-xl text-gray-400 max-w-xl mb-10 leading-relaxed font-medium">
                        A TypeScript ecosystem for your data, interfaces and APIs. Use the ORM, reactive UI, routing, caching and server packages independently, or combine them around shared types.
                    </p>

                    <div class="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                        <a href="#packages" class="group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-[#050505] bg-white rounded-full overflow-hidden transition-all hover:scale-[1.02] active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.15)] w-full sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400">
                            <span class="relative flex items-center gap-2">
                                Explore the Packages
                                <ChevronRightIcon class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </span>
                        </a>

                        <a href="/db/start" class="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/10 bg-white/5 text-gray-200 hover:border-purple-400/50 hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400">
                            <DatabaseIcon class="w-4 h-4 text-purple-400" aria-hidden="true" />
                            Meet the Database ORM
                        </a>
                    </div>
                </div>

                <!-- Hero Code Showcase (Mac OS Window Style from Bot Dashboard) -->
                <div class="flex-none w-full xl:w-[600px] relative z-20 perspective-1000 mt-12 xl:mt-0">
                    <div class="absolute -inset-1 rounded-[1.5rem] bg-gradient-to-b from-purple-500/20 to-transparent blur-xl opacity-50 z-0"></div>
                    <div class="relative rounded-2xl border border-white/10 bg-[#0A0A0A]/90 backdrop-blur-2xl shadow-2xl overflow-hidden transform-gpu transition-transform duration-700 hover:rotate-y-0 hover:rotate-x-0 xl:rotate-y-[-4deg] xl:rotate-x-[2deg]">

                        <!-- Mac OS Window Chrome -->
                        <div class="flex items-center px-4 py-3 border-b border-white/5 bg-[#111]/50">
                            <div class="flex gap-2">
                                <div class="w-3 h-3 rounded-full bg-[#FF5F56] border border-white/10"></div>
                                <div class="w-3 h-3 rounded-full bg-[#FFBD2E] border border-white/10"></div>
                                <div class="w-3 h-3 rounded-full bg-[#27C93F] border border-white/10"></div>
                            </div>
                            <div class="absolute left-1/2 transform -translate-x-1/2 text-[11px] font-mono text-gray-500 tracking-wider">
                                database.ts
                            </div>
                        </div>

                        <!-- Code Content Slot -->
                        <div class="p-4 sm:p-6 text-[13px] sm:text-[14px] leading-relaxed font-mono code-showcase-container flex-1">

                                <slot name="hero-code"></slot>

                        </div>
                    </div>
                </div>
            </section>

            <section id="packages" class="scroll-mt-24 mb-24 relative z-20" aria-labelledby="packages-title">
                <div class="max-w-3xl mb-12">
                    <p class="text-sm font-semibold tracking-widest uppercase text-purple-400 mb-3">The Hedystia ecosystem</p>
                    <h2 id="packages-title" class="text-3xl md:text-5xl font-bold tracking-tight text-white mb-5">Choose the pieces your application needs.</h2>
                    <p class="text-lg text-gray-400 leading-relaxed">Start with a database, a reactive interface or an API. Each package has its own installation and guide, so you can adopt the ecosystem one piece at a time.</p>
                </div>
                <div v-for="group in packageGroups" :key="group.title" class="mb-12 last:mb-0">
                    <h3 class="text-lg font-semibold text-gray-200 mb-5">{{ group.title }}</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        <a v-for="pkg in group.packages" :key="pkg.name" :href="pkg.href" class="group flex flex-col rounded-2xl border border-white/10 bg-[#0A0A0A] p-6 hover:border-purple-400/50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400">
                            <component :is="pkg.icon" class="w-7 h-7 text-purple-400 mb-5" aria-hidden="true" />
                            <h4 class="text-xl font-semibold text-white mb-2">{{ pkg.title }}</h4>
                            <code class="text-xs text-purple-300 mb-4 break-all">{{ pkg.name }}</code>
                            <p class="text-sm text-gray-400 leading-relaxed mb-6">{{ pkg.description }}</p>
                            <span class="inline-flex items-center gap-1 text-sm font-medium text-gray-200 mt-auto">Read the guide <ChevronRightIcon class="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" /></span>
                        </a>
                    </div>
                </div>
            </section>

            <section class="my-24 relative z-20" aria-labelledby="interfaces-title">
                <div class="max-w-3xl mb-10">
                    <h2 id="interfaces-title" class="text-3xl md:text-5xl font-bold tracking-tight text-white mb-5">Reactive interfaces. Typed navigation.</h2>
                    <p class="text-lg text-gray-400 leading-relaxed">View updates native DOM nodes with signals. Router adds typed destinations and cached loaders. Render static HTML and activate interactive islands with Astro or standalone View builds.</p>
                </div>
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div v-for="example in interfaceExamples" :key="example.slot" class="rounded-2xl border border-white/10 bg-[#0A0A0A] overflow-hidden">
                        <div class="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/5">
                            <h3 class="font-semibold text-gray-200">{{ example.title }}</h3>
                            <a :href="example.href" class="text-sm text-purple-300 hover:text-purple-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400">Guide <span aria-hidden="true">→</span></a>
                        </div>
                        <div class="p-4 sm:p-5 code-showcase-container overflow-x-auto">
                            <slot :name="example.slot"></slot>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Type Safety E2E Focus Area -->
            <section class="mt-32 mb-20 relative z-20">
                <div class="text-center mb-16">
                    <h2 class="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white" style="font-family: 'Days One'">
                        Connect your API to your application.
                    </h2>
                    <p class="text-lg text-gray-400 max-w-2xl mx-auto">
                        Define API contracts once and carry them into your HTTP client. Add the ORM, reactive UI and application tools where you need them.
                    </p>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 relative">
                    <!-- Column 1 -->
                    <div class="flex flex-col group h-full">
                        <div class="flex items-center justify-between mb-4 px-2">
                            <div class="flex items-center gap-2">
                                <ServerIcon class="w-5 h-5 text-purple-400" />
                                <h3 class="font-semibold text-sm tracking-wide text-gray-300">SERVER CONFIGURATION</h3>
                            </div>
                        </div>
                        <div class="relative flex-1 flex flex-col rounded-2xl border border-white/10 bg-[#0A0A0A]/90 backdrop-blur-xl transition-colors duration-300 hover:border-purple-500/30 overflow-hidden">
                            <!-- Mac OS Window Chrome -->
                            <div class="flex items-center px-4 py-3 border-b border-white/5 bg-[#111]/50 flex-shrink-0">
                                <div class="flex gap-2">
                                    <div class="w-3 h-3 rounded-full bg-[#FF5F56] border border-white/10"></div>
                                    <div class="w-3 h-3 rounded-full bg-[#FFBD2E] border border-white/10"></div>
                                    <div class="w-3 h-3 rounded-full bg-[#27C93F] border border-white/10"></div>
                                </div>
                                <div class="absolute left-1/2 transform -translate-x-1/2 text-[11px] font-mono text-gray-500 tracking-wider">
                                    server.ts
                                </div>
                            </div>
                             <div class="p-4 sm:p-5 code-showcase-container flex-1">

                                     <slot name="server-code"></slot>

                             </div>
                        </div>
                    </div>

                    <!-- Column 2 -->
                    <div class="flex flex-col group h-full">
                        <div class="flex items-center justify-between mb-4 px-2">
                            <div class="flex items-center gap-2">
                                <MonitorIcon class="w-5 h-5 text-indigo-400" />
                                <h3 class="font-semibold text-sm tracking-wide text-gray-300">CLIENT INTEGRATION</h3>
                            </div>
                        </div>
                        <div class="relative flex-1 flex flex-col rounded-2xl border border-white/10 bg-[#0A0A0A]/90 backdrop-blur-xl transition-colors duration-300 hover:border-indigo-500/30 overflow-hidden">
                            <!-- Mac OS Window Chrome -->
                            <div class="flex items-center px-4 py-3 border-b border-white/5 bg-[#111]/50 flex-shrink-0">
                                <div class="flex gap-2">
                                    <div class="w-3 h-3 rounded-full bg-[#FF5F56] border border-white/10"></div>
                                    <div class="w-3 h-3 rounded-full bg-[#FFBD2E] border border-white/10"></div>
                                    <div class="w-3 h-3 rounded-full bg-[#27C93F] border border-white/10"></div>
                                </div>
                                <div class="absolute left-1/2 transform -translate-x-1/2 text-[11px] font-mono text-gray-500 tracking-wider">
                                    client.ts
                                </div>
                            </div>
                             <div class="p-4 sm:p-5 code-showcase-container flex-1">

                                     <slot name="client-code"></slot>

                             </div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="my-20 relative z-20" aria-labelledby="more-guides-title">
                <h2 id="more-guides-title" class="text-2xl md:text-3xl font-semibold text-white mb-6">More from Hedystia</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <a v-for="guide in additionalGuides" :key="guide.href" :href="guide.href" class="rounded-2xl border border-white/10 bg-[#0A0A0A] p-6 hover:border-purple-400/50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400">
                        <h3 class="text-lg font-semibold text-white mb-3">{{ guide.title }}</h3>
                        <p class="text-sm text-gray-400 leading-relaxed">{{ guide.description }}</p>
                    </a>
                </div>
            </section>

            <!-- Contributors Marquee -->
            <section class="mt-24 mb-10 overflow-hidden relative z-20 border-t border-white/5 pt-16">
                <p class="text-center text-sm font-semibold text-gray-500 tracking-widest uppercase mb-10">Trusted By & Contributors</p>
                <div class="relative w-full flex align-center justify-center overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
                    <div class="flex animate-marquee min-w-max">
                        <!-- FIRST SET -->
                        <div class="flex gap-16 items-center flex-shrink-0 pr-16">
                            <a href="https://hedystia.com" target="_blank" class="flex items-center gap-3 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300">
                                <img src="/logo.png" class="h-10 w-10 object-contain" alt="Hedystia Bot" />
                                <span class="font-bold text-xl tracking-tight text-white">Hedystia</span>
                            </a>
                            <a href="https://boxmineworld.com" target="_blank" class="flex items-center gap-3 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300">
                                <img src="/boxmineworld.png" class="h-8 w-auto object-contain" alt="BoxMineWorld" />
                                <span class="font-bold text-xl tracking-tight text-white">BoxMineWorld</span>
                            </a>
                            <a href="https://hedystia.com" target="_blank" class="flex items-center gap-3 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300">
                                <img src="/logo.png" class="h-10 w-10 object-contain" alt="Hedystia Bot" />
                                <span class="font-bold text-xl tracking-tight text-white">Hedystia</span>
                            </a>
                            <a href="https://boxmineworld.com" target="_blank" class="flex items-center gap-3 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300">
                                <img src="/boxmineworld.png" class="h-8 w-auto object-contain" alt="BoxMineWorld" />
                                <span class="font-bold text-xl tracking-tight text-white">BoxMineWorld</span>
                            </a>
                            <a href="https://hedystia.com" target="_blank" class="flex items-center gap-3 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300">
                                <img src="/logo.png" class="h-10 w-10 object-contain" alt="Hedystia Bot" />
                                <span class="font-bold text-xl tracking-tight text-white">Hedystia</span>
                            </a>
                            <a href="https://boxmineworld.com" target="_blank" class="flex items-center gap-3 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300">
                                <img src="/boxmineworld.png" class="h-8 w-auto object-contain" alt="BoxMineWorld" />
                                <span class="font-bold text-xl tracking-tight text-white">BoxMineWorld</span>
                            </a>
                            <a href="https://hedystia.com" target="_blank" class="flex items-center gap-3 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300">
                                <img src="/logo.png" class="h-10 w-10 object-contain" alt="Hedystia Bot" />
                                <span class="font-bold text-xl tracking-tight text-white">Hedystia</span>
                            </a>
                            <a href="https://boxmineworld.com" target="_blank" class="flex items-center gap-3 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300">
                                <img src="/boxmineworld.png" class="h-8 w-auto object-contain" alt="BoxMineWorld" />
                                <span class="font-bold text-xl tracking-tight text-white">BoxMineWorld</span>
                            </a>
                        </div>

                        <!-- SECOND SET (DUPLICATE) -->
                        <div class="flex gap-16 items-center flex-shrink-0 pr-16" aria-hidden="true">
                            <a href="https://hedystia.com" target="_blank" class="flex items-center gap-3 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300">
                                <img src="/logo.png" class="h-10 w-10 object-contain" alt="Hedystia Bot" />
                                <span class="font-bold text-xl tracking-tight text-white">Hedystia</span>
                            </a>
                            <a href="https://boxmineworld.com" target="_blank" class="flex items-center gap-3 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300">
                                <img src="/boxmineworld.png" class="h-8 w-auto object-contain" alt="BoxMineWorld" />
                                <span class="font-bold text-xl tracking-tight text-white">BoxMineWorld</span>
                            </a>
                            <a href="https://hedystia.com" target="_blank" class="flex items-center gap-3 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300">
                                <img src="/logo.png" class="h-10 w-10 object-contain" alt="Hedystia Bot" />
                                <span class="font-bold text-xl tracking-tight text-white">Hedystia</span>
                            </a>
                            <a href="https://boxmineworld.com" target="_blank" class="flex items-center gap-3 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300">
                                <img src="/boxmineworld.png" class="h-8 w-auto object-contain" alt="BoxMineWorld" />
                                <span class="font-bold text-xl tracking-tight text-white">BoxMineWorld</span>
                            </a>
                            <a href="https://hedystia.com" target="_blank" class="flex items-center gap-3 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300">
                                <img src="/logo.png" class="h-10 w-10 object-contain" alt="Hedystia Bot" />
                                <span class="font-bold text-xl tracking-tight text-white">Hedystia</span>
                            </a>
                            <a href="https://boxmineworld.com" target="_blank" class="flex items-center gap-3 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300">
                                <img src="/boxmineworld.png" class="h-8 w-auto object-contain" alt="BoxMineWorld" />
                                <span class="font-bold text-xl tracking-tight text-white">BoxMineWorld</span>
                            </a>
                            <a href="https://hedystia.com" target="_blank" class="flex items-center gap-3 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300">
                                <img src="/logo.png" class="h-10 w-10 object-contain" alt="Hedystia Bot" />
                                <span class="font-bold text-xl tracking-tight text-white">Hedystia</span>
                            </a>
                            <a href="https://boxmineworld.com" target="_blank" class="flex items-center gap-3 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300">
                                <img src="/boxmineworld.png" class="h-8 w-auto object-contain" alt="BoxMineWorld" />
                                <span class="font-bold text-xl tracking-tight text-white">BoxMineWorld</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    </div>
</template>

<script setup lang="ts">
import {
  BookOpenIcon,
  BoxIcon,
  ChevronRightIcon,
  DatabaseIcon,
  LayersIcon,
  MegaphoneIcon,
  MonitorIcon,
  ServerIcon,
  ShieldCheckIcon,
  WifiIcon,
  ZapIcon,
} from "lucide-vue-next";

defineProps({
  latestBlog: {
    type: Object,
    default: () => ({ title: "Explore the Hedystia ecosystem", href: "#packages" }),
  },
});

const packageGroups = [
  {
    title: "Build your data, UI and API",
    packages: [
      { title: "Database & ORM", name: "@hedystia/db", href: "/db/start", icon: DatabaseIcon, description: "Model your data with typed schemas, relations, queries and migrations across SQL databases, local files and S3." },
      { title: "Reactive UI", name: "@hedystia/view", href: "/view/start", icon: MonitorIcon, description: "Build JSX interfaces with fine-grained signals, native DOM updates, static rendering and interactive islands." },
      { title: "HTTP Server", name: "hedystia", href: "/framework/getting-started", icon: ServerIcon, description: "Build typed APIs with schema validation, request controls, middleware, WebSockets and SSE." },
    ],
  },
  {
    title: "Add routing, data fetching and contracts",
    packages: [
      { title: "Router", name: "@hedystia/router", href: "/client/router", icon: LayersIcon, description: "Connect View pages with typed navigation, generated lazy routes, nested layouts, cached loaders and View Transitions." },
      { title: "Query", name: "@hedystia/query", href: "/client/query", icon: ZapIcon, description: "Share reactive requests, cache results and invalidate data after mutations, with independent cancellation." },
      { title: "HTTP Client", name: "@hedystia/client", href: "/client/overview", icon: MonitorIcon, description: "Call APIs with typed paths, request options and responses, including global schemas inherited through nested groups." },
      { title: "Validations", name: "@hedystia/validations", href: "/validations/start", icon: ShieldCheckIcon, description: "Define reusable runtime schemas with TypeScript inference, async validation and Standard Schema support." },
      { title: "WebSocket", name: "@hedystia/ws", href: "/websocket/start", icon: WifiIcon, description: "Use portable server and client WebSocket primitives, topic subscriptions and native socket controls." },
      { title: "Cache", name: "@hedystia/cache", href: "/cache/start", icon: BoxIcon, description: "Use a standalone Map-based key-value store with convenient collection and cache utilities." },
    ],
  },
  {
    title: "Integrate, document and deploy",
    packages: [
      { title: "Astro Integration", name: "@hedystia/astro", href: "/plugins/astro", icon: MonitorIcon, description: "Render View components as static HTML and hydrate only client-directed islands while preserving native DOM and slots." },
      { title: "Better Auth Integration", name: "@hedystia/better-auth", href: "/plugins/better-auth", icon: ShieldCheckIcon, description: "Connect Better Auth to Hedystia database schemas, queries and storage drivers." },
      { title: "Runtime Adapters", name: "@hedystia/adapter", href: "/plugins/adapter", icon: BoxIcon, description: "Adapt your API to Node.js streaming handlers, serverless functions and supported edge runtimes." },
      { title: "Swagger / OpenAPI", name: "@hedystia/swagger", href: "/plugins/swagger", icon: BookOpenIcon, description: "Generate API documentation from route schemas, retaining declared contracts and omitting absent schema sections." },
      { title: "Type Generation", name: "@hedystia/types", href: "/plugins/types", icon: BookOpenIcon, description: "Generate portable, compact route declarations in memory or on disk without unused schema placeholders." },
    ],
  },
];

const additionalGuides = [
  { title: "GitHub README Stats", href: "/stats/start", description: "Create GitHub profile statistics cards for your README and explore the available themes." },
  { title: "Billing (legacy)", href: "/billing/start", description: "Browse the legacy billing application documentation, installation guides and payment gateway references." },
];

const interfaceExamples = [
  { title: "View · fine-grained reactivity", slot: "view-code", href: "/view/start" },
  { title: "Router · typed paths and loaders", slot: "router-code", href: "/client/router" },
];
</script>

<style>
@reference "../../tailwind.css";

:root {
  --vp-nav-bg-color: #050505 !important;
  --vp-nav-bg-color-solid: #050505 !important;
  --vp-c-bg: #050505 !important;
  --vp-c-bg-alt: #050505 !important;
}

/* Code Showcase Overrides */
.code-showcase-container {
    min-width: 0;
    overflow-x: auto;
}
.code-showcase-container .vp-code-group {
    @apply m-0 rounded-none bg-transparent;
}
.code-showcase-container .vp-code-group-header {
    display: none !important;
}
.code-showcase-container div[class*="language-"] {
    @apply m-0 p-0 rounded-none bg-transparent;
}
.code-showcase-container div[class*="language-"] > span.lang {
    display: none !important;
}
.code-showcase-container pre {
    @apply m-0 p-0 bg-transparent outline-[0px];
}

/* Custom minimal scrollbar for code blocks */
.custom-scrollbar::-webkit-scrollbar {
    width: 6px;
    height: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
    @apply bg-white/10 rounded-full;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
    @apply bg-white/20;
}

/* Infinite Marquee Animation */
@keyframes marquee {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
}
.animate-marquee {
    animation: marquee 40s linear infinite;
    will-change: transform;
    backface-visibility: hidden;
    -webkit-font-smoothing: antialiased;
    -webkit-transform: translateZ(0);
    transform: translateZ(0);
}

.animate-marquee:hover {
    animation-play-state: paused;
}
</style>

<style scoped>
@media (prefers-reduced-motion: reduce) {
  .animate-marquee {
    animation: none;
  }
}
</style>
