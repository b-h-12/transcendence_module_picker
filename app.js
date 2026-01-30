const REQUIRED_POINTS = 14;

const modules = [
  {
    id: "web-full-framework",
    category: "Web",
    title: "Use a framework for both frontend and backend",
    points: 2,
    level: "Major",
    description: "Use a frontend framework and a backend framework, or a full-stack framework using both frontend and backend capabilities.",
    requirements: [
      {
        group: "Frontend",
        items: [
          { kind: "Language", name: "JavaScript/TypeScript (depending on framework)" },
          { kind: "Framework", name: "React / Vue / Angular / Svelte" },
        ],
      },
      {
        group: "Backend",
        items: [
          { kind: "Language", name: "JavaScript/TypeScript, Python, or Ruby" },
          { kind: "Framework", name: "Express / Fastify / NestJS / Django / Flask / Ruby on Rails" },
        ],
      },
      {
        group: "Full-stack",
        items: [{ kind: "Framework", name: "Next.js / Nuxt.js / SvelteKit" }],
      },
    ],
  },
  {
    id: "web-frontend-framework",
    category: "Web",
    title: "Use a frontend framework",
    points: 1,
    level: "Minor",
    description: "Use a frontend framework.",
    requirements: [
      {
        group: "Frontend",
        items: [
          { kind: "Language", name: "JavaScript/TypeScript" },
          { kind: "Framework", name: "React / Vue / Angular / Svelte" },
        ],
      },
    ],
  },
  {
    id: "web-backend-framework",
    category: "Web",
    title: "Use a backend framework",
    points: 1,
    level: "Minor",
    description: "Use a backend framework.",
    requirements: [
      {
        group: "Backend",
        items: [
          { kind: "Language", name: "JavaScript/TypeScript, Python, or Ruby" },
          { kind: "Framework", name: "Express / Fastify / NestJS / Django / Flask / Ruby on Rails" },
        ],
      },
    ],
  },
  {
    id: "web-realtime",
    category: "Web",
    title: "Implement real-time features",
    points: 2,
    level: "Major",
    description: "Real-time updates across clients, handle connection/disconnection gracefully, and efficient message broadcasting using WebSockets or similar.",
    requirements: [
      {
        group: "Backend",
        items: [
          { kind: "Library/Protocol", name: "WebSockets (e.g., Socket.IO, ws)" },
        ],
      },
    ],
  },
  {
    id: "web-user-interaction",
    category: "Web",
    title: "Allow users to interact with other users",
    points: 2,
    level: "Major",
    description: "At minimum: basic chat (send/receive), profile system (view user info), and friends system (add/remove, see list).",
  },
  {
    id: "web-public-api",
    category: "Web",
    title: "Public API with secured key and rate limiting",
    points: 2,
    level: "Major",
    description: "Public API with secured API key, rate limiting, documentation, and at least 5 endpoints (GET/POST/PUT/DELETE).",
  },
  {
    id: "web-orm",
    category: "Web",
    title: "Use an ORM",
    points: 1,
    level: "Minor",
    description: "Use an ORM for the database.",
    requirements: [
      {
        group: "Backend",
        items: [
          { kind: "Library", name: "ORM (Prisma / TypeORM / Sequelize / SQLAlchemy)" },
        ],
      },
    ],
  },
  {
    id: "web-notifications",
    category: "Web",
    title: "Notification system for CRUD actions",
    points: 1,
    level: "Minor",
    description: "Complete notification system for all creation, update, and deletion actions.",
  },
  {
    id: "web-collab",
    category: "Web",
    title: "Real-time collaborative features",
    points: 1,
    level: "Minor",
    description: "Real-time collaborative features (shared workspaces, live editing, collaborative drawing, etc.).",
  },
  {
    id: "web-ssr",
    category: "Web",
    title: "Server-Side Rendering (SSR)",
    points: 1,
    level: "Minor",
    description: "Server-Side Rendering (SSR) for improved performance and SEO.",
    requirements: [
      {
        group: "Frontend",
        items: [
          { kind: "Framework", name: "Next.js / Nuxt.js / SvelteKit" },
        ],
      },
    ],
  },
  {
    id: "web-pwa",
    category: "Web",
    title: "Progressive Web App (PWA)",
    points: 1,
    level: "Minor",
    description: "Progressive Web App (PWA) with offline support and installability.",
    requirements: [
      {
        group: "Frontend",
        items: [
          { kind: "Platform/API", name: "Service Workers + Web App Manifest" },
        ],
      },
    ],
  },
  {
    id: "web-design-system",
    category: "Web",
    title: "Custom-made design system",
    points: 1,
    level: "Minor",
    description: "Custom design system with reusable components, color palette, typography, and icons (minimum 10 components).",
  },
  {
    id: "web-advanced-search",
    category: "Web",
    title: "Advanced search functionality",
    points: 1,
    level: "Minor",
    description: "Advanced search with filters, sorting, and pagination.",
  },
  {
    id: "web-file-upload",
    category: "Web",
    title: "File upload and management system",
    points: 1,
    level: "Minor",
    description: "Support multiple file types; client/server validation; secure storage with access control; preview; upload progress; delete uploads.",
  },
  {
    id: "a11y-compliance",
    category: "Accessibility & Internationalization",
    title: "Complete accessibility compliance (WCAG 2.1 AA)",
    points: 2,
    level: "Major",
    description: "WCAG 2.1 AA compliance with screen reader support, keyboard navigation, and assistive technologies.",
  },
  {
    id: "a11y-multilanguage",
    category: "Accessibility & Internationalization",
    title: "Support for multiple languages",
    points: 1,
    level: "Minor",
    description: "At least 3 languages, i18n system, language switcher, and all user-facing text translatable.",
  },
  {
    id: "a11y-rtl",
    category: "Accessibility & Internationalization",
    title: "Right-to-left (RTL) language support",
    points: 1,
    level: "Minor",
    description: "Support at least one RTL language, complete layout mirroring, RTL-specific adjustments, seamless switching.",
  },
  {
    id: "a11y-browsers",
    category: "Accessibility & Internationalization",
    title: "Support additional browsers",
    points: 1,
    level: "Minor",
    description: "Full compatibility with at least 2 additional browsers; test/fix features; document limitations; consistent UX.",
  },
  {
    id: "user-standard",
    category: "User Management",
    title: "Standard user management and authentication",
    points: 2,
    level: "Major",
    description: "Users can update profile info, upload avatar (default if none), add friends and see online status, and have a profile page.",
  },
  {
    id: "user-game-stats",
    category: "User Management",
    title: "Game statistics and match history",
    points: 1,
    level: "Minor",
    description: "Track game stats (wins/losses/ranking/level), match history (1v1 dates/results/opponents), achievements/progression, leaderboard integration.",
  },
  {
    id: "user-oauth",
    category: "User Management",
    title: "OAuth 2.0 authentication",
    points: 1,
    level: "Minor",
    description: "Implement OAuth 2.0 authentication (Google, GitHub, 42, etc.).",
  },
  {
    id: "user-advanced-permissions",
    category: "User Management",
    title: "Advanced permissions system",
    points: 2,
    level: "Major",
    description: "View, edit, and delete users (CRUD), roles management, and role-based views/actions.",
  },
  {
    id: "user-organization",
    category: "User Management",
    title: "Organization system",
    points: 2,
    level: "Major",
    description: "Create, edit, delete organizations; add/remove users; view orgs and perform actions (minimum: create, read, update).",
  },
  {
    id: "user-2fa",
    category: "User Management",
    title: "Two-factor authentication (2FA)",
    points: 1,
    level: "Minor",
    description: "Implement a complete 2FA system for users.",
  },
  {
    id: "user-analytics",
    category: "User Management",
    title: "User activity analytics dashboard",
    points: 1,
    level: "Minor",
    description: "User activity analytics and insights dashboard.",
  },
  {
    id: "ai-opponent",
    category: "Artificial Intelligence",
    title: "AI opponent for games",
    points: 2,
    level: "Major",
    description: "Challenging AI that can win occasionally, human-like behavior, supports customization if implemented, and explainable during evaluation.",
  },
  {
    id: "ai-rag",
    category: "Artificial Intelligence",
    title: "Retrieval-Augmented Generation (RAG) system",
    points: 2,
    level: "Major",
    description: "Interact with a large dataset; users ask questions and get relevant answers with context retrieval and generation.",
  },
  {
    id: "ai-llm-interface",
    category: "Artificial Intelligence",
    title: "LLM system interface",
    points: 2,
    level: "Major",
    description: "Generate text/images, handle streaming responses properly, and implement error handling and rate limiting.",
  },
  {
    id: "ai-recommendation",
    category: "Artificial Intelligence",
    title: "Recommendation system",
    points: 2,
    level: "Major",
    description: "Personalized recommendations based on user behavior using collaborative or content-based filtering that improves over time.",
  },
  {
    id: "ai-moderation",
    category: "Artificial Intelligence",
    title: "Content moderation AI",
    points: 1,
    level: "Minor",
    description: "Content moderation AI (auto moderation, auto deletion, auto warning, etc.).",
  },
  {
    id: "ai-voice",
    category: "Artificial Intelligence",
    title: "Voice/speech integration",
    points: 1,
    level: "Minor",
    description: "Voice/speech integration for accessibility or interaction.",
  },
  {
    id: "ai-sentiment",
    category: "Artificial Intelligence",
    title: "Sentiment analysis",
    points: 1,
    level: "Minor",
    description: "Sentiment analysis for user-generated content.",
  },
  {
    id: "ai-image",
    category: "Artificial Intelligence",
    title: "Image recognition and tagging",
    points: 1,
    level: "Minor",
    description: "Image recognition and tagging system.",
  },
  {
    id: "security-waf-vault",
    category: "Cybersecurity",
    title: "WAF/ModSecurity + HashiCorp Vault",
    points: 2,
    level: "Major",
    description: "Configure strict ModSecurity/WAF and manage secrets in HashiCorp Vault (encrypted and isolated).",
    requirements: [
      {
        group: "DevOps",
        items: [
          { kind: "Tool", name: "ModSecurity (WAF)" },
          { kind: "Tool", name: "HashiCorp Vault" },
        ],
      },
    ],
  },
  {
    id: "game-web",
    category: "Gaming & UX",
    title: "Complete web-based game",
    points: 2,
    level: "Major",
    description: "Players can play against each other in live matches with clear rules and win/loss conditions.",
    requirements: [
      {
        group: "Frontend",
        items: [
          { kind: "Language", name: "JavaScript/TypeScript" },
          { kind: "Library", name: "Canvas/WebGL rendering" },
        ],
      },
      {
        group: "Backend",
        items: [
          { kind: "Service", name: "Game state synchronization" },
        ],
      },
    ],
  },
  {
    id: "game-remote",
    category: "Gaming & UX",
    title: "Remote players (real-time multiplayer)",
    points: 2,
    level: "Major",
    description: "Two players on separate computers in real-time with graceful latency/disconnection handling and reconnection logic.",
    requirements: [
      {
        group: "Backend",
        items: [
          { kind: "Library/Protocol", name: "WebSockets (e.g., Socket.IO, ws)" },
          { kind: "Service", name: "Session management & reconnection logic" },
        ],
      },
    ],
  },
  {
    id: "game-multiplayer3",
    category: "Gaming & UX",
    title: "Multiplayer 3+",
    points: 2,
    level: "Major",
    description: "Support three or more simultaneous players with fair gameplay and proper synchronization.",
    requirements: [
      {
        group: "Backend",
        items: [
          { kind: "Service", name: "Matchmaking & room orchestration" },
          { kind: "Library/Protocol", name: "Real-time messaging" },
        ],
      },
    ],
  },
  {
    id: "game-second",
    category: "Gaming & UX",
    title: "Add another game with history and matchmaking",
    points: 2,
    level: "Major",
    description: "Second distinct game with user history/statistics and matchmaking, maintaining performance and responsiveness.",
  },
  {
    id: "game-3d",
    category: "Gaming & UX",
    title: "Advanced 3D graphics",
    points: 2,
    level: "Major",
    description: "Create an immersive 3D environment with advanced rendering techniques, smooth performance, and user interaction.",
    requirements: [
      {
        group: "Frontend",
        items: [
          { kind: "Library", name: "Three.js / Babylon.js" },
          { kind: "API", name: "WebGL" },
        ],
      },
    ],
  },
  {
    id: "game-advanced-chat",
    category: "Gaming & UX",
    title: "Advanced chat features",
    points: 1,
    level: "Minor",
    description: "Block users, invite users to play, game/tournament notifications, profile access, chat history, typing indicators/read receipts.",
  },
  {
    id: "game-tournament",
    category: "Gaming & UX",
    title: "Tournament system",
    points: 1,
    level: "Minor",
    description: "Matchup order and bracket system, track who plays whom, matchmaking, registration and management.",
  },
  {
    id: "game-customization",
    category: "Gaming & UX",
    title: "Game customization options",
    points: 1,
    level: "Minor",
    description: "Power-ups/attacks/special abilities, different maps/themes, customizable settings with default options.",
    requirements: [
      {
        group: "Frontend",
        items: [
          { kind: "Library", name: "State management for settings" },
        ],
      },
      {
        group: "Backend",
        items: [
          { kind: "Service", name: "Persisted game settings" },
        ],
      },
    ],
  },
  {
    id: "game-gamification",
    category: "Gaming & UX",
    title: "Gamification system",
    points: 1,
    level: "Minor",
    description: "Implement at least 3 of achievements/badges/leaderboards/XP or level/daily challenges/rewards; persistent; visual feedback; clear progression rules.",
    requirements: [
      {
        group: "Backend",
        items: [
          { kind: "Service", name: "Achievements/XP tracking" },
          { kind: "Storage", name: "Persistent user progression" },
        ],
      },
      {
        group: "Frontend",
        items: [
          { kind: "UI", name: "Progress feedback (badges, leaderboards)" },
        ],
      },
    ],
  },
  {
    id: "game-spectator",
    category: "Gaming & UX",
    title: "Spectator mode",
    points: 1,
    level: "Minor",
    description: "Allow users to watch ongoing games with real-time updates (optional spectator chat).",
  },
  {
    id: "devops-elk",
    category: "Devops",
    title: "Log management with ELK",
    points: 2,
    level: "Major",
    description: "Elasticsearch to store/index logs, Logstash to collect/transform, Kibana for dashboards, retention/archiving, secured access.",
    requirements: [
      {
        group: "DevOps",
        items: [
          { kind: "Tool", name: "Elasticsearch" },
          { kind: "Tool", name: "Logstash" },
          { kind: "Tool", name: "Kibana" },
        ],
      },
    ],
  },
  {
    id: "devops-monitoring",
    category: "Devops",
    title: "Monitoring with Prometheus + Grafana",
    points: 2,
    level: "Major",
    description: "Prometheus metrics collection with exporters/integrations, Grafana dashboards, alerting rules, secured access.",
    requirements: [
      {
        group: "DevOps",
        items: [
          { kind: "Tool", name: "Prometheus" },
          { kind: "Tool", name: "Grafana" },
        ],
      },
    ],
  },
  {
    id: "devops-microservices",
    category: "Devops",
    title: "Backend as microservices",
    points: 2,
    level: "Major",
    description: "Loosely-coupled services with clear interfaces using REST or message queues; each service has a single responsibility.",
  },
  {
    id: "devops-health",
    category: "Devops",
    title: "Health check & status page with backups",
    points: 1,
    level: "Minor",
    description: "Health check and status page system with automated backups and disaster recovery procedures.",
  },
  {
    id: "data-analytics",
    category: "Data & Analytics",
    title: "Advanced analytics dashboard",
    points: 2,
    level: "Major",
    description: "Interactive charts/graphs, real-time data updates, export (PDF/CSV/etc), customizable date ranges and filters.",
  },
  {
    id: "data-import-export",
    category: "Data & Analytics",
    title: "Data export and import",
    points: 1,
    level: "Minor",
    description: "Export data in multiple formats (JSON/CSV/XML/etc) and import with validation and bulk operations.",
  },
  {
    id: "data-gdpr",
    category: "Data & Analytics",
    title: "GDPR compliance features",
    points: 1,
    level: "Minor",
    description: "Allow data requests, data deletion with confirmation, export user data, and confirmation emails.",
  },
  {
    id: "blockchain-tournament",
    category: "Blockchain",
    title: "Store tournament scores on blockchain",
    points: 2,
    level: "Major",
    description: "Use Avalanche and Solidity smart contracts on a test blockchain to record/manage/retrieve tournament scores with data integrity.",
  },
  {
    id: "blockchain-icp",
    category: "Blockchain",
    title: "ICP backend",
    points: 1,
    level: "Minor",
    description: "Backend that runs on the Internet Computer Protocol (ICP).",
  },
  {
    id: "custom-major",
    category: "Modules of choice",
    title: "Custom module (major)",
    points: 2,
    level: "Major",
    description: "Substantial custom module with technical complexity; justify why chosen, challenges, value, and why it is Major.",
  },
  {
    id: "custom-minor",
    category: "Modules of choice",
    title: "Custom module (minor)",
    points: 1,
    level: "Minor",
    description: "Smaller custom module with justification similar to Major (scope and value).",
  },
];

const mandatoryRequirements = [
  {
    group: "Frontend",
    items: [
      { kind: "Requirement", name: "Responsive, accessible UI" },
      { kind: "Requirement", name: "CSS framework or styling solution" },
    ],
  },
  {
    group: "Backend",
    items: [
      { kind: "Requirement", name: "HTTPS everywhere" },
      { kind: "Requirement", name: "Input validation (server-side)" },
      { kind: "Requirement", name: "Basic user management (signup/login)" },
      { kind: "Requirement", name: "Secure password storage (hash + salt)" },
    ],
  },
  {
    group: "Database",
    items: [
      { kind: "Requirement", name: "Database with clear schema and relations" },
    ],
  },
  {
    group: "DevOps",
    items: [
      { kind: "Requirement", name: "Containerized deployment (single command)" },
    ],
  },
  {
    group: "Compliance",
    items: [
      { kind: "Requirement", name: "Privacy Policy page" },
      { kind: "Requirement", name: "Terms of Service page" },
      { kind: "Requirement", name: "Multi-user support" },
      { kind: "Requirement", name: "Chrome compatibility" },
      { kind: "Requirement", name: "No console warnings/errors" },
    ],
  },
  {
    group: "Project",
    items: [
      { kind: "Requirement", name: ".env with .env.example (secrets not committed)" },
      { kind: "Requirement", name: "Git with clear commit messages" },
    ],
  },
];

const mandatoryFunctionalities = [
  {
    category: "Mandatory",
    items: [
      "Web application with frontend, backend, and database",
      "User signup/login (email + password minimum)",
      "Multi-user support with concurrent usage",
      "Input validation on frontend and backend",
      "Privacy Policy and Terms of Service pages",
      "Containerized deployment (single command)",
    ],
  },
];

const state = {
  selected: new Set(),
  search: "",
  category: "all",
};

const elements = {
  moduleList: document.getElementById("moduleList"),
  totalPoints: document.getElementById("totalPoints"),
  pointsHint: document.getElementById("pointsHint"),
  selectedCount: document.getElementById("selectedCount"),
  selectedBreakdown: document.getElementById("selectedBreakdown"),
  progressBar: document.getElementById("progressBar"),
  searchInput: document.getElementById("searchInput"),
  categoryFilter: document.getElementById("categoryFilter"),
  stackList: document.getElementById("stackList"),
  functionalityList: document.getElementById("functionalityList"),
  openStackChooser: document.getElementById("openStackChooser"),
  generateMarkdown: document.getElementById("generateMarkdown"),
  getConfigCode: document.getElementById("getConfigCode"),
  openConfigInput: document.getElementById("openConfigInput"),
  stackModal: document.getElementById("stackModal"),
  stackChooserForm: document.getElementById("stackChooserForm"),
  stackChooserFields: document.getElementById("stackChooserFields"),
  closeStackChooser: document.getElementById("closeStackChooser"),
  cancelStackChooser: document.getElementById("cancelStackChooser"),
  configModal: document.getElementById("configModal"),
  closeConfigInput: document.getElementById("closeConfigInput"),
  cancelConfigInput: document.getElementById("cancelConfigInput"),
  configForm: document.getElementById("configForm"),
  configCodeInput: document.getElementById("configCodeInput"),
};

const categories = [...new Set(modules.map((module) => module.category))];
const stackSelections = new Map();

const predefinedOptions = new Map([
  ["Containerized deployment (single command)", ["Docker", "Podman", "Docker Compose"]],
  ["Database with clear schema and relations", ["PostgreSQL", "MySQL", "SQLite", "MariaDB"]],
  ["CSS framework or styling solution", ["Tailwind CSS", "Bootstrap", "Material UI", "Styled Components"]],
  ["Input validation (server-side)", ["Zod", "Joi", "Yup", "class-validator"]],
  ["Secure password storage (hash + salt)", ["bcrypt", "argon2", "scrypt"]],
  ["WebSockets (e.g., Socket.IO, ws)", ["Socket.IO", "ws", "uWebSockets.js"]],
  ["ORM (Prisma / TypeORM / Sequelize / SQLAlchemy)", ["Prisma", "TypeORM", "Sequelize", "SQLAlchemy"]],
  ["Framework", ["React", "Vue", "Angular", "Svelte", "Next.js", "Nuxt.js", "SvelteKit"]],
  ["Service Workers + Web App Manifest", ["Workbox", "Custom Service Worker"]],
  ["ModSecurity (WAF)", ["ModSecurity", "Coraza"]],
  ["HashiCorp Vault", ["Vault", "AWS Secrets Manager", "Doppler"]],
  ["Elasticsearch", ["Elasticsearch", "OpenSearch"]],
  ["Grafana", ["Grafana", "Kibana"]],
]);

function populateCategories() {
  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    elements.categoryFilter.appendChild(option);
  });
}

function renderModules() {
  const filtered = modules.filter((module) => {
    const matchesSearch = module.title.toLowerCase().includes(state.search) ||
      module.category.toLowerCase().includes(state.search);
    const matchesCategory = state.category === "all" || module.category === state.category;
    return matchesSearch && matchesCategory;
  });

  if (!filtered.length) {
    elements.moduleList.innerHTML = `<div class="empty">No modules match your filters.</div>`;
    return;
  }

  const grouped = filtered.reduce((acc, module) => {
    acc[module.category] = acc[module.category] || [];
    acc[module.category].push(module);
    return acc;
  }, {});

  elements.moduleList.innerHTML = Object.entries(grouped)
    .map(([category, list]) => {
      const items = list
        .map((module) => {
          const checked = state.selected.has(module.id) ? "checked" : "";
          return `
            <label class="module">
              <input type="checkbox" data-id="${module.id}" ${checked} />
              <div>
                <span class="module-title">${module.title}</span>
                <span class="module-desc">${module.description}</span>
              </div>
              <span class="tag ${module.level.toLowerCase()}">${module.level} • ${module.points}pt</span>
            </label>
          `;
        })
        .join("");

      return `
        <section class="category">
          <h2>${category}</h2>
          <div class="modules">${items}</div>
        </section>
      `;
    })
    .join("");
}

function updateStats() {
  const selectedModules = modules.filter((module) => state.selected.has(module.id));
  const total = selectedModules.reduce((sum, module) => sum + module.points, 0);
  const majorCount = selectedModules.filter((module) => module.level === "Major").length;
  const minorCount = selectedModules.filter((module) => module.level === "Minor").length;

  elements.totalPoints.textContent = total;
  elements.pointsHint.textContent = `${total} / ${REQUIRED_POINTS} points`;
  elements.selectedCount.textContent = selectedModules.length;
  elements.selectedBreakdown.textContent = `${majorCount} Major • ${minorCount} Minor`;

  const progress = Math.min(total / REQUIRED_POINTS, 1) * 100;
  elements.progressBar.style.width = `${progress}%`;
  elements.progressBar.parentElement.setAttribute("aria-valuenow", total.toString());

  const { nonTechItems, groupMap } = buildStackData(selectedModules);
  updateStackPanel(groupMap);
  updateFunctionalityPanel(selectedModules, nonTechItems);
}

function buildStackData(selectedModules) {
  const groupMap = new Map();
  const nonTechItems = [];

  const pushRequirement = (requirement) => {
    if (!groupMap.has(requirement.group)) {
      groupMap.set(requirement.group, new Map());
    }
    const kindMap = groupMap.get(requirement.group);
    requirement.items.forEach((item) => {
      const options = getStackOptions(item.name);
      const allowSelfMade = shouldOfferSelfMade(item.kind);
      if (options.length === 0 && allowSelfMade) {
        nonTechItems.push({ category: "Mandatory", title: item.name });
        return;
      }
      if (!kindMap.has(item.kind)) {
        kindMap.set(item.kind, new Set());
      }
      kindMap.get(item.kind).add(item.name);
    });
  };

  mandatoryRequirements.forEach(pushRequirement);

  selectedModules.forEach((module) => {
    if (!module.requirements) {
      return;
    }
    module.requirements.forEach(pushRequirement);
  });

  applyStackImplications(groupMap);
  return { groupMap, nonTechItems };
}

function updateStackPanel(groupMap) {
  renderStackChooser(groupMap);

  if (groupMap.size === 0) {
    elements.stackList.innerHTML = "<div class=\"empty\">No stack requirements selected yet.</div>";
    return;
  }

  const groups = [...groupMap.entries()]
    .map(([group, kindMap]) => {
      const items = [...kindMap.entries()]
        .map(([kind, names]) => {
          const list = [...names]
            .map((name) => resolveStackSelection(group, kind, name))
            .join(", ");
          return `
            <li class="stack-item">
              <strong>${kind}</strong>
              <span>${list}</span>
            </li>
          `;
        })
        .join("");

      return `
        <section class="stack-group">
          <h3>${group}</h3>
          <ul class="stack-items">${items}</ul>
        </section>
      `;
    })
    .join("");

  elements.stackList.innerHTML = groups;
}

function resolveStackSelection(group, kind, name) {
  const key = buildStackKey(group, kind, name);
  return stackSelections.get(key) || name;
}

function buildStackKey(group, kind, name) {
  return `${group}||${kind}||${name}`;
}

function getStackOptions(name) {
  if (predefinedOptions.has(name)) {
    return predefinedOptions.get(name);
  }
  if (name.includes(" / ")) {
    return name.split(" / ").map((value) => value.trim());
  }
  if (name.includes(" or ")) {
    return name
      .replace(/\s+or\s+/g, ", ")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean);
  }
  return [];
}

function shouldOfferSelfMade(kind) {
  const blockedKinds = [
    "Language",
    "Framework",
    "Library",
    "Library/Protocol",
    "Library/API",
    "Platform/API",
    "API",
    "Tool",
  ];
  return !blockedKinds.includes(kind);
}

function renderStackChooser(groupMap) {
  const sections = [];

  groupMap.forEach((kindMap, group) => {
    const fields = [];
    kindMap.forEach((names, kind) => {
      names.forEach((name) => {
        const options = getStackOptions(name);
        const hasOptions = options.length > 0;
        const offerSelfMade = shouldOfferSelfMade(kind);
        const baseOptions = hasOptions ? options : [];
        const optionsWithCustom = offerSelfMade
          ? ["Self-made", ...baseOptions, "Custom"]
          : [...baseOptions, "Custom"];
        const key = buildStackKey(group, kind, name);
        const current = stackSelections.get(key) || optionsWithCustom[0];
        const optionMarkup = optionsWithCustom
          .map((option) => {
            const selected = option === current ? "selected" : "";
            return `<option value="${option}" ${selected}>${option}</option>`;
          })
          .join("");
        const customKey = `${key}__custom`;
        const currentCustom = stackSelections.get(customKey) || "";
        fields.push(`
          <div class="chooser-field">
            <label>${group} · ${kind} — ${name}</label>
            <select name="${key}">${optionMarkup}</select>
            <input type="text" name="${customKey}" placeholder="Type custom tech" value="${currentCustom}" />
          </div>
        `);
      });
    });

    if (fields.length > 0) {
      sections.push(`
        <section class="chooser-group">
          <h3>${group}</h3>
          ${fields.join("")}
        </section>
      `);
    }
  });

  elements.stackChooserFields.innerHTML = sections.length
    ? sections.join("")
    : "<div class=\"empty\">No tech choices are required for the current selection.</div>";
}

function applyStackImplications(groupMap) {
  const removeItems = (group, kind, names) => {
    const groupEntry = groupMap.get(group);
    if (!groupEntry) {
      return;
    }
    const kindSet = groupEntry.get(kind);
    if (!kindSet) {
      return;
    }
    names.forEach((name) => kindSet.delete(name));
    if (kindSet.size === 0) {
      groupEntry.delete(kind);
    }
    if (groupEntry.size === 0) {
      groupMap.delete(group);
    }
  };

  const frontend = groupMap.get("Frontend");
  if (frontend) {
    const librarySet = frontend.get("Library");
    if (librarySet) {
      const hasHighLevel3D =
        librarySet.has("Three.js / Babylon.js") ||
        librarySet.has("Three.js") ||
        librarySet.has("Babylon.js");
      if (hasHighLevel3D) {
        librarySet.delete("Canvas/WebGL rendering");
      }
      if (librarySet.size === 0) {
        frontend.delete("Library");
      }
    }

    const apiSet = frontend.get("API");
    if (apiSet) {
      const hasHighLevel3D =
        (librarySet &&
          (librarySet.has("Three.js / Babylon.js") ||
            librarySet.has("Three.js") ||
            librarySet.has("Babylon.js"))) ||
        false;
      if (hasHighLevel3D) {
        apiSet.delete("WebGL");
      }
      if (apiSet.size === 0) {
        frontend.delete("API");
      }
    }

    const languageSet = frontend.get("Language");
    if (languageSet) {
      if (languageSet.has("JavaScript/TypeScript (depending on framework)") && languageSet.has("JavaScript/TypeScript")) {
        languageSet.delete("JavaScript/TypeScript");
      }
      if (languageSet.size === 0) {
        frontend.delete("Language");
      }
    }
  }

  const fullStack = groupMap.get("Full-stack");
  if (fullStack) {
    const frameworkSet = fullStack.get("Framework");
    const hasFullStackFramework = frameworkSet && frameworkSet.size > 0;
    if (hasFullStackFramework) {
      removeItems("Frontend", "Framework", [
        "React / Vue / Angular / Svelte",
        "Next.js / Nuxt.js / SvelteKit",
      ]);
      removeItems("Backend", "Framework", ["Express / Fastify / NestJS / Django / Flask / Ruby on Rails"]);

      const backend = groupMap.get("Backend");
      if (backend) {
        backend.set("Language", new Set(["JavaScript/TypeScript"]));
      }
    }
  }

  const backend = groupMap.get("Backend");
  if (backend) {
    const protocolSet = backend.get("Library/Protocol");
    if (protocolSet && protocolSet.has("WebSockets (e.g., Socket.IO, ws)")) {
      removeItems("Backend", "Library/Protocol", ["Real-time messaging"]);
    }
  }
}

function updateFunctionalityPanel(selectedModules, nonTechRequirements = []) {
  const grouped = selectedModules.reduce((acc, module) => {
    acc[module.category] = acc[module.category] || [];
    acc[module.category].push(module);
    return acc;
  }, {});

  mandatoryFunctionalities.forEach((entry) => {
    grouped[entry.category] = grouped[entry.category] || [];
    entry.items.forEach((item) => {
      grouped[entry.category].push({ title: item });
    });
  });

  nonTechRequirements.forEach((item) => {
    grouped[item.category] = grouped[item.category] || [];
    grouped[item.category].push({ title: item.title });
  });

  if (Object.keys(grouped).length === 0) {
    elements.functionalityList.innerHTML = "<div class=\"empty\">No functionalities selected yet.</div>";
    return;
  }

  const content = Object.entries(grouped)
    .map(([category, list]) => {
      const items = list
        .map((module) => `<li>${module.title}</li>`)
        .join("");
      return `
        <section class="functionality-group">
          <h3>${category}</h3>
          <ul class="functionality-items">${items}</ul>
        </section>
      `;
    })
    .join("");

  elements.functionalityList.innerHTML = content;
}

function generateMarkdown() {
  const selectedModules = modules.filter((module) => state.selected.has(module.id));
  const total = selectedModules.reduce((sum, module) => sum + module.points, 0);
  const majorCount = selectedModules.filter((module) => module.level === "Major").length;
  const minorCount = selectedModules.filter((module) => module.level === "Minor").length;
  const { groupMap, nonTechItems } = buildStackData(selectedModules);

  const stackLines = [];
  groupMap.forEach((kindMap, group) => {
    stackLines.push(`- ${group}`);
    kindMap.forEach((names, kind) => {
      const list = [...names].map((name) => resolveStackSelection(group, kind, name)).join(", ");
      stackLines.push(`  - ${kind}: ${list}`);
    });
  });

  const functionalityLines = [];
  const grouped = selectedModules.reduce((acc, module) => {
    acc[module.category] = acc[module.category] || [];
    acc[module.category].push(module);
    return acc;
  }, {});

  mandatoryFunctionalities.forEach((entry) => {
    grouped[entry.category] = grouped[entry.category] || [];
    entry.items.forEach((item) => {
      grouped[entry.category].push({ title: item });
    });
  });

  nonTechItems.forEach((item) => {
    grouped[item.category] = grouped[item.category] || [];
    grouped[item.category].push({ title: item.title });
  });

  Object.entries(grouped).forEach(([category, list]) => {
    functionalityLines.push(`### ${category}`);
    list.forEach((item) => {
      functionalityLines.push(`- [ ] ${item.title}`);
    });
    functionalityLines.push("");
  });

  const moduleLines = [];
  const moduleGroups = selectedModules.reduce((acc, module) => {
    acc[module.category] = acc[module.category] || [];
    acc[module.category].push(module);
    return acc;
  }, {});

  Object.entries(moduleGroups).forEach(([category, list]) => {
    moduleLines.push(`### ${category}`);
    list.forEach((module) => {
      moduleLines.push(`- [ ] ${module.title} — ${module.description}`);
    });
    moduleLines.push("");
  });

  const markdown = [
    `# Module Summary`,
    ``,
    `**Total points:** ${total}`,
    `**Modules:** ${selectedModules.length} (Major: ${majorCount}, Minor: ${minorCount})`,
    ``,
    `## Tech stack`,
    ...(stackLines.length ? stackLines : ["- None"]),
    ``,
    `## Functionalities`,
    ...functionalityLines,
    `## Selected modules`,
    ...moduleLines,
    `## Config`,
    `Config code: ${encodeConfig()}`,
    `Module picker : https://github.com/b-h-12/transcendence_module_picker`,
  ].join("\n");

  const blob = new Blob([markdown], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "MODULE.md";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function encodeConfig() {
  const payload = {
    v: 1,
    selected: [...state.selected],
  };
  const json = JSON.stringify(payload);
  const base64 = btoa(unescape(encodeURIComponent(json)));
  const base64url = base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return `BHA-${base64url}`;
}

function decodeConfig(code) {
  if (!code || !code.startsWith("BHA-")) {
    throw new Error("Invalid code prefix");
  }
  const payload = code.slice(4).replace(/-/g, "+").replace(/_/g, "/");
  const padded = payload.padEnd(Math.ceil(payload.length / 4) * 4, "=");
  const json = decodeURIComponent(escape(atob(padded)));
  return JSON.parse(json);
}

function applyConfig(code) {
  const data = decodeConfig(code.trim());
  if (!data || !Array.isArray(data.selected)) {
    throw new Error("Invalid config data");
  }
  state.selected = new Set(data.selected);
  renderModules();
  updateStats();
}

function toggleModule(id, checked) {
  if (checked) {
    state.selected.add(id);
  } else {
    state.selected.delete(id);
  }
  updateStats();
}

function bindEvents() {
  elements.moduleList.addEventListener("change", (event) => {
    const target = event.target;
    if (target instanceof HTMLInputElement && target.dataset.id) {
      toggleModule(target.dataset.id, target.checked);
    }
  });

  elements.searchInput.addEventListener("input", (event) => {
    state.search = event.target.value.trim().toLowerCase();
    renderModules();
  });

  elements.categoryFilter.addEventListener("change", (event) => {
    state.category = event.target.value;
    renderModules();
  });

  elements.generateMarkdown.addEventListener("click", generateMarkdown);

  elements.getConfigCode.addEventListener("click", () => {
    const code = encodeConfig();
    navigator.clipboard?.writeText(code).catch(() => {});
    alert(`Config code copied to clipboard:\n\n${code}`);
  });

  elements.openConfigInput.addEventListener("click", () => {
    elements.configModal.classList.add("open");
    elements.configModal.setAttribute("aria-hidden", "false");
    elements.configCodeInput.value = "";
  });

  const closeConfigModal = () => {
    elements.configModal.classList.remove("open");
    elements.configModal.setAttribute("aria-hidden", "true");
  };

  elements.closeConfigInput.addEventListener("click", closeConfigModal);
  elements.cancelConfigInput.addEventListener("click", closeConfigModal);
  elements.configModal.addEventListener("click", (event) => {
    if (event.target === elements.configModal) {
      closeConfigModal();
    }
  });

  elements.configForm.addEventListener("submit", (event) => {
    event.preventDefault();
    try {
      applyConfig(elements.configCodeInput.value);
      closeConfigModal();
    } catch (error) {
      alert("Invalid config code.");
    }
  });

  elements.openStackChooser.addEventListener("click", () => {
    elements.stackModal.classList.add("open");
    elements.stackModal.setAttribute("aria-hidden", "false");
  });

  const closeModal = () => {
    elements.stackModal.classList.remove("open");
    elements.stackModal.setAttribute("aria-hidden", "true");
  };

  elements.closeStackChooser.addEventListener("click", closeModal);
  elements.cancelStackChooser.addEventListener("click", closeModal);
  elements.stackModal.addEventListener("click", (event) => {
    if (event.target === elements.stackModal) {
      closeModal();
    }
  });

  elements.stackChooserForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(elements.stackChooserForm);
    const raw = new Map();
    formData.forEach((value, key) => {
      raw.set(key, value.toString());
    });

    raw.forEach((value, key) => {
      if (key.endsWith("__custom")) {
        return;
      }
      const customValue = raw.get(`${key}__custom`);
      if (value === "Custom" && customValue && customValue.trim()) {
        stackSelections.set(key, `Custom: ${customValue.trim()}`);
      } else {
        stackSelections.set(key, value);
      }
    });
    closeModal();
    updateStats();
  });
}

populateCategories();
renderModules();
updateStats();
bindEvents();
