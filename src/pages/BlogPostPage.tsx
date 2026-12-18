import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock, Copy } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { SeoHead, SITE_URL, buildPersonSchema } from '../components/SeoHead';
import { BLOG_POSTS } from '../data/blogsData';
import { PROJECTS } from '../data/portfolioData';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const currentIdx = BLOG_POSTS.findIndex((p) => p.slug === slug);
  const post = currentIdx >= 0 ? BLOG_POSTS[currentIdx] : BLOG_POSTS[0];
  const nextPost = BLOG_POSTS[(Math.max(0, currentIdx) + 1) % BLOG_POSTS.length];
  const relatedProject = post.relatedProjectSlug
    ? PROJECTS.find((p) => p.slug === post.relatedProjectSlug)
    : undefined;

  const [cadWipe, setCadWipe] = useState(48);
  const [copied, setCopied] = useState(false);

  const jsonLd = useMemo(
    () => [
      buildPersonSchema(),
      {
        '@type': 'BlogPosting',
        '@id': `${SITE_URL}/blogs/${post.slug}#article`,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/blogs/${post.slug}`,
        },
        headline: post.title,
        description: post.seoDescription,
        image: `${SITE_URL}${post.coverImage}`,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        keywords: post.keywords.join(', '),
        author: { '@id': `${SITE_URL}/#person` },
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: post.hiringSignal.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: post.hiringSignal.answer,
            },
          },
          ...post.businessImpact.slice(0, 2).map((b) => ({
            '@type': 'Question',
            name: `Business value: ${b.title}`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: b.detail,
            },
          })),
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blogs', item: `${SITE_URL}/blogs` },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.title,
            item: `${SITE_URL}/blogs/${post.slug}`,
          },
        ],
      },
    ],
    [post]
  );

  const handleCopySnippet = async () => {
    if (!post.codeExample) return;
    try {
      await navigator.clipboard.writeText(post.codeExample.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="chapter page-shell">
      <SeoHead
        title={`${post.title.length <= 58 ? post.title : `${post.title.slice(0, 58).replace(/\s+\S*$/, '')}`} | Meet Kakadiya`}
        description={post.seoDescription}
        path={`/blogs/${post.slug}`}
        type="article"
        image={post.coverImage}
        keywords={post.keywords}
        publishedTime={post.publishedAt}
        modifiedTime={post.updatedAt}
        jsonLd={jsonLd}
      />

      <div className="blog-breadcrumbs">
        <Link to="/blogs" className="editorial-link" style={{ marginBottom: 0 }}>
          <ArrowLeft size={15} />
          <span>Back to all engineering blogs</span>
        </Link>
        <span className="blog-date-meta">
          <Clock size={12} />
          <span>
            {post.publishedAt} · {post.readTime}
          </span>
        </span>
      </div>

      <header className="case-header" style={{ marginTop: 28 }}>
        <div className="thinking-kicker">
          {post.index} / {post.category.toUpperCase()}
        </div>
        <h1 className="case-title" style={{ fontSize: 'clamp(32px, 5vw, 68px)', lineHeight: 1.04 }}>
          {post.title}
        </h1>
        <p className="case-lead">{post.subtitle}</p>

        <div className="blog-metrics-bar">
          {post.heroMetrics.map((m) => (
            <div key={m.label} className="blog-metric-cell">
              <span>{m.label}</span>
              <strong>{m.value}</strong>
            </div>
          ))}
        </div>

        {relatedProject && (
          <div className="work-links-row" style={{ marginTop: 24 }}>
            <Link to={`/work/${relatedProject.slug}`} className="pill-cta">
              <span>Inspect {relatedProject.title} Case Study</span>
              <ArrowUpRight size={15} />
            </Link>
            {relatedProject.liveUrl && (
              <a
                href={relatedProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="editorial-link"
              >
                <span>Open live deployment</span>
                <ArrowUpRight size={15} />
              </a>
            )}
            {relatedProject.githubUrl && (
              <a
                href={relatedProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="editorial-link"
              >
                <span>View GitHub repository</span>
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        )}
      </header>

      <div className="work-artwork" style={{ maxWidth: 1120 }}>
        <div className="browser-chrome">
          <div className="browser-dots">
            <span />
            <span />
            <span />
          </div>
          <span>meetkakadiya.vercel.app/blogs/{post.slug}</span>
          <span className="browser-chrome-arrow">↗</span>
        </div>
        <div className="work-artwork-media">
          <img src={post.coverImage} alt={post.coverAlt} />
        </div>
      </div>

      <div className="editorial-about-layout" style={{ marginTop: 56 }}>
        <aside className="editorial-aside" aria-label="Article sections">
          {post.sections.map((sec) => (
            <a key={sec.id} href={`#${sec.id}`}>
              {sec.eyebrow}
            </a>
          ))}
          <a href="#impact-matrix">04 / Business &amp; Developer Value</a>
          <a href="#hiring-signal">05 / Engineering Team Signal</a>
          {post.codeExample && <a href="#sdk-quickstart">06 / Embed Quickstart</a>}
        </aside>

        <article className="blog-article-body">
          {/* Interactive CAD-to-Render wipe on Aurum Studio v2.0.0 article */}
          {post.slug === 'aurum-studio-v2-webgl2-sdk-architecture' && (
            <section className="case-chapter" style={{ paddingTop: 0, borderTop: 0 }}>
              <div className="case-chapter-eye">INTERACTIVE PRE-PRODUCTION VIEW · CAD WIREFRAME VS PHYSICAL OPTICS</div>
              <h2>From raw MatrixGold/Rhino mesh to 60 FPS WebGL2 dispersion</h2>
              <p>
                Drag the divider below to inspect how Aurum Studio 3D transforms unshaded CAD surface tessellation into multi-bounce gemstone refraction and 18K alloy specular reflections directly inside the browser.
              </p>

              <div className="aurum-compare-box">
                <img
                  src="/images/aurum-cad-render.jpg"
                  alt="Aurum Studio 3D physical gemstone dispersion and 18K yellow gold render"
                  className="aurum-compare-base"
                />
                <div
                  className="aurum-compare-overlay"
                  style={{ clipPath: `inset(0 ${100 - cadWipe}% 0 0)` }}
                >
                  <img
                    src="/images/aurum-cad-wireframe.jpg"
                    alt="Raw CAD wireframe surface geometry prior to WebGL2 shader pipeline"
                  />
                </div>
                <div className="aurum-compare-divider" style={{ left: `${cadWipe}%` }} />
                <span className="aurum-compare-tag left">CAD WIREFRAME</span>
                <span className="aurum-compare-tag right">AURUM V2.0.0 RENDER</span>
                <input
                  type="range"
                  min={8}
                  max={92}
                  value={cadWipe}
                  onChange={(e) => setCadWipe(Number(e.target.value))}
                  aria-label="Compare raw CAD geometry against Aurum Studio 3D optical render"
                  className="aurum-compare-range"
                />
              </div>
            </section>
          )}

          {post.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="case-chapter">
              <div className="case-chapter-eye">{sec.eyebrow}</div>
              <h2>{sec.heading}</h2>
              {sec.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}

              {sec.bullets && (
                <div className="blog-bullets">
                  {sec.bullets.map((b) => (
                    <div key={b.label} className="blog-bullet-card">
                      <strong>{b.label}</strong>
                      <p>{b.detail}</p>
                    </div>
                  ))}
                </div>
              )}

              {sec.callout && <blockquote className="blog-callout">{sec.callout}</blockquote>}
            </section>
          ))}

          {/* Dual-Column Business & Developer Value Matrix */}
          <section id="impact-matrix" className="case-chapter">
            <div className="case-chapter-eye">04 / MEASURABLE LEVERAGE</div>
            <h2>How this engineering helps businesses &amp; developers</h2>

            <div className="blog-impact-split">
              <div className="blog-impact-col">
                <div className="blog-impact-kicker">FOR BUSINESSES &amp; OPERATIONS</div>
                {post.businessImpact.map((item) => (
                  <div key={item.title} className="blog-impact-item">
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="blog-impact-col">
                <div className="blog-impact-kicker">FOR DEVELOPERS &amp; ENGINEERING TEAMS</div>
                {post.developerImpact.map((item) => (
                  <div key={item.title} className="blog-impact-item">
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Hiring & Systems Mindset Signal */}
          <section id="hiring-signal" className="case-chapter">
            <div className="case-chapter-eye">05 / CRITICAL THINKING &amp; ENGINEERING PHILOSOPHY</div>
            <h2>{post.hiringSignal.question}</h2>
            <div className="blog-signal-box">
              <p>{post.hiringSignal.answer}</p>
            </div>
          </section>

          {/* Copy-Ready Developer Snippet */}
          {post.codeExample && (
            <section id="sdk-quickstart" className="case-chapter">
              <div className="case-chapter-eye">06 / DEVELOPER INTEGRATION SNIPPET</div>
              <h2>{post.codeExample.caption}</h2>
              <div className="blog-code-wrap">
                <div className="blog-code-bar">
                  <span>{post.codeExample.language.toUpperCase()} · AURUM-VIEWER-SDK</span>
                  <button
                    type="button"
                    className="blog-copy-btn"
                    onClick={handleCopySnippet}
                  >
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copied ? 'Copied' : 'Copy snippet'}</span>
                  </button>
                </div>
                <pre className="blog-code-pre">
                  <code>{post.codeExample.code}</code>
                </pre>
              </div>
            </section>
          )}

          {/* Next Article Link */}
          <div style={{ borderTop: '1px solid var(--line)', paddingTop: 32, marginTop: 24 }}>
            <div className="thinking-kicker">NEXT ENGINEERING NOTE</div>
            <Link
              to={`/blogs/${nextPost.slug}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
                padding: '12px 0 36px',
              }}
            >
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 3.6vw, 44px)' }}>
                {nextPost.title}
              </span>
              <ArrowRight size={24} style={{ flexShrink: 0, color: 'var(--accent)' }} />
            </Link>
          </div>
        </article>
      </div>

      <Footer />
    </main>
  );
};
