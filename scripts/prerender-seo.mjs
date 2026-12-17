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
  name: PROFILE.fullName,
  alternateName: PROFILE.name,
  url: SITE_URL,
  email: PROFILE.email,
  jobTitle: 'Systems & Machine Learning Engineer',
  description:
    'Systems & Machine Learning Engineer building production ML pipelines, OR-Tools constraint solvers, distributed backends, and WebGL2 3D SDKs.',
  alumniOf: { '@type': 'CollegeOrUniversity', name: PROFILE.university },
  sameAs: [PROFILE.github, PROFILE.linkedin, PROFILE.studioUrl],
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
    title: 'Meet Kakadiya — Systems Design, Machine Learning & First-Principles Engineering',
    description:
      'Portfolio of Meet R. Kakadiya — Systems & Machine Learning Engineer shipping fraud ML (0.9787 AUC), 12.5M-row entity resolution, OR-Tools scheduling, distributed cloud leases, and Aurum Studio 3D v2.0.0 WebGL2 SDK.',
    keywords: ['Meet Kakadiya', 'Systems Engineer', 'Machine Learning Engineer', 'Aurum Studio 3D', 'Sentinel AI', 'TimeGrid'],
    jsonLd: [personSchema, { '@type': 'ProfilePage', url: `${SITE_URL}/`, mainEntity: { '@id': `${SITE_URL}/#person` } }],
    bodyHtml: `<main><h1>${escHtml(PROFILE.name)} — Systems &amp; Machine Learning Engineer</h1><p>I design systems, train ML models, and engineer how real-world things actually work.</p><nav><a href="/work">Work</a> <a href="/blogs">Engineering Blogs</a> <a href="/about">About</a></nav>${BLOG_POSTS.map((b) => `<article><h2><a href="/blogs/${b.slug}">${escHtml(b.title)}</a></h2><p>${escHtml(b.subtitle)}</p></article>`).join('')}</main>`,
  },
  {
    routePath: '/work',
    title: 'Engineered Work & Case Studies — Meet R. Kakadiya',
    description:
      'Case studies across Sentinel AI, ZEROTRACE, TimeGrid OR-Tools CP-SAT, Aurum Studio 3D v2.0.0 WebGL2 SDK (13,269 LOC), and 12.5M-row Amazon ML entity resolution.',
    keywords: ['Meet Kakadiya Work', 'Case Studies', 'Aurum Studio 3D', 'Sentinel AI', 'TimeGrid'],
    jsonLd: [personSchema, { '@type': 'CollectionPage', url: `${SITE_URL}/work`, name: 'Engineered Work' }],
    bodyHtml: `<main><h1>Engineered Work &amp; Case Studies</h1>${PROJECTS.map((p) => `<article><h2><a href="/work/${p.slug}">${escHtml(p.title)}</a></h2><p>${escHtml(p.shortDesc)}</p></article>`).join('')}</main>`,
  },
  {
    routePath: '/about',
    title: 'About Meet R. Kakadiya — First-Principles Systems & ML Philosophy',
    description:
      'Engineering background, technical philosophy, memory discipline, and delivered systems by Meet R. Kakadiya.',
    keywords: ['Meet R. Kakadiya', 'Systems Engineering Mindset', 'Xylofy AI', 'Kakadiya Graphic'],
    jsonLd: [personSchema, { '@type': 'ProfilePage', url: `${SITE_URL}/about`, mainEntity: { '@id': `${SITE_URL}/#person` } }],
    bodyHtml: `<main><h1>About Meet R. Kakadiya</h1><p>Systems &amp; Machine Learning Engineer connecting hardware limits, ML training, and interface clarity.</p></main>`,
  },
  {
    routePath: '/blogs',
    title: 'Engineering Blogs — Aurum Studio 3D v2.0.0, ML Systems & First Principles | Meet Kakadiya',
    description:
      'Technical essays dissecting Aurum Studio 3D v2.0.0 WebGL2 SDK (13,269 LOC), BVH picking, out-of-core ML systems, CP-SAT scheduling, and first-principles engineering philosophy.',
    keywords: ['Meet Kakadiya Blog', 'Aurum Studio 3D v2.0.0', 'WebGL2 Viewer SDK', 'Systems Engineering Philosophy'],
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
    title: `${p.title} — ${p.tagline} | Meet Kakadiya`,
    description: p.shortDesc,
    type: 'article',
    image: p.image,
    keywords: [p.title, p.category, ...p.metrics],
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
    title: `${b.title} | Meet Kakadiya`,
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
    <lastmod>2026-12-17</lastmod>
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
