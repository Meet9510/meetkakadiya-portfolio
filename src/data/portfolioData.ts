export interface ProjectCaseStudy {
  slug: string;
  index: string;
  category: string;
  title: string;
  tagline: string;
  shortDesc: string;
  browserHost: string;
  image: string;
  imageAlt: string;
  footerLabel: string;
  featured?: boolean;
  isMvp?: boolean;
  githubUrl?: string;
  liveUrl?: string;
  metrics: string[];
  opportunity: string;
  engineeringRole: string;
  specs: { label: string; value: string }[];
  biggerPicture: string;
}

export interface ArchiveBuild {
  id: string;
  index: string;
  category: 'ml' | 'systems' | 'mobile';
  categoryLabel: string;
  eyebrow: string;
  title: string;
  shortDesc: string;
  metricBadge: string;
  image: string;
  linkLabel: string;
  href: string;
  external?: boolean;
}

export interface ThinkingTrack {
  id: string;
  code: string;
  eyebrow: string;
  title: string;
  summary: string;
  capabilities: string;
  steps: string[];
  linkLabel: string;
  linkHref: string;
}

export const PROFILE = {
  name: 'Meet Kakadiya',
  fullName: 'Meet R. Kakadiya',
  firstName: 'Meet',
  lastName: 'Kakadiya',
  email: 'meetkakadiya03@gmail.com',
  phone: '+91 9510244698',
  location: 'Surat, India',
  university: 'Uka Tarsadia University',
  degree: 'B.Tech in Computer Engineering',
  siteUrl: 'https://meetkakadiya.vercel.app',
  github: 'https://github.com/Meet9510',
  linkedin: 'https://www.linkedin.com/in/meet-kakadiya-9a0498317',
  studioBrand: 'Kakadiya Graphic',
  studioUrl: 'https://kakadiyagraphics.vercel.app/',
};

export const PROOF_STATS = [
  {
    value: '12.5M',
    suffix: '+',
    label: 'business records resolved under strict out-of-core memory ceilings',
  },
  {
    value: '0.9787',
    suffix: '',
    label: 'ROC-AUC fraud detection scoring in under 15 ms per transaction',
  },
  {
    value: '300',
    suffix: '+',
    label: 'active players hosted at $0 cloud cost via distributed lease locks',
  },
];

export const SIGNAL_MODES = [
  {
    id: 'systems',
    code: '01 / 03',
    label: 'Systems',
    modeTag: 'ARCHITECTURE',
    title: 'How distributed components survive reality',
    description:
      'Mutual-exclusion lease locks, WebSocket telemetry, memory budgets, and process recovery—engineered from first principles so systems stay deterministic under pressure.',
    linkLabel: 'Explore ZEROTRACE architecture',
    linkHref: '/work/zerotrace',
  },
  {
    id: 'models',
    code: '02 / 03',
    label: 'Models',
    modeTag: 'TRAINING',
    title: 'How models actually learn, generalize, and serve',
    description:
      'Beyond notebook metrics. Feature ratios, leakage-safe SMOTE, 100-trial Optuna optimization, SHAP attribution, and <15 ms real-time decisioning.',
    linkLabel: 'Inspect Sentinel AI benchmarks',
    linkHref: '/work/sentinel-ai',
  },
  {
    id: 'reality',
    code: '03 / 03',
    label: 'First Principles',
    modeTag: 'CONSTRAINTS',
    title: 'Wide engineering across math, graphics, and scale',
    description:
      'From Google OR-Tools CP-SAT scheduling and WebGL2 closed-form diamond optics to 22.7T-pair inverted blocking—one wide mental model across stacks.',
    linkLabel: 'Inspect all case studies',
    linkHref: '/work',
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'sentinel-ai',
    index: '01',
    category: 'Applied ML & Explainability',
    title: 'Sentinel AI',
    tagline: 'Real-Time Fraud Detection & SHAP Risk Intelligence',
    shortDesc:
      'End-to-end IEEE-CIS fraud engine (590,540 rows) tuned across 100 Optuna trials with SMOTE—reaching 0.9787 ROC-AUC, 84.9% F1, and <15 ms latency with SHAP waterfalls.',
    browserHost: 'sentinelai-seven.vercel.app',
    image: '/images/sentinel-dark-banner.png',
    imageAlt: 'Sentinel AI Fraud Intelligence Architecture',
    footerLabel: 'LIGHTGBM · OPTUNA · SMOTE · SHAP · STREAMLIT',
    featured: true,
    githubUrl: 'https://github.com/Meet9510/FraudDetection_Meet-R-Kakadiya',
    liveUrl: 'https://sentinelai-seven.vercel.app/',
    metrics: ['0.9787 ROC-AUC', '84.9% F1', '~12 ms Latency', '590,540 Txns', '100 Optuna Trials'],
    opportunity:
      'Rule-based payment engines suffer from high false declines while missing adaptive fraud rings. Across 590,540 IEEE-CIS transactions, only 3.5% (20,663 rows) are fraudulent—rendering raw accuracy useless and unattributed tree predictions opaque to risk analysts.',
    engineeringRole:
      'Joined 394 transaction columns with 41 identity signals, dropped >50% sparse fields, engineered 6 behavioral ratios (LogTransactionAmt, AmtToMeanRatio, HourOfDay, DeviceRisk, EmailDomainRisk, Card1AmtRatio), applied RobustScaler and training-only SMOTE to eliminate leakage, optimized LightGBM across 100 Optuna TPE trials, and shipped a multi-page SHAP console.',
    specs: [
      {
        label: 'Dataset Scale',
        value: '590,540 transactions (394 cols) + 144,233 identity records (41 cols); 3.5% fraud imbalance (20,663 fraud vs. 569,877 legitimate).',
      },
      {
        label: 'Model Benchmark',
        value: 'Tuned LightGBM reached 0.9787 ROC-AUC, 0.8490 PR-AUC, 86.7% Precision, 83.1% Recall, and 84.9% F1—outperforming XGBoost (0.8616 AUC / 50.3% F1) and Isolation Forest (0.7355 AUC / 7.9% F1).',
      },
      {
        label: 'Inference & Cost Policy',
        value: '~12 ms (<15 ms) per transaction; Risk Policy Optimizer sweeps thresholds (5%–95%), blocking ~$4.2M fraud capital at 0.45 threshold on a 3K validation slice (~$3.6M net shield value).',
      },
      {
        label: 'Explainability & Console',
        value: 'SHAP TreeExplainer global rankings + per-transaction waterfall breakdowns across Command Center, Threat Simulator, Policy Optimizer, and Audit Ledger.',
      },
    ],
    biggerPicture:
      'Moved from chasing raw leaderboard accuracy to engineering an explainable, latency-bounded decision engine where every risk score exposes its exact feature attributions and cost trade-offs.',
  },
  {
    slug: 'zerotrace',
    index: '02',
    category: 'Distributed Systems & Desktop',
    title: 'ZEROTRACE v4.0',
    tagline: 'Decentralized Server Mesh & Cloud Coordinator',
    shortDesc:
      '28,124-line TypeScript/Node/React/Electron control plane with 300 s mutual-exclusion cloud locks, AutoGC RAM trimming (85% idle reduction), and zero-cost hosting for ~300 players.',
    browserHost: 'webui-henna.vercel.app',
    image: '/images/zerotrace-preview.jpg',
    imageAlt: 'ZEROTRACE Decentralized Server Mesh Control Panel',
    footerLabel: 'NODE.JS · WEBSOCKETS · ELECTRON · VERCEL COORDINATOR',
    githubUrl: 'https://github.com/Meet9510/ZEROTRACE-Minecraft-Server-V4',
    liveUrl: 'https://webui-henna.vercel.app/',
    metrics: ['28,124 LOC', '300+ Players', '$0 Hosting', '300 s Lock TTL', '85% RAM Trim'],
    opportunity:
      'Centralized VPS hosting charges $15–$40/month for mostly idle hardware, while free ad-supported hosts cap memory at ~2 GB and throttle chunk distance. Distributed peer hosting requires split-brain protection, automated state handoff, and zero router port-forwarding.',
    engineeringRole:
      'Architected a 4-layer platform spanning 125 files: an Express + WebSocket (ws) local process daemon, React 18 + Tailwind + Recharts telemetry panel, Electron 41 wrapper with strict V8 heap caps (--max-old-space-size=128), and a serverless Vercel Coordinator enforcing mutual-exclusion world leases.',
    specs: [
      {
        label: 'Codebase Scale',
        value: '125 source files / 28,124 lines across backend/src (7,863 lines), webui/src (16,783 lines), Vercel coordinator (3,110 lines), and Electron shell (368 lines).',
      },
      {
        label: 'Mutual-Exclusion Handoff',
        value: 'Serverless coordinator issues 300 s TTL leases with heartbeats and stale-lock auto-expiry; atomic Google Drive / Rclone staging syncs multi-dimension state.',
      },
      {
        label: 'Memory & TPS Telemetry',
        value: 'Working-set trim cuts background RAM by up to 85%; JVM AutoGC reclaims chunk-spike memory (7.4 GB down to 2.8 GB) while holding steady 20.0 TPS.',
      },
      {
        label: 'Networking & Cross-Play',
        value: 'Zero port-forwarding via Playit.gg and Tailscale tunnels, RCON live admin console, Geyser/Floodgate Java + Bedrock support, and ~300 players served at $0 hosting cost.',
      },
    ],
    biggerPicture:
      'Transitioned from building isolated web screens to engineering a fault-tolerant distributed control plane—managing child process lifecycles, zombie process adoption, split-brain prevention, and automated recovery.',
  },
  {
    slug: 'timegrid',
    index: '03',
    category: 'Constraint Optimization & ML',
    title: 'TimeGrid',
    tagline: 'CP-SAT Scheduling & Pattern-Learning Solver',
    shortDesc:
      'FastAPI + Google OR-Tools CP-SAT engine enforcing 11 invariants, a 6-dimension QualityScorer, and statistical slot priors—deployed in institutional production.',
    browserHost: 'time-grid-app.vercel.app',
    image: '/images/timegrid-preview.jpg',
    imageAlt: 'TimeGrid Constraint Optimization Scheduling Matrix',
    footerLabel: 'OR-TOOLS CP-SAT · FASTAPI · MYSQL · REACT · ELECTRON',
    liveUrl: 'https://time-grid-app.vercel.app/',
    metrics: ['11 Constraints', '92 Subjects', '44 Faculty', '23 Rooms', '0 Clashes'],
    opportunity:
      'Multi-branch institutional scheduling across shared labs, workload caps, and division cohorts traditionally relied on days of fragile manual trial and error that broke whenever a faculty member or room shifted.',
    engineeringRole:
      'Modeled institutional scheduling as an exact constraint satisfaction and optimization problem using Google OR-Tools CP-SAT alongside an on-demand PatternLearner extracting morning-theory bias and 2-hour continuous lab windows from historical schedules.',
    specs: [
      {
        label: 'Codebase & Runtime',
        value: '4,832 lines Python/FastAPI/SQLAlchemy Async + MySQL backend and 12,507 lines React/TypeScript frontend, packaged with Electron.',
      },
      {
        label: 'OR-Tools CP-SAT Engine',
        value: 'Enforces 11 hard & soft constraints (no room/faculty/cohort overlap, anchored blocks, daily dedupe, continuous lab windows, workload balance) across 4 workers with a 30 s budget.',
      },
      {
        label: 'Scale & Quality Scoring',
        value: 'Seeded across 8 academic terms, 23 rooms/labs, 92 subjects across 8 engineering branches, and 44 faculty; evaluated by a 6-dimension weighted QualityScorer.',
      },
      {
        label: 'Statistical Pattern Priors',
        value: 'PatternLearner encodes real institutional schedules into objective weights (cgpit_pattern_weights.json) so generated timetables match human operational preferences.',
      },
    ],
    biggerPicture:
      'Demonstrated that many operational problems outperform black-box neural networks when expressed cleanly as mathematical invariants, solver variables, and learned soft weights.',
  },
  {
    slug: 'aurum-studio',
    index: '04',
    category: 'WebGL2 Graphics & 3D SDK',
    title: 'Aurum Studio 3D',
    tagline: 'Real-Time WebGL2 Jewelry Configurator, BVH Optics & Embeddable SDK',
    shortDesc:
      '13,269-line WebGL2 showroom & drop-in aurum-viewer-sdk supporting 5 CAD formats (.3DM/.GLB), 17 gemstone optics, 11 hallmarked alloys, iterative BVH picking, and 9-tap GLSL shadow filtering.',
    browserHost: 'aurumstudio.vercel.app',
    image: '/images/aurum-studio-v2-ui.png',
    imageAlt: 'Aurum Studio 3D v2.0.0 Configurator Interface & Dragonfly Sapphire Render',
    footerLabel: 'WEBGL2 GLSL · IIFE/ESM SDK · BVH PICKING · 13,269 LOC',
    githubUrl: 'https://github.com/Meet9510/diamond-r3f',
    liveUrl: 'https://aurumstudio.vercel.app/',
    metrics: ['13,269 LOC', '60 FPS · IOR 2.417', '17 Gems · 11 Alloys', '5 CAD Formats', 'Drop-In SDK'],
    opportunity:
      'Jewelry CAD models from Rhino (.3DM) and MatrixGold often exceed 100k–600k triangles and look like hollow glass in standard browsers, while merchants otherwise pay per SKU photoshoot or cloud render and still lack accurate mobile tap picking across tiny 1.5 mm pavé stones.',
    engineeringRole:
      'Evolved the engine from an initial raytracing prototype into a full v2.0.0 commercial platform totaling 13,269 custom lines (4,446 engine, 7,719 UI/presets/styles, 973 SDK, 131 build scripts)—shipping both a multi-panel Atelier Showroom and an embeddable aurum-viewer-sdk (IIFE, ESM, TypeScript declarations, and <aurum-viewer> Web Component).',
    specs: [
      {
        label: 'Architecture & SDK Scale',
        value: '13,269 custom LOC spanning ShaderPipeline, SelectionManager, PluginManager, and AurumJewelEngine alongside aurum-viewer-sdk (10 programmatic API methods, 4 custom DOM events, 7.09 MB standalone IIFE runtime, and CORS edge headers).',
      },
      {
        label: 'Optics, Alloys & Dual HDRI',
        value: '17 calibrated gemstone presets (IOR 1.577–2.417, up to 16 internal bounces, dispersion, RGB boost vectors, GemRefractionPlugin inclusions), 11 hallmarked alloys (PT950 20.7 g/cm³ to AG925 10.4 g/cm³), 6 finishes, 13 metal + 9 gem HDRIs (28.16 MB), and 18 studio backdrops.',
      },
      {
        label: 'BVH Picking & GLSL Patching',
        value: 'Flat typed-array iterative AABB BVH (BVH_MIN_TRIS = 4000, max 16 tris/leaf) keeps high-poly picking responsive; adds 0.085 world-unit prong-graze bias, 4.0 px bezel rescue, 5.5 px pavé halo probing, 9-tap RGBA shadow depth smoothing, and smooth background tonemapping.',
      },
      {
        label: 'Adaptive Tiers & Atelier Tools',
        value: 'Zero-WebGL initial paint + Low/Medium/Ultra profiles (0.85x–2.0x DPR, 8–36 Progressive SSAA frames, 256–1024 px reflectors); CAD-to-Render wipe comparison, g/dwt Ring Weight Estimator, surface engraving, 4-angle batch & 4,000 ms 360° turntable exports with contrast-aware watermarks.',
      },
    ],
    biggerPicture:
      'Turned low-level WebGL shader mastery into direct business and developer leverage: eliminating per-SKU studio rendering costs across 5,610+ alloy-finish-stone combinations while giving developers a 5-line <aurum-viewer> integration.',
  },
  {
    slug: 'amazon-ml-entity-resolution',
    index: '05',
    category: 'Large-Scale ML Systems',
    title: 'Amazon ML Challenge 2026',
    tagline: '12.5M-Record Cross-Script Business Entity Resolution',
    shortDesc:
      'Cut ~22.7 trillion pairwise comparisons by >99.9999% via multi-key inverted indexing, streamed LightGBM training in <2 GB RAM, and degree-capped Macro F0.5 optimization.',
    browserHost: 'entity-resolution · out-of-core-pipeline',
    image: '/images/amazon-ml-resolution.jpg',
    imageAlt: '12.5M Record Blocking and Entity Resolution Graph Architecture',
    footerLabel: 'LIGHTGBM · INVERTED INDEX · RAPIDFUZZ · PARQUET STREAMING',
    isMvp: true,
    metrics: ['12.5M Records', '22.7T → 12.4/ent', '<2 GB Train RAM', '15 Features', 'K ≤ 6 Cap'],
    opportunity:
      'Resolving 2.2M query entities against 10.3M noisy reference businesses across English, French, and Indic scripts creates ~22.7 trillion potential pairs—instantly overflowing 12 GB and 30 GB memory budgets under naive joins.',
    engineeringRole:
      'Built a 7-stage out-of-core inverted-index blocking and chunked Parquet streaming pipeline that preserved recall across multilingual noise while keeping memory footprint strictly bounded.',
    specs: [
      {
        label: 'Dataset & Blocking Reduction',
        value: '12,527,040 training rows (2.21M Source 1 + 5.00M Source 2 + 5.32M Source 3); multi-key inverted index + N<=500 bucket capping reduce ~22.7T pairs by >99.9999% to ~12.4 candidates/entity.',
      },
      {
        label: 'Out-of-Core Memory Profile',
        value: '50K-entity resumable Parquet chunks (~8–9 GB extraction peak) streamed into float32 NumPy arrays (<2 GB RAM, 2-min LightGBM fit) and direct-to-disk TSV inference (<3 GB RAM).',
      },
      {
        label: 'Precision & Graph Control',
        value: '15 lexical, phonetic, and address-anchor features with GroupKFold validation and empirical degree capping (K <= 6), preventing chain-business false-merge explosions (degree 498 -> 6).',
      },
    ],
    biggerPicture:
      'Proved that at 12M+ scale, algorithmic data structures, float32 memory layout, and graph-topology constraints matter far more than throwing larger models at raw data.',
  },
];

export const MORE_WORK_ROWS = [
  {
    slug: 'aurum-studio',
    eyebrow: '04 / WEBGL2 GRAPHICS & 3D SDK',
    title: 'Aurum Studio 3D — WebGL2 Configurator & Embeddable SDK',
    badge: 'v2.0.0 · SDK',
    metrics: '13,269 LOC · 5 CAD Formats · 17 Gems · 11 Alloys · BVH Picking · 60 FPS',
  },
  {
    slug: 'amazon-ml-entity-resolution',
    eyebrow: '05 / LARGE-SCALE ML SYSTEMS',
    title: 'Amazon ML Challenge — 12.5M Entity Resolution',
    badge: '12.5M ROWS',
    metrics: '22.7T pairs cut >99.9999% · <2 GB float32 RAM · Macro F0.5',
  },
];

export const ARCHIVE_BUILDS: ArchiveBuild[] = [
  {
    id: 'aurum',
    index: '01',
    category: 'systems',
    categoryLabel: 'Systems & 3D',
    eyebrow: 'WebGL2 / SDK · 13,269 LOC',
    title: 'Aurum Studio 3D v2.0.0',
    shortDesc: 'Full jewelry configurator, iterative BVH + prong-graze picking, 9-tap shadow filtering, and drop-in aurum-viewer-sdk.',
    metricBadge: '13,269 LOC · SDK',
    image: '/images/aurum-cathedral-diamond.png',
    linkLabel: 'Open case study',
    href: '/work/aurum-studio',
  },
  {
    id: 'amazon-ml',
    index: '02',
    category: 'ml',
    categoryLabel: 'ML & Data',
    eyebrow: 'Entity Resolution · 12.5M Records',
    title: 'Amazon ML Challenge 2026',
    shortDesc: 'Out-of-core inverted index blocking & float32 LightGBM matching across US, India, and France records.',
    metricBadge: '22.7T → 12.4/entity',
    image: '/images/amazon-ml-resolution.jpg',
    linkLabel: 'Open case study',
    href: '/work/amazon-ml-entity-resolution',
  },
  {
    id: 'sih-curiox',
    index: '03',
    category: 'systems',
    categoryLabel: 'Systems & 3D',
    eyebrow: 'SIH 2026 (SIH25016) · Team CurioX',
    title: 'BLE 5.0 Room-Level Localization',
    shortDesc: 'ESP32 RSSI radio localization (4–5 nodes/room) + FastAPI + MongoDB + Flutter eliminating GPS/QR spoofing.',
    metricBadge: 'BLE 5.0 · ESP32',
    image: '/images/sih-ble-preview.jpg',
    linkLabel: 'Explore systems philosophy',
    href: '/about',
  },
  {
    id: 'xylofy-churn',
    index: '04',
    category: 'ml',
    categoryLabel: 'ML & Data',
    eyebrow: 'Xylofy AI · ML Engineering',
    title: 'Churn & Review Sentiment ML',
    shortDesc: 'Telco churn classifier (7,043 records, 80% accuracy) & 300 MB Amazon Fine Food Reviews NLP pipeline.',
    metricBadge: '80% Acc · 300 MB NLP',
    image: '/images/xylofy-ml-dark.png',
    linkLabel: 'See Sentinel & ML work',
    href: '/work/sentinel-ai',
  },
  {
    id: 'punchin-book',
    index: '05',
    category: 'mobile',
    categoryLabel: 'Mobile & Design',
    eyebrow: 'Flutter · SQLite Offline-First',
    title: 'PunchIN BOOK Ledger Engine',
    shortDesc: 'Zero-connectivity shift timer, break tracker, overtime calculator, and payroll reporting via SQLite.',
    metricBadge: 'Offline SQLite',
    image: '/images/punchin-preview.jpg',
    linkLabel: 'View engineering profile',
    href: '/about',
  },
  {
    id: 'kakadiya-graphics',
    index: '06',
    category: 'mobile',
    categoryLabel: 'Mobile & Design',
    eyebrow: 'Visual Systems · Reactive State',
    title: 'Kakadiya Graphic & TaskBook',
    shortDesc: 'Brand identity studio alongside TaskBook—a zero-dependency JS Proxy + Observer reactive state engine.',
    metricBadge: 'Design + JS Proxy',
    image: '/images/kakadiya-design-archive.jpg',
    linkLabel: 'Visit Kakadiya Graphics',
    href: 'https://kakadiyagraphics.vercel.app/',
    external: true,
  },
];

export const EXPERTISE_TRACKS: ThinkingTrack[] = [
  {
    id: 'systems',
    code: '01 / SYSTEMS & INFRASTRUCTURE',
    eyebrow: 'DISTRIBUTED & RUNTIME ENGINEERING',
    title: 'Design around real bottlenecks.',
    summary:
      'Understanding what happens when memory saturates, networks partition, or child processes crash—building lease locks, WebSocket state machines, and out-of-core disk streaming.',
    capabilities:
      'Node.js · TypeScript · FastAPI · MySQL · WebSockets · Electron · Rclone / Google Drive · Tailscale',
    steps: ['Profile the real bottleneck', 'Bound memory, locks & state', 'Design deterministic recovery'],
    linkLabel: 'Explore ZEROTRACE systems',
    linkHref: '/work/zerotrace',
  },
  {
    id: 'ml',
    code: '02 / ML TRAINING & OPTIMIZATION',
    eyebrow: 'DATA, TRAINING & MATHEMATICAL SOLVERS',
    title: 'Train models with intent, not hype.',
    summary:
      'From SMOTE class-imbalance control and 100-trial Optuna optimization to OR-Tools CP-SAT invariants and SHAP attributions—engineering systems you can explain and bound in milliseconds.',
    capabilities:
      'Python · LightGBM · Optuna · SMOTE · SHAP · Google OR-Tools CP-SAT · RapidFuzz · PyTorch',
    steps: ['Engineer leakage-safe signal', 'Optimize exact domain metrics', 'Explain predictions & ship <15 ms'],
    linkLabel: 'Explore Sentinel AI & TimeGrid',
    linkHref: '/work/sentinel-ai',
  },
  {
    id: 'internals',
    code: '03 / FIRST PRINCIPLES & VISUAL CRAFT',
    eyebrow: 'SHADERS, PRODUCT & VISUAL CLARITY',
    title: 'Connect low-level internals to clarity.',
    summary:
      'Combining visual systems discipline from Kakadiya Graphic with WebGL2 optical shader internals from Aurum Studio to make complex computational machinery clear and usable.',
    capabilities:
      'React 18 · Three.js · React Three Fiber · WebGL2 GLSL · three-mesh-bvh · Streamlit · Flutter',
    steps: ['Reverse-engineer core mechanics', 'Compress complexity into clear UI', 'Benchmark in real environments'],
    linkLabel: 'Explore Aurum Studio & About',
    linkHref: '/work/aurum-studio',
  },
];

export const JOURNEY_NODES = [
  {
    date: 'PHASE 01',
    title: 'Visual clarity & creative systems.',
    desc: 'Spent 1.5+ years leading visual identity work at Kakadiya Graphic—building intuition for hierarchy, typography, contrast, and product communication.',
  },
  {
    date: 'PHASE 02',
    title: 'First-principles systems & optimization.',
    desc: 'Rooted in Computer Engineering fundamentals (DSA, OS, DBMS, ML) while putting mathematical scheduling (TimeGrid) and WebGL2 raytracing (Aurum Studio) into real use.',
  },
  {
    date: 'PHASE 03',
    title: 'Production ML, scale & distributed infrastructure.',
    desc: 'Delivered ML systems at Xylofy AI (Sentinel AI <15 ms fraud scoring, Telco Churn, 300 MB NLP), scaled ZEROTRACE to ~300 players, and engineered 12.5M-row Amazon ML blocking.',
  },
  {
    date: 'NEXT',
    title: 'High-ownership ML Systems & Infrastructure teams.',
    desc: 'Partnering with engineering teams building latency-critical AI, distributed backends, and real-world software that works reliably under constraints.',
  },
];
