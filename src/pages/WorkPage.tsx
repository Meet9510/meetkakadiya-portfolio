import React from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { SeoHead, SITE_URL, buildPersonSchema } from '../components/SeoHead';
import { ARCHIVE_BUILDS, PROFILE, PROJECTS } from '../data/portfolioData';

export const WorkPage: React.FC = () => {
  return (
    <main className="chapter page-shell">
      <SeoHead
        title="Engineered Work & Case Studies — Meet R. Kakadiya"
        description="Complete engineering portfolio of Meet R. Kakadiya: Sentinel AI fraud detection (0.9787 AUC), ZEROTRACE distributed host (28,124 LOC), TimeGrid CP-SAT solver, Aurum Studio 3D v2.0.0 WebGL2 SDK (13,269 LOC), and 12.5M-row Amazon ML entity resolution."
        path="/work"
        image="/images/aurum-studio-v2-ui.png"
        keywords={[
          'Meet Kakadiya projects',
          'Aurum Studio 3D v2.0.0',
          'Sentinel AI LightGBM',
          'TimeGrid OR-Tools CP-SAT',
          'ZEROTRACE distributed server',
        ]}
        jsonLd={[
          buildPersonSchema(),
          {
            '@type': 'CollectionPage',
            '@id': `${SITE_URL}/work`,
            url: `${SITE_URL}/work`,
            name: `Engineered Work — ${PROFILE.fullName}`,
            about: { '@id': `${SITE_URL}/#person` },
          },
        ]}
      />
      <Link to="/" className="editorial-link" style={{ marginBottom: 32 }}>
        <ArrowLeft size={15} />
        <span>Back to home</span>
      </Link>

      <div className="case-header">
        <div className="thinking-kicker">01 / COMPLETE SYSTEMS &amp; ML INDEX</div>
        <h1 className="case-title">
          Engineered work, <em>measured cleanly.</em>
        </h1>
        <p className="case-lead">
          Five flagship systems spanning fraud intelligence, distributed coordination, constraint optimization, WebGL2 optics, and 12.5M-record entity resolution—plus supporting hardware and mobile builds.
        </p>
      </div>

      <div className="work-gallery">
        {PROJECTS.map((project) => (
          <article key={project.slug} className={project.featured ? 'work-featured' : undefined}>
            <Link to={`/work/${project.slug}`} className="work-artwork" style={{ marginBottom: project.featured ? 0 : 20 }}>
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
              <span className="circle-arrow" aria-hidden="true">
                <ArrowUpRight size={17} />
              </span>
              <div className="work-artwork-foot">
                <span>{project.footerLabel}</span>
                <span>{project.metrics[0]}</span>
              </div>
            </Link>

            <div>
              <div className="work-meta-line">
                <span className="work-meta-num">{project.index}</span>
                <span>{project.category}</span>
              </div>
              <h2 className="work-card-title">{project.title}</h2>
              <p className="work-card-desc">{project.shortDesc}</p>
              <div className="metric-chips">
                {project.metrics.map((m) => (
                  <span key={m} className="metric-chip">
                    {m}
                  </span>
                ))}
              </div>
              <div className="work-links-row">
                <Link to={`/work/${project.slug}`} className="editorial-link">
                  <span>Read case study</span>
                  <ArrowUpRight size={15} />
                </Link>
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="editorial-link" style={{ color: 'var(--muted-warm)' }}>
                    <span>Live site</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="editorial-link" style={{ color: 'var(--muted-warm)' }}>
                    <span>GitHub</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="section-head" style={{ paddingTop: 56, marginTop: 24 }}>
        <div className="thinking-kicker">02 / ADDITIONAL EXPERIMENTS &amp; HACKATHON BUILDS</div>
        <div className="archive-grid" style={{ marginTop: 24 }}>
          {ARCHIVE_BUILDS.slice(2).map((item) => (
            <div key={item.id} className="archive-card">
              <div className="archive-thumb">
                <img src={item.image} alt={item.title} />
                <span className="archive-badge">{item.metricBadge}</span>
              </div>
              <span className="archive-eye">{item.eyebrow}</span>
              <h3 className="archive-title">{item.title}</h3>
              <p className="archive-desc">{item.shortDesc}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
};
