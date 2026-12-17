export interface BlogSectionBlock {
  id: string;
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  bullets?: { label: string; detail: string }[];
  callout?: string;
}

export interface BlogPost {
  slug: string;
  index: string;
  category: string;
  categorySlug: '3d-sdk' | 'philosophy' | 'ml-scale' | 'optimization';
  featured?: boolean;
  isNew?: boolean;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  title: string;
  subtitle: string;
  seoDescription: string;
  keywords: string[];
  coverImage: string;
  coverAlt: string;
  heroMetrics: { label: string; value: string }[];
  businessImpact: { title: string; detail: string }[];
  developerImpact: { title: string; detail: string }[];
  hiringSignal: {
    question: string;
    answer: string;
  };
  sections: BlogSectionBlock[];
  codeExample?: {
    caption: string;
    language: string;
    code: string;
  };
  relatedProjectSlug?: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'aurum-studio-v2-webgl2-sdk-architecture',
    index: '01',
    category: '3D Graphics & SDK Engineering',
    categorySlug: '3d-sdk',
    featured: true,
    isNew: true,
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    readTime: '9 min read',
    title:
      'From 3D Prototype to Commercial SDK: Engineering Aurum Studio 3D v2.0.0 at 60 FPS',
    subtitle:
      'How evolving an 8,208-line raytracing demo into a 13,269-line jewelry platform and embeddable WebGL SDK solves cost, mobile fidelity, high-poly BVH picking, and developer integration.',
    seoDescription:
      'Deep engineering breakdown of Aurum Studio 3D v2.0.0: 13,269 LOC across an embeddable WebGL2 Viewer SDK, iterative AABB BVH raycasting for 600k-tri jewelry CAD, 9-tap shadow filtering, and ROI for jewelry brands and developers.',
    keywords: [
      'Aurum Studio 3D',
      'WebGL2 diamond shader',
      'aurum-viewer-sdk',
      'BVH raycasting JavaScript',
      '3D jewelry configurator architecture',
      'Meet Kakadiya engineering blog',
    ],
    coverImage: '/images/aurum-studio-v2-ui.png',
    coverAlt:
      'Aurum Studio 3D v2.0.0 multi-panel configurator and Dragonfly Sapphire gemstone viewport',
    heroMetrics: [
      { label: 'Codebase Scale', value: '13,269 LOC' },
      { label: 'Optical Library', value: '17 Gems · 11 Alloys' },
      { label: 'CAD Ingestion', value: '5 Formats (.3DM/.GLB)' },
      { label: 'GPU Frame Target', value: '60 FPS Adaptive' },
      { label: 'Configuration Space', value: '5,610+ Variants' },
    ],
    businessImpact: [
      {
        title: '$0 Marginal Render Cost Across 5,610+ SKU Permutations',
        detail:
          'Shipping 5 ring silhouettes across 11 hallmarked alloys, 6 surface finishes, and 17 gemstone optics produces 5,610 visual states computed 100% client-side in WebGL2—eliminating repetitive studio shoots and per-frame cloud GPU bills.',
      },
      {
        title: 'Direct Rhino (.3DM) & MatrixGold Pre-Production Sign-Off',
        detail:
          'Merchants and CAD bench jewelers drag-and-drop .3DM, .GLB, .GLTF, .OBJ, or .FBX files directly into the browser alongside a live CAD-to-Render wipe slider and an alloy Ring Weight Estimator calibrated in grams and troy dwt (US sizes 3–13).',
      },
      {
        title: 'Automated Stills, 360° Turntables & Contrast-Aware Watermarks',
        detail:
          'Built-in 4-angle batch PNG capture and 4,000 ms turntable recording turn a single CAD upload into marketing media. An edge-luminance detector (< 128 luminance threshold) automatically flips ivory vs. espresso brand seals before download.',
      },
      {
        title: 'No Mobile Checkout Bounce From Overheated Phones',
        detail:
          'Instead of pushing desktop 2.0x DPR and 36-frame SSAA onto phones, responsive hardware profiles scale DPR (0.85x–1.45x), Progressive frames (8–22), reflectors (256–768 px), and bounce caps so shoppers orbit smoothly on iOS and Android.',
      },
    ],
    developerImpact: [
      {
        title: '5-Line Embed via <aurum-viewer> or aurum-viewer.iife.js',
        detail:
          'Frontend teams drop in the 7.09 MB standalone IIFE runtime, ESM module, or Custom Element instead of maintaining 4,446 lines of shader orchestration, Draco/KTX2/Meshopt WASM loaders (2.37 MB bundled), and progressive render pass timing.',
      },
      {
        title: 'Non-Destructive Model Switching & Clean Router Teardown',
        detail:
          'Calling viewer.render(nextProject) swaps CAD files and HDRI lighting without tearing down the WebGL context, while viewer.dispose() cleans ResizeObserver handles, watermark textures, and GPU buffers—vital for React/Next.js SPA transitions.',
      },
      {
        title: 'Typed API Surface With 10 Control Methods & 4 DOM Events',
        detail:
          'Full TypeScript types (index.d.ts) expose setMetal(), setGem(), setBackground(), setCameraView(), setQualityTier(), and takeSnapshot(), emitting aurum-viewer-ready, aurum-scene-ready, aurum-load-progress, and aurum-mesh-selected events.',
      },
      {
        title: 'Production CORS & Tiered CDN Caching Built In',
        detail:
          'Pre-configured cross-origin headers serve /sdk/* at 3,600 s TTL and immutable .glb models, .hdr domes (28.16 MB), and WASM decoders at 86,400 s TTL so headless storefronts embed from third-party origins cleanly.',
      },
    ],
    hiringSignal: {
      question: 'Why this update matters to an engineering hiring team',
      answer:
        'Most developers stop once a 3D ring rotates on localhost. Evolving Aurum from v1 into v2.0.0 shows product-minded systems thinking: separating zero-WebGL landing paint from heavy GPU boot, isolating proprietary core logic behind a clean developer SDK, fixing real shader-edge artifacts by hand, and writing flat typed-array spatial algorithms when off-the-shelf picking fails on 600k-triangle CAD geometry.',
    },
    sections: [
      {
        id: 'what-changed',
        eyebrow: '01 / WHAT CHANGED IN V2.0.0',
        heading: 'Turning an optical experiment into a two-product architecture',
        paragraphs: [
          'The earlier version of Aurum Studio proved a core graphics hypothesis: realistic diamond refraction and fire could run smoothly in the browser without full cloud path tracing. Yet for real jewelry houses and storefront engineers, a working viewport demo still leaves four hard blockers unsolved—initial load stalls, picking tiny side stones reliably, exporting catalog assets cleanly, and embedding the viewer inside an existing e-commerce checkout flow.',
          'The v2.0.0 codebase expands from 8,208 to 13,269 custom lines across 24 source files: 4,446 lines in the core engine layer (AurumJewelEngine, PluginManager, SelectionManager, ShaderPipeline, qualityProfiles), 7,719 lines in the Atelier UI/presets/styles, and 973 lines forming an independent aurum-viewer-sdk runtime plus build/verification tooling.',
        ],
        bullets: [
          {
            label: 'Standalone Showcase + Atelier Editor',
            detail:
              'Ships a warm alabaster/espresso 3-stage consumer showroom on first visit (loading zero WebGL shaders until triggered) and launches into a full 6-tab left / 4-tab right CAD workspace on demand.',
          },
          {
            label: 'Embeddable aurum-viewer-sdk',
            detail:
              'Packaged via Vite library mode (scripts/build-viewer-sdk.mjs) into both IIFE and ESM builds plus <aurum-viewer> Web Component registration and TypeScript definitions.',
          },
          {
            label: 'Offline-Ready Decoder Bundling',
            detail:
              'Bundles 2.37 MB of Draco, Basis KTX2, and Meshopt WASM decoders under /libs/ so proprietary CAD assets load deterministically without relying on volatile external CDNs.',
          },
        ],
      },
      {
        id: 'bvh-and-picking',
        eyebrow: '02 / ALGORITHMS & MICRO-UX',
        heading: 'Sub-millisecond picking when a 1.5 mm diamond sits behind a metal prong',
        paragraphs: [
          'Jewelry CAD exported directly from Rhino or MatrixGold is notoriously dense: a single ring routinely contains 100,000 to 600,000+ triangles across microscopic prongs, pavé seats, and cathedral shanks. Naive per-triangle raycasting stalls UI interactions—especially when a 72×72 showcase ground plane sits underneath.',
          'In SelectionManager.js, I fixed both the algorithmic complexity and the real human pointer failure mode:',
        ],
        bullets: [
          {
            label: 'Lazy Iterative AABB BVH (>= 4,000 Triangles)',
            detail:
              'Meshes hitting BVH_MIN_TRIS = 4000 asynchronously build a compact Float32Array / Int32Array median-split BVH (max 16 triangles/leaf) on a deferred 60 ms queue, while ground planes explicitly bypass raycast hooks.',
          },
          {
            label: '0.085 World-Unit Prong-Graze Tolerance & Halo Probing',
            detail:
              'On small pavé stones, user clicks frequently clip the metal bezel edge by 2–4 pixels. An 8-direction halo ring (5.5 px miss probe, 4.0 px bezel rescue) plus depth-weighted prong graze and Alt-key layer cycling lets users select hidden stones effortlessly on desktop and touchscreens.',
          },
          {
            label: 'Strict Category Isolation',
            detail:
              'Gems and metals stay strictly partitioned via material/mesh classification, guaranteeing that switching an 18K Rose Gold finish or Sandblasted roughness never accidentally bleeds tint onto diamonds or sapphires.',
          },
        ],
        callout:
          'Engineering lesson: fast asymptotic algorithms mean nothing if a real customer tapping an iPhone screen misses a 1.5 mm diamond by 3 pixels. Correctness lives at the intersection of spatial trees and human motor tolerance.',
      },
      {
        id: 'shaders-and-shadows',
        eyebrow: '03 / GRAPHICS INTERNALS & ADAPTIVE TIERS',
        heading: 'Smoothing floor artifacts and protecting initial paint speed',
        paragraphs: [
          'Two subtle rendering bugs degrade browser configurators quickly: binary alpha cutoffs against reflective backdrops (leaving harsh grey ovals around transparent floors) and harsh concentric rings in baked shadow maps.',
          'At the pipeline layer in PluginManager.js, installing a smoothstep backdrop tonemap blend on depth > 0.99 combined with a 9-tap RGBA depth filter across 1,024×1,024 shadow texels feathers shadows seamlessly across light Alabaster (#F6F3EC) and dark Obsidian mirrors without double-gamma seams.',
          'Equally important is hardware empathy: qualityProfiles.js decouples viewport detection from WebGL bootstrapping and adapts DPR (0.85x to 2.0x), bloom passes (1–4 iterations), shadow accumulation (16–96 frames), and Progressive SSAA (8–36 jittered frames) cleanly across Low, Medium, and Ultra tiers.',
        ],
      },
    ],
    codeExample: {
      caption: 'Drop-in production integration via <script> IIFE or Web Component (<aurum-viewer>)',
      language: 'html',
      code: `<div id="viewer" style="width: 100%; height: 600px;"></div>
<script src="https://aurumstudio.vercel.app/sdk/aurum-viewer.iife.js"></script>
<script>
  const viewer = new aurumViewer.Viewer('#viewer', {
    modelUrl: '/models/solitaire_halo.glb',
    basePath: '/',
    metalPreset: 'yellow-gold',
    gemPreset: 'diamond-white',
    bgColor: '#FAF8F4'
  }, { showCard: true, autoRotate: true, qualityTier: 'auto' });
</script>`,
    },
    relatedProjectSlug: 'aurum-studio',
  },
  {
    slug: 'why-companies-need-engineers-who-connect-systems',
    index: '02',
    category: 'Engineering Philosophy',
    categorySlug: 'philosophy',
    featured: true,
    isNew: true,
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    readTime: '6 min read',
    title:
      'What Engineering Teams Actually Test For: Thinking Across Memory, Models & Product',
    subtitle:
      'An unfiltered analysis of how critical first-principles thinking connects database schemas, ML training rigor, shader math, and business outcomes.',
    seoDescription:
      'Systems engineering philosophy by Meet R. Kakadiya: why companies hire engineers who debug below abstractions, budget compute strictly, convert prototypes into SDKs, and quantify business impact.',
    keywords: [
      'Systems engineering philosophy',
      'First principles software engineering',
      'ML systems engineer portfolio',
      'Meet R. Kakadiya',
      'Full stack ML architecture',
    ],
    coverImage: '/images/systems-banner.jpg',
    coverAlt: 'Abstract systems topology, gradient landscape, and refraction prism',
    heroMetrics: [
      { label: 'Data & Blocking', value: '12.5M Rows (<2 GB)' },
      { label: 'Fraud Latency', value: '0.9787 AUC · ~12 ms' },
      { label: 'Distributed Cost', value: '$0 · 300+ Players' },
      { label: 'Code Shipped', value: '58K+ Production LOC' },
    ],
    businessImpact: [
      {
        title: 'Translating Latency & Memory Directly Into Unit Economics',
        detail:
          'Cutting ZEROTRACE idle JVM footprint by up to 85% and running 2.2M × 10.3M entity blocking in under 2 GB float32 RAM turns cloud-cost bottlenecks into zero-cost or commodity-hardware execution.',
      },
      {
        title: 'Threshold Policies Built Around Real Dollars, Not Kaggle Scores',
        detail:
          'On Sentinel AI, a confusion matrix alone is incomplete. Sweeping decision thresholds from 5% to 95% measures blocked fraud capital against false-decline cost—surfacing ~$3.6M net value at a 0.45 policy cutoff.',
      },
    ],
    developerImpact: [
      {
        title: 'Debugging Below the Framework Instead of Guessing',
        detail:
          'When WebGI depth buffers clashed with transparent floors, when LightGBM bloated under 22.7T Cartesian pairs, or when manual timetables violated lunch-break labs—the root cause always sat one abstraction layer down.',
      },
      {
        title: 'Choosing the Simplest Exact Mathematical Tool for the Job',
        detail:
          'TimeGrid chooses OR-Tools CP-SAT invariants + statistical slot priors over brute-force generative guessing; Amazon ML uses inverted-index degree capping (498 -> 6 links) before ranking. Restraint beats complexity.',
      },
    ],
    hiringSignal: {
      question: 'The 4 developer habits that separate ownership from tutorial completion',
      answer:
        'Companies hiring Systems & ML engineers rarely struggle to find syntax fluency—they struggle to find engineers who (1) quantify failure modes upfront, (2) respect memory and latency budgets without being asked, (3) extract reusable SDKs and clean interfaces for teammates, and (4) speak honestly about trade-offs between exact constraints, heuristics, and learned models.',
    },
    sections: [
      {
        id: 'coupled-equation',
        eyebrow: '01 / THE COUPLED EQUATION',
        heading: 'Hardware, mathematics, and human UX never live in separate silos',
        paragraphs: [
          'In isolated coursework or toy tutorials, database schemas live in one assignment, ML notebooks in another, and UI polish at the very end. In production systems, those boundaries are illusions: a bad join breaks server RAM before a model even runs, and a slow raycast makes a mathematically accurate shader feel broken on mobile.',
          'Every project I build forces me to treat storage layout, algorithmic complexity, latency budgets, and human ergonomics as one single coupled equation.',
        ],
        bullets: [
          {
            label: 'Out-of-Core Data Layout -> Generalization',
            detail:
              'In the Amazon ML Entity Resolution pipeline, replacing naive float64 DataFrames with 50K Parquet chunks and float32 NumPy streaming meant LightGBM trained in ~2 minutes inside <2 GB RAM instead of crashing a 30 GB instance.',
          },
          {
            label: 'Distributed Lease Locks -> Real Human Sessions',
            detail:
              'In ZEROTRACE, a nice React telemetry UI means nothing if two peers boot a shared Minecraft world simultaneously and corrupt chunks. Issuing 300 s mutual-exclusion TTL leases from a serverless coordinator made self-hosted multiplayer safe for ~300 players at $0 cloud cost.',
          },
        ],
      },
      {
        id: 'build-leverage',
        eyebrow: '02 / LEVERAGE OVER ONE-OFF DEMOS',
        heading: 'Turn working prototypes into tools anyone on the team can ship',
        paragraphs: [
          'A recurring pattern across Aurum Studio 3D v2.0.0 and TimeGrid v2.0.0 is extracting reusable developer leverage from raw complexity. In Aurum, 4,446 lines of WebGL plugin orchestration only become multiplicative when wrapped into <aurum-viewer> with TypeScript contracts and explicit dispose() lifecycle cleanup.',
          'In TimeGrid, an academic solver only serves an institution when paired with 17 async FastAPI routers, drag-and-drop /swap clash verification, on-demand PatternLearner calibration (so staff preferences evolve cleanly), and dual Web + Electron desktop packaging.',
        ],
        callout:
          'Senior signal: ask not only "Does my code work right now?"—ask "How fast can the next engineer embed this, debug this at 2 AM, or extend a constraint six months from now?"',
      },
      {
        id: 'visual-precision',
        eyebrow: '03 / VISUAL DISCIPLINE MEETS SYSTEMS RIGOR',
        heading: 'Why 1.5+ years in brand design sharpened my systems engineering',
        paragraphs: [
          'Spending 1.5+ years directing visual identities at Kakadiya Graphic before scaling backend ML pipelines gave me an edge engineers rarely expect: visual clarity is compression of state.',
          'Whether designing an audit ledger displaying SHAP feature waterfalls under a 15 ms SLA or placing CAD hotspots via 900-vertex surface scoring in WebGL2, clear visual hierarchy forces clear underlying state architecture.',
        ],
      },
    ],
    relatedProjectSlug: 'zerotrace',
  },
  {
    slug: 'out-of-core-entity-resolution-12-million-records',
    index: '03',
    category: 'Large-Scale ML Systems',
    categorySlug: 'ml-scale',
    publishedAt: '2026-12-12',
    updatedAt: '2026-12-17',
    readTime: '7 min read',
    title: 'Cutting 22.7 Trillion Candidate Pairs by 99.9999% in Under 2 GB RAM',
    subtitle:
      'Engineering an out-of-core multi-key inverted index, Parquet chunk streamer, and degree-capped LightGBM pipeline for 12.5M cross-script business entities.',
    seoDescription:
      'How Meet R. Kakadiya resolved 12,527,040 noisy business records across English, French, and Indic scripts while cutting 22.7 trillion comparisons by 99.9999% under a <2 GB float32 training ceiling.',
    keywords: [
      'Entity resolution 12.5M rows',
      'Inverted index blocking',
      'Out-of-core LightGBM float32',
      'Amazon ML Challenge',
      'Macro F0.5 optimization',
    ],
    coverImage: '/images/amazon-ml-resolution.jpg',
    coverAlt: 'Out-of-core inverted index blocking graph for 12.5M business entities',
    heroMetrics: [
      { label: 'Training Rows', value: '12,527,040' },
      { label: 'Pair Reduction', value: '22.7T → 12.4/ent' },
      { label: 'Training Peak', value: '<2 GB RAM' },
      { label: 'Degree Cap Control', value: 'K ≤ 6 (from 498)' },
    ],
    businessImpact: [
      {
        title: 'Solves 10M+ Catalog Deduplication Without Distributed Spark Clusters',
        detail:
          'Demonstrates how algorithmic blocking and disk-backed checkpointing execute multi-million-row identity stitching on a single workstation instead of provisioning costly multi-node GPU/Spark clusters.',
      },
    ],
    developerImpact: [
      {
        title: 'Resumable 50K-Row Parquet Checkpointing & float32 Discipline',
        detail:
          'Splits blocking (~8–9 GB extraction peak), LightGBM fitting (<2 GB RAM in ~2 min), and direct-to-disk TSV inference (<3 GB RAM), preventing catastrophic mid-run OOM failures.',
      },
    ],
    hiringSignal: {
      question: 'Why data structures outperform model size at 10M+ scale',
      answer:
        'Resolving 2.2M queries against 10.3M noisy records cannot be solved by stacking heavier neural encoders—every naive join overflows 30 GB RAM instantly. Algorithmic blocking (N <= 500 bucket caps) and empirical graph degree capping (pruning false chain-store explosions from degree 498 to <= 6 under Macro F0.5) drove nearly all real precision gains.',
    },
    sections: [
      {
        id: 'combinatorial-wall',
        eyebrow: '01 / THE COMBINATORIAL WALL',
        heading: 'Why 2.21M × 10.32M breaks naive ML pipelines immediately',
        paragraphs: [
          'Across 12,527,040 multilingual records spanning English, French, and Indic scripts, comparing every query entity against every reference candidate requires evaluating ~22.7 trillion pairs—a quadratic wall that exhausts RAM before a single feature computes.',
          'By combining multi-key phonetic, lexical, and address-anchor blocking with strict N <= 500 bucket caps, candidate generation shrinks by >99.9999% down to ~12.4 high-recall candidates per entity.',
        ],
      },
      {
        id: 'precision-topology',
        eyebrow: '02 / GRAPH TOPOLOGY CONSTRAINTS',
        heading: 'Stopping false-merge chain explosions under Macro F0.5',
        paragraphs: [
          'Unconstrained pointwise classifiers suffer severe precision decay on chain brands where hundreds of distinct store branches share identical tokens—producing spurious nodes with 498+ false links.',
          'Adding empirical out-degree capping (K <= 6) paired with 15 carefully scoped RapidFuzz/phonetic features and GroupKFold splits aligned predictions strictly with Macro F0.5 precision.',
        ],
      },
    ],
    relatedProjectSlug: 'amazon-ml-entity-resolution',
  },
  {
    slug: 'explainable-fraud-detection-under-15ms',
    index: '04',
    category: 'Applied ML & Risk Policy',
    categorySlug: 'ml-scale',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-17',
    readTime: '6 min read',
    title: 'Latency-Bounded Fraud Intelligence: LightGBM, Leakage-Safe SMOTE & SHAP',
    subtitle:
      'Building Sentinel AI across 590,540 IEEE-CIS transactions to hit 0.9787 ROC-AUC in ~12 ms while translating threshold curves into dollar-shield policy.',
    seoDescription:
      'Case essay on Sentinel AI fraud detection architecture: 590,540 transactions, 3.5% class imbalance handling, training-only SMOTE, 100 Optuna TPE trials, 0.9787 ROC-AUC, and ~12 ms SHAP decisioning.',
    keywords: [
      'Sentinel AI fraud detection',
      'LightGBM Optuna SMOTE',
      'SHAP explainability <15ms',
      'IEEE-CIS fraud engineering',
    ],
    coverImage: '/images/sentinel-dark-banner.png',
    coverAlt: 'Sentinel AI Fraud Detection Model Architecture',
    heroMetrics: [
      { label: 'ROC-AUC Score', value: '0.9787' },
      { label: 'Precision / Recall / F1', value: '86.7% / 83.1% / 84.9%' },
      { label: 'Scoring Latency', value: '~12 ms (<15 ms SLA)' },
      { label: 'Validation Shield', value: '~$3.6M Net (at 0.45)' },
    ],
    businessImpact: [
      {
        title: 'Threshold Optimization Tied to False-Decline & Chargeback Cost',
        detail:
          'Risk teams adjust cutoff policy dynamically from 5% to 95%, quantifying ~$4.2M blocked fraud vs. legitimate customer friction (~$3.6M net shield on a 3K validation slice).',
      },
    ],
    developerImpact: [
      {
        title: 'Zero Data Leakage Under Extreme 3.5% Class Imbalance',
        detail:
          'Drops >50% sparse columns cleanly, computes 6 behavioral ratios (AmtToMeanRatio, LogTransactionAmt, DeviceRisk, Card1AmtRatio, etc.), and isolates SMOTE strictly inside training folds across 100 Optuna TPE trials.',
      },
    ],
    hiringSignal: {
      question: 'Why explainability & latency govern production adoption',
      answer:
        'A fraud model cannot just maximize validation AUC in a notebook: payment gateways enforce strict tail-latency SLAs (~12 ms here) and compliance analysts need per-transaction SHAP waterfalls rather than opaque black-box rejections.',
    },
    sections: [
      {
        id: 'imbalance-and-leakage',
        eyebrow: '01 / SIGNAL WITHOUT LEAKAGE',
        heading: 'Handling 3.5% fraud skew cleanly across 435 joined columns',
        paragraphs: [
          'Joining 590,540 transaction rows (394 columns) with 144,233 identity records (41 columns) introduces massive sparsity and severe class imbalance (only 20,663 fraudulent rows). Applying SMOTE before validation splits artificially inflates validation scores via synthetic neighbor leakage.',
          'Isolating RobustScaler + SMOTE strictly inside training folds, engineering behavioral ratio signals, and tuning LightGBM across 100 Optuna trials reached 0.9787 ROC-AUC and 84.9% F1—sharply ahead of XGBoost (0.8616 AUC / 50.3% F1) and Isolation Forest (0.7355 AUC / 7.9% F1).',
        ],
      },
    ],
    relatedProjectSlug: 'sentinel-ai',
  },
  {
    slug: 'cpsat-pattern-learning-scheduling-timegrid',
    index: '05',
    category: 'Constraint Optimization',
    categorySlug: 'optimization',
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-17',
    readTime: '7 min read',
    title: 'When Exact CP-SAT Solvers Beat Pure Generative Guessing in Production',
    subtitle:
      'Inside TimeGrid v2.0.0: pairing 17 async FastAPI routers, 11 mathematical scheduling invariants, and PatternLearner weights across 92 subjects and 44 faculty.',
    seoDescription:
      'Architecture deep dive into TimeGrid v2.0.0: Google OR-Tools CP-SAT 4-worker engine, 11 scheduling constraints, PatternLearner objective calibration, and 6-dimension QualityScorer.',
    keywords: [
      'OR-Tools CP-SAT timetable',
      'TimeGrid FastAPI SQLAlchemy',
      'Constraint optimization Python',
      'QualityScorer scheduling engine',
    ],
    coverImage: '/images/timegrid-preview.jpg',
    coverAlt: 'TimeGrid CP-SAT Constraint Optimization Matrix',
    heroMetrics: [
      { label: 'Hard & Soft Invariants', value: '11 Verified' },
      { label: 'Institutional Scope', value: '92 Subjects · 44 Faculty' },
      { label: 'Backend Service Layer', value: '17 Async Routers' },
      { label: 'Clash Rate', value: '0 Overlap Verified' },
    ],
    businessImpact: [
      {
        title: 'Replaces Multi-Day Manual Scheduling Spreadsheets With 1-Click Publish',
        detail:
          'Solves 8 engineering branches across 23 rooms and shared labs inside a 30 s 4-worker budget with immutable TimetableVersion publishing, PDF/CSV export, and live /swap clash checks.',
      },
    ],
    developerImpact: [
      {
        title: 'Exact Boolean Variables + Hybrid Soft Statistical Objective Priors',
        detail:
          'Guarantees zero teacher/room/cohort double-booking mathematically via AtMostOne invariants while encoding real institutional intuition (+150 morning lab windows, -300 blocked lunch-break crossings) cleanly via PatternLearner JSON weights.',
      },
    ],
    hiringSignal: {
      question: 'Knowing when NOT to use a black-box neural network',
      answer:
        'Great ML engineers know where gradient descent ends and SAT/CP solvers begin. Expressing hard constraints mathematically (0 clashes) and reserving machine learning for soft historical preference priors produces software institutions actually trust in production.',
    },
    sections: [
      {
        id: 'hybrid-design',
        eyebrow: '01 / HYBRID SOLVER DESIGN',
        heading: 'Combining mathematical certainty with learned operational rhythm',
        paragraphs: [
          'Pure neural models struggle when even a single hard clash renders an entire 44-faculty timetable unusable. TimeGrid models every lecture and 2-hour contiguous lab block as an exact Boolean variable x[activity, day, slot] inside OR-Tools CP-SAT across 4 parallel workers.',
          'Meanwhile, an on-demand PatternLearner inspects real college schedules and calibrates cgpit_pattern_weights.json (+150 morning lab weight, -300 lunch-break split penalty) so the 6-dimension QualityScorer delivers human-preferred schedules automatically.',
        ],
      },
    ],
    relatedProjectSlug: 'timegrid',
  },
];
