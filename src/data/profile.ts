export const PROFILE = {
  name: "Supanut Tansorajprasert",
  shortName: "Supanut",
  role: "Full-stack engineer",
  location: "Bangkok, Thailand",
  email: "supanut.tanso@gmail.com",
  phone: "+66 94 249 3442",
  github: "github.com/supanut9",
  githubUrl: "https://github.com/supanut9",
  linkedin: "linkedin.com/in/supanut-tansorajprasert",
  linkedinUrl: "https://www.linkedin.com/in/supanut-tansorajprasert-230410220/",
  available: "Available from Q3 — open to mid-level full-stack roles",
  lede:
    "I build production services end-to-end on Next.js, NestJS and GCP. Most recently I shipped OAuth 2.0 single sign-on for ~10 client apps across three business units, and I own the team's CI/CD pipeline on Cloud Run, Cloud Build and Artifact Registry.",
  about: [
    "I'm an Application Engineer at OnDemand, the education group behind OnDemand, Ignite and Tcaster. For the last year I've been the sole developer on each project I take on — working directly with PM and designer, owning the architecture, the data model, the pipeline, and the rollout.",
    "I lean full-stack but the work I'm most proud of sits closer to platform: the team's CI/CD is something I built from scratch on GCP, our authentication service consolidates ten client apps under one OAuth 2.0 flow, and the new shop replaces a redeem-code monolith with a proper catalog and stackable promotion engine.",
    "I work alongside AI agents — Claude, Codex, Gemini — as a real part of the loop. It's how I ship a service solo on a timeline that used to need two engineers.",
  ],
  stack: {
    "Languages & frameworks": ["TypeScript", "Go", "Next.js", "NestJS", "React"],
    Data: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
    "Cloud & infra": ["GCP", "Cloud Run", "Cloud Build", "Artifact Registry", "Pub/Sub", "Docker"],
    "Quality & CI/CD": ["GitHub Actions", "Semgrep", "Trivy", "Unit / component / E2E tests"],
    "Working with AI": ["Claude (agentic)", "Codex", "Gemini"],
  } as Record<string, string[]>,
};

export type Project = {
  id: "auth" | "promotion" | "shop" | "admin";
  index: string;
  title: string;
  kicker: string;
  period: string;
  status: "shipped" | "in-progress" | "ongoing";
  role: string;
  summary: string;
  stats: { label: string; value: string }[];
  context: string;
  role_detail: string;
  outcome: string[];
  stack: string[];
  highlight: string;
};

export const PROJECTS: Project[] = [
  {
    id: "auth",
    index: "01",
    title: "Authentication Service",
    kicker: "OAuth 2.0 · SSO across business units",
    period: "2024 — shipped",
    status: "shipped",
    role: "Backend engineer (with tech lead)",
    summary:
      "OAuth 2.0 single sign-on for the group's ten client apps. One identity, one consent surface, one place to manage terms across OnDemand, Ignite and Tcaster.",
    stats: [
      { label: "Client apps", value: "~10" },
      { label: "Business units", value: "3" },
      { label: "Flow", value: "OAuth 2.0" },
      { label: "Role", value: "Co-built" },
    ],
    context:
      "The group runs three sister brands and around ten product surfaces. Each used to roll its own login and its own terms-of-service prompts. We needed one identity provider that could host login, consent, and term-and-condition acceptance for all of them — and degrade gracefully when a single BU wanted a customised consent surface.",
    role_detail:
      "I worked with the project's tech lead. He set direction; I did the research and a large share of the implementation — reading the OAuth 2.0 / OIDC specs, mapping our existing user model into the new flows, building the consent and term-acceptance screens, and integrating the first client apps. Security review and threat-modelling I led with the lead reviewing.",
    outcome: [
      "One auth surface for ten client apps across three BUs.",
      "Consent and term acceptance are first-class — not bolted on per client.",
      "Now the default identity layer everything new at the group ships on, including the new shop.",
    ],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Redis", "OAuth 2.0 / OIDC", "GCP Cloud Run"],
    highlight: "OAuth 2.0",
  },
  {
    id: "promotion",
    index: "02",
    title: "Promotion Service",
    kicker: "Solo dev · stackable promotions for the new shop",
    period: "2025 — shipped, awaiting shop launch",
    status: "shipped",
    role: "Sole developer",
    summary:
      "A promotion engine the new shop calls at cart time. Built solo with PM and designer. Designed first for a single promotion per cart, with the data model and rule engine staged for stackable promotions with priority resolution.",
    stats: [
      { label: "Team", value: "1 dev + PM + designer" },
      { label: "Stack version", value: "v1 → v2" },
      { label: "Workflow", value: "AI-augmented" },
      { label: "Status", value: "Ready" },
    ],
    context:
      "The old shop only sold pre-made redeem-code bundles — promotions weren't really a thing. The new shop is a real catalog with a cart, so we needed an engine that can resolve discounts at cart time, stay fast under load, and grow into stacked promotions with explicit priority rules without a rewrite.",
    role_detail:
      "Solo on the codebase. I scoped with the PM, drew the data model and rule engine, built the service end-to-end on NestJS + PostgreSQL, wired it into the shop's cart endpoint, and set it up on the team's GCP pipeline. AI agents (Claude, Codex, Gemini) sat in the loop for scaffolding, refactors and test generation — they're a big part of how I shipped faster than the spec changed.",
    outcome: [
      "v1 in production, gated behind the shop launch.",
      "Schema and resolver designed for v2 stacking with priority — no migration penalty.",
      "Shipped solo, on a timeline that previously needed two engineers.",
    ],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Redis", "GCP Pub/Sub", "Cloud Run"],
    highlight: "Stackable",
  },
  {
    id: "shop",
    index: "03",
    title: "OnDemand New Shop",
    kicker: "End-to-end rebuild · catalog, search, content",
    period: "2025 — in progress",
    status: "in-progress",
    role: "Sole developer",
    summary:
      "Replacing the legacy redeem-code shop with a real e-commerce surface — product catalog, vector search, CMS-style layout and content management, and integration with auth, promotion and existing cart/checkout services.",
    stats: [
      { label: "Predecessor", value: "Redeem-code monolith" },
      { label: "Search", value: "Vector" },
      { label: "Surfaces", value: "Storefront + admin" },
      { label: "Role", value: "Solo" },
    ],
    context:
      "The previous shop was effectively an admin tool — staff packaged bundles and shared redeem links. The new shop is a customer-first surface: browse a catalog, search across products, add to cart, check out. It also has to slot cleanly into work other devs already own (cart, checkout) and the services I've built (auth, promotion).",
    role_detail:
      "Solo dev again, working with PM and designer. I own the data model, the storefront, the admin content surface (layout + content management), the search integration, and the GCP deploy. The cart and checkout already have an owner — my job is to integrate cleanly without stepping on their service boundary.",
    outcome: [
      "In progress — milestone-by-milestone with weekly PM checkpoints.",
      "Vector search for catalog discovery, not keyword-only.",
      "Layout and content fully managed from the admin, no redeploys for marketing changes.",
    ],
    stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Vector search", "GCP"],
    highlight: "In progress",
  },
  {
    id: "admin",
    index: "04",
    title: "Admin Management System",
    kicker: "Earliest project · still contributing · RBAC for the group",
    period: "2024 → ongoing",
    status: "ongoing",
    role: "Backend engineer",
    summary:
      "The internal control surface for the group — accounts, roles, permissions, content operations. Started this on day one and still ship into it as new services land and need to plug into the same RBAC layer.",
    stats: [
      { label: "Surface", value: "Internal" },
      { label: "Access model", value: "RBAC" },
      { label: "Scope", value: "Group-wide" },
      { label: "Tenure", value: "Day 1 → now" },
    ],
    context:
      "Every new service the group ships needs to ask the same questions: who is this admin, what business unit, what can they do? The admin management system is where those answers live — a near-monolith that's grown a feature a week since I joined, with RBAC at its core.",
    role_detail:
      "I joined this codebase on my first day and never really left it. New services keep arriving with new permission shapes, and a chunk of my time is keeping the RBAC layer general enough to absorb them without forking the model.",
    outcome: [
      "One RBAC model serving every internal service that's landed since I joined.",
      "New services plug in without a permission rewrite.",
      "Mature enough now that other devs can extend it without my review.",
    ],
    stack: ["NestJS", "TypeScript", "MySQL", "Redis", "GCP Cloud Run"],
    highlight: "RBAC",
  },
];

export const PLATFORM_NOTE = {
  title: "The team's CI/CD pipeline",
  body:
    "I designed and operate the deployment pipeline the team ships on. GitHub Actions for build, test, Semgrep and Trivy scanning; GCP Artifact Registry for images; Cloud Build and Cloud Run for the deploy surface. Other engineers ship through it without ceremony — that's the bar.",
  pieces: [
    { k: "Build", v: "GitHub Actions" },
    { k: "Scan", v: "Semgrep · Trivy" },
    { k: "Test", v: "Unit · Component · E2E" },
    { k: "Registry", v: "GCP Artifact Registry" },
    { k: "Deploy", v: "Cloud Build → Cloud Run" },
  ],
};
