import React, { useMemo } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { SeoHead, SITE_URL, buildPersonSchema } from '../components/SeoHead';
import { PROJECTS } from '../data/portfolioData';

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const currentIdx = PROJECTS.findIndex((p) => p.slug === slug);
  const project = currentIdx >= 0 ? PROJECTS[currentIdx] : PROJECTS[0];
  const nextProject = PROJECTS[(Math.max(0, currentIdx) + 1) % PROJECTS.length];

  const jsonLd = useMemo(
    () => [
      buildPersonSchema(),
      {
        '@type': 'SoftwareSourceCode',
        '@id': `${SITE_URL}/work/${project.slug}#project`,
        name: project.title,
        description: project.shortDesc,
        url: `${SITE_URL}/work/${project.slug}`,
        codeRepository: project.githubUrl || undefined,
        author: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}/work` },
          { '@type': 'ListItem', position: 3, name: project.title, item: `${SITE_URL}/work/${project.slug}` },
        ],
      },
    ],
    [project]
  );

  return (
    <main className="chapter page-shell">
      <SeoHead
        title={`${project.title} — ${project.category} | Meet Kakadiya`}
        description={project.shortDesc.slice(0, 158)}
        path={`/work/${project.slug}`}
        type="article"
        image={project.image}
        keywords={[project.title, project.category, 'Meet Kakadiya', ...project.metrics]}
        jsonLd={jsonLd}
      />
      <Link to="/work" className="editorial-link" style={{ marginBottom: 32 }}>
        <ArrowLeft size={15} />
        <span>Back to all work</span>
      </Link>

      <header className="case-header">
        <div className="thinking-kicker">
          {project.index} / {project.category.toUpperCase()}
        </div>
        <h1 className="case-title">{project.title}</h1>
        <p className="case-lead">{project.tagline} — {project.shortDesc}</p>

        <div className="metric-chips" style={{ marginTop: 24 }}>
          {project.metrics.map((m) => (
            <span key={m} className="metric-chip">
              {m}
            </span>
          ))}
        </div>

        <div className="work-links-row" style={{ marginTop: 24 }}>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="pill-cta">
              <span>Visit live deployment</span>
              <ArrowUpRight size={15} />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="editorial-link">
              <span>Inspect GitHub repository</span>
              <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </header>

      <div className="work-artwork" style={{ maxWidth: 1120 }}>
        <div className="browser-chrome">
          <div className="browser-dots">
            <span />
            <span />
            <span />
          </div>
          <span>{project.browserHost}</span>
          <span className="browser-chrome-arrow">↗</span>
        </div>
        <div className="work-artwork-media">
          <img src={project.image} alt={project.imageAlt} />
        </div>
      </div>

      <article className="case-body">
        <div className="case-chapter">
          <div className="case-chapter-eye">01 / THE PROBLEM</div>
          <h2>Why existing approaches break</h2>
          <p>{project.opportunity}</p>
        </div>

        <div className="case-chapter">
          <div className="case-chapter-eye">02 / ENGINEERING APPROACH</div>
          <h2>What I architected &amp; built</h2>
          <p>{project.engineeringRole}</p>
        </div>

        <div className="case-chapter">
          <div className="case-chapter-eye">03 / VERIFIED NUMBERS &amp; TECHNICAL SPECS</div>
          <h2>Real metrics &amp; internals</h2>
          <table className="spec-table">
            <tbody>
              {project.specs.map((spec) => (
                <tr key={spec.label}>
                  <th>{spec.label}</th>
                  <td>{spec.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {project.slug === 'sentinel-ai' && (
          <div className="case-chapter">
            <div className="case-chapter-eye">03B / EMPIRICAL MODEL PLOTS</div>
            <h2>Training curves &amp; SHAP global attribution</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginTop: 18, alignItems: 'start' }}>
              <div className="plot-card">
                <img src="/images/sentinel-models.png" alt="Sentinel AI Model Comparison" />
              </div>
              <div className="plot-card">
                <img src="/images/sentinel-shap.png" alt="Sentinel AI SHAP Feature Importance" />
              </div>
            </div>
          </div>
        )}

        {project.slug === 'aurum-studio' && (
          <div className="case-chapter">
            <div className="case-chapter-eye">03B / V2.0.0 OPTICAL SHOWROOM &amp; ENGINEERING DEEP DIVE</div>
            <h2>Cathedral Dispersion, CAD Wireframes &amp; Viewer SDK</h2>
            <p>
              Aurum Studio 3D v2.0.0 pairs a real-time WebGL2 showroom (5 CAD formats, 17 gemstone presets, 11 hallmarked alloys) with a standalone <code style={{ color: 'var(--accent-soft)' }}>aurum-viewer-sdk</code> built on iterative AABB BVH picking and 9-tap shadow smoothing.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18, marginTop: 18 }}>
              <div className="archive-thumb" style={{ aspectRatio: '16 / 10' }}>
                <img src="/images/aurum-cathedral-diamond.png" alt="Aurum Studio 3D Royal Cathedral Diamond Halo on Petrol Teal Stage" style={{ filter: 'none' }} />
                <span className="archive-badge">17 GEMS · IOR 2.417</span>
              </div>
              <div className="archive-thumb" style={{ aspectRatio: '16 / 10' }}>
                <img src="/images/aurum-cad-wireframe.jpg" alt="MatrixGold Rhino CAD Wireframe Mesh" style={{ filter: 'none' }} />
                <span className="archive-badge">5 CAD FORMATS (.3DM/.GLB)</span>
              </div>
            </div>
            <div className="work-links-row" style={{ marginTop: 22 }}>
              <Link to="/blogs/aurum-studio-v2-webgl2-sdk-architecture" className="editorial-link">
                <span>Read the Aurum v2.0.0 Architecture &amp; ROI Blog Post</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        )}

        <div className="case-chapter">
          <div className="case-chapter-eye">04 / THE BIGGER PICTURE</div>
          <h2>What this taught me</h2>
          <p>{project.biggerPicture}</p>
        </div>

        <div style={{ borderTop: '1px solid var(--line)', paddingTop: 32, marginTop: 24 }}>
          <div className="thinking-kicker">NEXT CASE STUDY</div>
          <Link
            to={`/work/${nextProject.slug}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 0 36px',
            }}
          >
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(30px, 4vw, 48px)' }}>
              {nextProject.title}
            </span>
            <ArrowRight size={24} style={{ color: 'var(--accent)' }} />
          </Link>
        </div>
      </article>

      <Footer />
    </main>
  );
};
