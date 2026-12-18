/**
 * Build-time static route pre-renderer & SEO generator.
 * Ensures every route (/blogs, /blogs/:slug, /work, /work/:slug, /about) emits a static
 * HTTP-200 HTML file in dist/ with accurate <title>, <meta name="description">, <link rel="canonical">,
 * OpenGraph tags, JSON-LD structured data, and semantic fallback prose inside #root for Googlebot.
 */
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

function loadTsDataModule(relPath) {
  const fullPath = path.join(rootDir, relPath);
  const src = fs.readFileSync(fullPath, 'utf8');
  const compiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  });
  const mod = { exports: {} };
  const fn = new Function('exports', 'module', compiled.outputText);
  fn(mod.exports, mod);
  return mod.exports;
}

const { PROFILE, PROJECTS } = loadTsDataModule('src/data/portfolioData.ts');
const { BLOG_POSTS } = loadTsDataModule('src/data/blogsData.ts');
const SITE_URL = PROFILE.siteUrl.replace(/\/+$/, '');

function escHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const personSchema = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: PROFILE.name,
  givenName: PROFILE.firstName,
  familyName: PROFILE.lastName,
  alternateName: [PROFILE.fullName, 'Meet9510'],
  url: `${SITE_URL}/`,
  email: PROFILE.email,
  image: `${SITE_URL}/images/meet-about-portrait.jpg`,
  jobTitle: 'Systems & Machine Learning Engineer',
  description:
    'Systems & Machine Learning Engineer specializing in production LightGBM pipelines, OR-Tools CP-SAT constraint optimization, distributed coordination, and WebGL2 3D SDK architecture.',
  knowsAbout: [
    'Systems Design',
    'Machine Learning Engineering',
    'LightGBM & SHAP Explainability',
    'Out-of-Core Entity Resolution',
    'Google OR-Tools CP-SAT',
    'Distributed Systems & Lease Locks',
    'WebGL2 & Three.js Shaders',
    '3D Jewelry Configurator SDK',
    'BVH Raycasting',
    'FastAPI & TypeScript',
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Surat',
    addressRegion: 'Gujarat',
    addressCountry: 'IN',
  },
  alumniOf: { '@type': 'CollegeOrUniversity', name: PROFILE.university },
  sameAs: [PROFILE.github, PROFILE.linkedin, PROFILE.studioUrl],
};

const websiteSchema = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: `${PROFILE.name} — Systems & Machine Learning Engineering Portfolio`,
  publisher: { '@id': `${SITE_URL}/#person` },
  inLanguage: 'en',
};

function buildPageHtml({
  routePath,
  title,
  description,
  type = 'website',
  image = '/images/aurum-studio-v2-ui.png',
  keywords = [],
  jsonLd,
  bodyHtml,
}) {
  const norm = routePath === '/' ? '' : routePath;
  const canonicalUrl = `${SITE_URL}${norm || '/'}`;
  const imgUrl = `${SITE_URL}${image}`;

  const metaBlock = `
    <title>${escHtml(title)}</title>
    <link rel="canonical" href="${escHtml(canonicalUrl)}" />
    <meta name="description" content="${escHtml(description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    ${keywords.length ? `<meta name="keywords" content="${escHtml(keywords.join(', '))}" />` : ''}
    <meta property="og:site_name" content="${escHtml(PROFILE.name)} — Engineering Portfolio" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:type" content="${escHtml(type)}" />
    <meta property="og:title" content="${escHtml(title)}" />
    <meta property="og:description" content="${escHtml(description)}" />
    <meta property="og:url" content="${escHtml(canonicalUrl)}" />
    <meta property="og:image" content="${escHtml(imgUrl)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escHtml(title)}" />
    <meta name="twitter:description" content="${escHtml(description)}" />
    <meta name="twitter:image" content="${escHtml(imgUrl)}" />
    <script id="seo-jsonld-dynamic" type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': jsonLd,
    })}</script>
  `;

  let out = templateHtml;
  out = out.replace(/<title>[\s\S]*?<\/title>/i, '');
  out = out.replace(/<meta\s+name="description"[\s\S]*?\/>/i, '');
  out = out.replace(/<meta\s+name="keywords"[\s\S]*?\/>/i, '');
  out = out.replace(/<meta\s+name="robots"[\s\S]*?\/>/i, '');
  out = out.replace(/<meta\s+name="author"[\s\S]*?\/>/i, '');
  out = out.replace('</head>', `${metaBlock}\n  </head>`);
  out = out.replace(
    '<div id="root"></div>',
    `<div id="root">${bodyHtml}</div>`
  );
  return out;
}

const routes = [
  {
    routePath: '/',
    title: 'Meet Kakadiya — Systems & Machine Learning Engineer',
    description:
      'Meet R. Kakadiya — Systems & ML Engineer building 0.9787 AUC fraud models, 12.5M-row entity resolution, OR-Tools CP-SAT solvers, and Aurum Studio 3D WebGL2 SDK.',
    keywords: [
      'Meet Kakadiya',
      'Meet R. Kakadiya',
      'Systems & Machine Learning Engineer',
      'Machine Learning Engineer Portfolio',
      'Aurum Studio 3D',
      'Sentinel AI LightGBM',
      'TimeGrid OR-Tools CP-SAT',
      'ZEROTRACE distributed systems',
      'WebGL2 Three.js 3D SDK',
    ],
    jsonLd: [
      personSchema,
      websiteSchema,
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/`,
        url: `${SITE_URL}/`,
        name: 'Meet Kakadiya — Systems & Machine Learning Engineer',
        mainEntity: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'ItemList',
        name: 'Featured Projects & Engineering Articles by Meet Kakadiya',
        itemListElement: [
          ...PROJECTS.map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${p.title} — ${p.tagline}`,
            url: `${SITE_URL}/work/${p.slug}`,
          })),
          ...BLOG_POSTS.map((b, idx) => ({
            '@type': 'ListItem',
            position: PROJECTS.length + idx + 1,
            name: b.title,
            url: `${SITE_URL}/blogs/${b.slug}`,
          })),
        ],
      },
    ],
    bodyHtml: `<main><h1>${escHtml(PROFILE.name)} — Systems &amp; Machine Learning Engineer</h1><p>Portfolio of ${escHtml(PROFILE.fullName)}. I design systems, train ML models, and engineer how real-world things actually work.</p><nav><a href="/work">Work</a> <a href="/blogs">Engineering Blogs</a> <a href="/about">About</a></nav><section><h2>Featured Projects</h2>${PROJECTS.map((p) => `<article><h3><a href="/work/${p.slug}">${escHtml(p.title)}</a></h3><p>${escHtml(p.shortDesc)}</p></article>`).join('')}</section><section><h2>Engineering Blogs</h2>${BLOG_POSTS.map((b) => `<article><h3><a href="/blogs/${b.slug}">${escHtml(b.title)}</a></h3><p>${escHtml(b.subtitle)}</p></article>`).join('')}</section></main>`,
  },
  {
    routePath: '/work',
    title: 'Engineered Work & Case Studies — Meet R. Kakadiya',
    description:
      'Production ML, distributed systems, constraint optimization, and WebGL2 3D engineering work by Meet R. Kakadiya with verified codebases and metrics.',
    keywords: [
      'Meet Kakadiya projects',
      'Aurum Studio 3D v2.0.0',
      'Sentinel AI LightGBM',
      'TimeGrid OR-Tools CP-SAT',
      'ZEROTRACE distributed server',
      'Amazon ML entity resolution',
    ],
    jsonLd: [personSchema, { '@type': 'CollectionPage', url: `${SITE_URL}/work`, name: 'Engineered Work' }],
    bodyHtml: `<main><h1>Engineered Work &amp; Case Studies</h1>${PROJECTS.map((p) => `<article><h2><a href="/work/${p.slug}">${escHtml(p.title)}</a></h2><p>${escHtml(p.shortDesc)}</p></article>`).join('')}</main>`,
  },
  {
    routePath: '/about',
    title: 'About Meet R. Kakadiya — Systems & ML Engineer',
    description:
      'Engineering philosophy, memory budgets, Xylofy AI ML delivery, Kakadiya Graphic design background, and full technical stack of Meet R. Kakadiya.',
    keywords: ['Meet R. Kakadiya', 'Systems Engineering Mindset', 'Xylofy AI', 'Kakadiya Graphic'],
    jsonLd: [personSchema, { '@type': 'ProfilePage', url: `${SITE_URL}/about`, mainEntity: { '@id': `${SITE_URL}/#person` } }],
    bodyHtml: `<main><h1>About Meet R. Kakadiya</h1><p>Systems &amp; Machine Learning Engineer connecting hardware limits, ML training, and interface clarity.</p></main>`,
  },
  {
    routePath: '/blogs',
    title: 'Engineering Blogs — Aurum 3D SDK, ML & Systems | Meet Kakadiya',
    description:
      'Engineering essays by Meet R. Kakadiya on Aurum Studio 3D v2.0.0 WebGL2 SDK, BVH picking, out-of-core ML, OR-Tools CP-SAT, and systems philosophy.',
    keywords: [
      'Meet Kakadiya blog',
      'Aurum Studio 3D v2.0.0 architecture',
      'WebGL2 diamond shader SDK',
      '3D jewelry configurator WebGL2',
      'Systems & ML engineering essays',
    ],
    jsonLd: [
      personSchema,
      {
        '@type': 'Blog',
        url: `${SITE_URL}/blogs`,
        name: `${PROFILE.fullName} — Engineering Blogs`,
        author: { '@id': `${SITE_URL}/#person` },
        blogPost: BLOG_POSTS.map((b) => ({
          '@type': 'BlogPosting',
          headline: b.title,
          url: `${SITE_URL}/blogs/${b.slug}`,
          datePublished: b.publishedAt,
        })),
      },
    ],
    bodyHtml: `<main><h1>Engineering Blogs &amp; Technical Essays</h1>${BLOG_POSTS.map((b) => `<article><h2><a href="/blogs/${b.slug}">${escHtml(b.title)}</a></h2><p>${escHtml(b.subtitle)}</p></article>`).join('')}</main>`,
  },
  ...PROJECTS.map((p) => ({
    routePath: `/work/${p.slug}`,
    title: `${p.title} — ${p.category} | Meet Kakadiya`,
    description: p.shortDesc.slice(0, 158),
    type: 'article',
    image: p.image,
    keywords: [p.title, p.category, 'Meet Kakadiya', ...p.metrics],
    jsonLd: [
      personSchema,
      {
        '@type': 'SoftwareSourceCode',
        name: p.title,
        description: p.shortDesc,
        url: `${SITE_URL}/work/${p.slug}`,
        author: { '@id': `${SITE_URL}/#person` },
      },
    ],
    bodyHtml: `<main><article><h1>${escHtml(p.title)} — ${escHtml(p.tagline)}</h1><p>${escHtml(p.shortDesc)}</p><h2>Problem</h2><p>${escHtml(p.opportunity)}</p><h2>Engineering Role</h2><p>${escHtml(p.engineeringRole)}</p>${p.specs.map((s) => `<h3>${escHtml(s.label)}</h3><p>${escHtml(s.value)}</p>`).join('')}</article></main>`,
  })),
  ...BLOG_POSTS.map((b) => ({
    routePath: `/blogs/${b.slug}`,
    title: `${b.title.length <= 58 ? b.title : b.title.slice(0, 58).replace(/\s+\S*$/, '')} | Meet Kakadiya`,
    description: b.seoDescription,
    type: 'article',
    image: b.coverImage,
    keywords: b.keywords,
    jsonLd: [
      personSchema,
      {
        '@type': 'BlogPosting',
        headline: b.title,
        description: b.seoDescription,
        image: `${SITE_URL}${b.coverImage}`,
        datePublished: b.publishedAt,
        dateModified: b.updatedAt,
        url: `${SITE_URL}/blogs/${b.slug}`,
        author: { '@id': `${SITE_URL}/#person` },
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: b.hiringSignal.question,
            acceptedAnswer: { '@type': 'Answer', text: b.hiringSignal.answer },
          },
          ...b.businessImpact.slice(0, 2).map((x) => ({
            '@type': 'Question',
            name: `Business value: ${x.title}`,
            acceptedAnswer: { '@type': 'Answer', text: x.detail },
          })),
        ],
      },
    ],
    bodyHtml: `<main><article><h1>${escHtml(b.title)}</h1><p>${escHtml(b.subtitle)}</p>${b.sections.map((s) => `<section><h2>${escHtml(s.heading)}</h2>${s.paragraphs.map((p) => `<p>${escHtml(p)}</p>`).join('')}</section>`).join('')}<section><h2>Business &amp; Developer Value</h2>${b.businessImpact.map((x) => `<p><strong>${escHtml(x.title)}:</strong> ${escHtml(x.detail)}</p>`).join('')}${b.developerImpact.map((x) => `<p><strong>${escHtml(x.title)}:</strong> ${escHtml(x.detail)}</p>`).join('')}</section><section><h2>Engineering Team Signal</h2><p>${escHtml(b.hiringSignal.answer)}</p></section></article></main>`,
  })),
];

for (const page of routes) {
  const html = buildPageHtml(page);
  const outPath =
    page.routePath === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, page.routePath.replace(/^\/+/, ''), 'index.html');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
}

const todayIso = new Date().toISOString().slice(0, 10);
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => {
    const loc = `${SITE_URL}${r.routePath === '/' ? '/' : r.routePath}`;
    const prio =
      r.routePath === '/'
        ? '1.0'
        : r.routePath === '/blogs' || r.routePath.startsWith('/blogs/aurum') || r.routePath === '/work/aurum-studio'
          ? '0.95'
          : '0.85';
    return `  <url>
    <loc>${escHtml(loc)}</loc>
    <lastmod>${todayIso}</lastmod>
    <changefreq>${r.routePath === '/' || r.routePath === '/blogs' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${prio}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

console.log(`[prerender-seo] Emitted ${routes.length} static SEO routes + sitemap.xml in dist/`);
