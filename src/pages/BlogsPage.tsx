import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { SeoHead, SITE_URL, buildPersonSchema } from '../components/SeoHead';
import { BLOG_POSTS, BlogPost } from '../data/blogsData';
import { PROFILE } from '../data/portfolioData';

export const BlogsPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | BlogPost['categorySlug']>('all');

  const visiblePosts = useMemo(() => {
    if (filter === 'all') return BLOG_POSTS;
    return BLOG_POSTS.filter((p) => p.categorySlug === filter);
  }, [filter]);

  const jsonLd = useMemo(
    () => [
      buildPersonSchema(),
      {
        '@type': 'Blog',
        '@id': `${SITE_URL}/blogs`,
        url: `${SITE_URL}/blogs`,
        name: `${PROFILE.fullName} — Engineering Notes & Systems Architecture Blog`,
        description:
          'First-principles engineering essays on WebGL2 3D SDK architecture (Aurum Studio 3D v2.0.0), out-of-core ML systems, explainable fraud scoring, CP-SAT solvers, and software philosophy.',
        author: { '@id': `${SITE_URL}/#person` },
        blogPost: BLOG_POSTS.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.title,
          url: `${SITE_URL}/blogs/${post.slug}`,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          description: post.seoDescription,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blogs', item: `${SITE_URL}/blogs` },
        ],
      },
    ],
    []
  );

  const featuredLead = visiblePosts[0];
  const restPosts = visiblePosts.slice(1);

  return (
    <main className="chapter page-shell">
      <SeoHead
        title="Engineering Blogs — Aurum Studio 3D v2.0.0, ML Systems & First Principles | Meet Kakadiya"
        description="Technical architecture essays by Meet R. Kakadiya covering Aurum Studio 3D v2.0.0 WebGL2 SDK, BVH picking, out-of-core ML, OR-Tools CP-SAT, and systems philosophy for hiring teams and developers."
        path="/blogs"
        type="website"
        image="/images/aurum-studio-v2-ui.png"
        keywords={[
          'Meet Kakadiya blog',
          'Aurum Studio 3D v2.0.0 architecture',
          'WebGL2 diamond shader SDK',
          'Systems & ML engineering essays',
        ]}
        jsonLd={jsonLd}
      />

      <Link to="/" className="editorial-link" style={{ marginBottom: 32 }}>
        <ArrowLeft size={15} />
        <span>Back to home</span>
      </Link>

      <header className="case-header">
        <div className="thinking-kicker">01 / ENGINEERING BLOGS &amp; TECHNICAL ESSAYS</div>
        <h1 className="case-title">
          How systems are engineered, <em>beyond the surface demo.</em>
        </h1>
        <p className="case-lead">
          Deep architectural notes dissecting codebases I built—starting with Aurum Studio 3D v2.0.0 (13,269 LOC + embeddable Viewer SDK), business &amp; developer leverage, memory ceilings, and first-principles engineering philosophy.
        </p>
      </header>

      {/* Recruiter / Hiring Panel Critical-Thinking Summary Card */}
      <section className="blog-thesis-strip" aria-label="Engineering philosophy thesis">
        <div className="blog-thesis-head">
          <span className="thinking-kicker" style={{ margin: 0 }}>
            CRITICAL-THINKING LENS · BUSINESS &amp; ENGINEERING ALIGNMENT
          </span>
          <span className="blog-thesis-tag">BUILT FOR TECHNICAL TEAMS &amp; FOUNDERS</span>
        </div>
        <div className="blog-thesis-grid">
          <div>
            <h3>What these notes reveal about how I engineer</h3>
            <p>
              Every essay maps directly to verified source repositories: why naive solutions break under memory or mobile GPU budgets, what low-level algorithm or mathematical constraint fixed the root cause, and how that decision unlocks concrete ROI for businesses and developer speed.
            </p>
          </div>
          <div className="blog-thesis-pillars">
            <div>
              <strong>01 · Leverage Over One-Off Demos</strong>
              <span>Turning 4,446-line WebGL internals into a 5-line &lt;aurum-viewer&gt; SDK with .dispose() lifecycle safety.</span>
            </div>
            <div>
              <strong>02 · Explicit Hardware &amp; Latency Budgets</strong>
              <span>&lt;2 GB float32 RAM for 12.5M rows · ~12 ms fraud inference · Adaptive Low/Medium/Ultra GPU tiers.</span>
            </div>
            <div>
              <strong>03 · Owner Mentality in Production</strong>
              <span>Quantifying $0 server hosting, $3.6M net fraud shields, 0-clash schedules, and 5,610+ live SKU variants.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="filter-bar" style={{ marginTop: 40 }}>
        <div className="filter-pills" role="tablist" aria-label="Filter engineering blogs">
          {[
            { id: 'all', label: 'All notes' },
            { id: '3d-sdk', label: '3D & SDK' },
            { id: 'philosophy', label: 'Philosophy' },
            { id: 'ml-scale', label: 'ML & Scale' },
            { id: 'optimization', label: 'Optimization' },
          ].map((pill) => (
            <button
              key={pill.id}
              type="button"
              className="filter-pill"
              data-active={filter === pill.id}
              onClick={() => setFilter(pill.id as typeof filter)}
            >
              {pill.label}
            </button>
          ))}
        </div>
        <span className="filter-count">0{visiblePosts.length} PUBLISHED ARTICLES</span>
      </div>

      {/* Featured Lead Blog */}
      {featuredLead && (
        <article className="work-featured blog-featured-card">
          <Link to={`/blogs/${featuredLead.slug}`} className="work-artwork">
            <div className="browser-chrome">
              <div className="browser-dots">
                <span />
                <span />
                <span />
              </div>
              <span>meetkakadiya.vercel.app/blogs/{featuredLead.slug}</span>
              <span className="browser-chrome-arrow">↗</span>
            </div>
            <div className="work-artwork-media">
              <img src={featuredLead.coverImage} alt={featuredLead.coverAlt} />
            </div>
            <span className="circle-arrow" aria-hidden="true">
              <ArrowUpRight size={17} />
            </span>
            <div className="work-artwork-foot">
              <span>{featuredLead.category}</span>
              <span>{featuredLead.readTime}</span>
            </div>
          </Link>

          <div>
            <div className="work-meta-line">
              <span className="work-meta-num">{featuredLead.index}</span>
              <span>{featuredLead.category}</span>
              {featuredLead.isNew && <span className="mvp-pill">NEW DEEP DIVE</span>}
            </div>
            <h2 className="work-card-title" style={{ fontSize: 'clamp(28px, 3vw, 42px)' }}>
              {featuredLead.title}
            </h2>
            <p className="work-card-desc">{featuredLead.subtitle}</p>

            <div className="metric-chips">
              {featuredLead.heroMetrics.slice(0, 4).map((m) => (
                <span key={m.label} className="metric-chip">
                  {m.value}
                </span>
              ))}
            </div>

            <div className="work-links-row">
              <Link to={`/blogs/${featuredLead.slug}`} className="editorial-link">
                <span>Read full engineering note</span>
                <ArrowUpRight size={15} />
              </Link>
              <span className="blog-date-meta">
                <Clock size={12} />
                <span>{featuredLead.publishedAt}</span>
              </span>
            </div>
          </div>
        </article>
      )}

      {/* Remaining Blog Cards Grid */}
      {restPosts.length > 0 && (
        <div className="blog-grid">
          {restPosts.map((post) => (
            <Link key={post.slug} to={`/blogs/${post.slug}`} className="blog-card">
              <div className="archive-thumb">
                <img src={post.coverImage} alt={post.coverAlt} />
                <span className="archive-badge">{post.heroMetrics[0]?.value || post.category}</span>
              </div>

              <div className="blog-card-meta">
                <span>
                  {post.index} / {post.category}
                </span>
                <span>{post.readTime}</span>
              </div>

              <h2 className="blog-card-title">{post.title}</h2>
              <p className="blog-card-desc">{post.subtitle}</p>

              <div className="metric-chips" style={{ margin: '4px 0 8px' }}>
                {post.heroMetrics.slice(1, 4).map((m) => (
                  <span key={m.label} className="metric-chip">
                    {m.value}
                  </span>
                ))}
              </div>

              <span className="editorial-link" style={{ alignSelf: 'flex-start', marginTop: 'auto' }}>
                <span>Read technical article</span>
                <ArrowUpRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      )}

      <Footer />
    </main>
  );
};
