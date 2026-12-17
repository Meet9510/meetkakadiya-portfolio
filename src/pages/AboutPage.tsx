import React from 'react';
import { ArrowLeft, ArrowUpRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { SeoHead, SITE_URL, buildPersonSchema } from '../components/SeoHead';
import { PROFILE } from '../data/portfolioData';

export const AboutPage: React.FC = () => {
  const capabilityGroups = [
    {
      title: 'Machine Learning, Data & Optimization',
      items:
        'Python · LightGBM · XGBoost · Scikit-learn · Optuna (TPE) · SMOTE · SHAP Explainability · Pandas · NumPy · RapidFuzz · Google OR-Tools CP-SAT · Constraint Programming · PyTorch / TensorFlow',
    },
    {
      title: 'Systems, Backend & Distributed Coordination',
      items:
        'Node.js · TypeScript · FastAPI · Express · WebSockets (ws) · MySQL · SQLAlchemy Async · MongoDB · RCON Protocol · Mutual-Exclusion Leases · Electron · Rclone / Google Drive API · Tailscale / Playit.gg',
    },
    {
      title: 'Graphics, Frontend & Mobile',
      items:
        'React 18 · TypeScript · Vite · Three.js · React Three Fiber · WebGL2 GLSL Shaders · three-mesh-bvh · Streamlit · Flutter / SQLite (sqflite) · Vanilla JS Proxy State',
    },
    {
      title: 'Design Systems & CS Foundations',
      items:
        'Kakadiya Graphic (1.5+ yrs Brand & Visual Systems) · Technical Architecture Diagrams · Data Structures & Algorithms · Operating Systems · DBMS · OOP',
    },
  ];

  return (
    <main className="chapter page-shell">
      <SeoHead
        title="About Meet R. Kakadiya — First-Principles Systems & ML Philosophy"
        description="Engineering philosophy, technical experience (Xylofy AI, Kakadiya Graphic, Uka Tarsadia University), memory budgets, and systems expertise of Meet R. Kakadiya."
        path="/about"
        type="profile"
        image="/images/meet-about-portrait.jpg"
        keywords={[
          'Meet Kakadiya about',
          'Systems & ML Engineer India',
          'Xylofy AI Intern',
          'Uka Tarsadia University Computer Engineering',
        ]}
        jsonLd={[
          buildPersonSchema(),
          {
            '@type': 'ProfilePage',
            '@id': `${SITE_URL}/about`,
            url: `${SITE_URL}/about`,
            mainEntity: { '@id': `${SITE_URL}/#person` },
          },
        ]}
      />
      <Link to="/" className="editorial-link" style={{ marginBottom: 32 }}>
        <ArrowLeft size={15} />
        <span>Back to home</span>
      </Link>

      <div className="case-header">
        <div className="thinking-kicker">ABOUT / MEET R. KAKADIYA</div>
        <h1 className="case-title">
          Wide thinking, <em>grounded in how engines actually run.</em>
        </h1>
        <p className="case-lead">
          I build systems and machine learning pipelines without treating any layer as a black box—connecting mathematics, memory budgets, distributed reliability, and interface clarity across domains.
        </p>
      </div>

      <div className="editorial-about-layout">
        <aside className="editorial-aside">
          <a href="#mindset">01 / Wide Thinking</a>
          <a href="#training">02 / Model Internals</a>
          <a href="#systems">03 / Memory &amp; Scale</a>
          <a href="#experience">04 / Experience &amp; Education</a>
          <a href="#capabilities">05 / Capabilities</a>
        </aside>

        <div>
          <div style={{ marginBottom: 40, border: '1px solid var(--line-warm)', overflow: 'hidden', maxWidth: 460 }}>
            <img
              src="/images/meet-about-portrait.jpg"
              alt="Meet Kakadiya studio portrait"
              style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', objectPosition: 'center 15%' }}
            />
          </div>

          <section id="mindset" className="case-chapter">
            <div className="case-chapter-eye">01 / WIDE THINKING</div>
            <h2>Why I refuse to stay narrow</h2>
            <p>
              Real engineering problems rarely stay inside one silo. When shipping fraud intelligence, accuracy alone fails unless SMOTE leakage is controlled, Optuna explores leaf complexity safely, and SHAP explains why every flag triggered. When coordinating multiplayer clusters, a dashboard is useless without child-process watchdogs, stale-lock recovery, and streaming world backups.
            </p>
            <p>
              Whether reverse-engineering commercial WebGL2 diamond shaders or designing out-of-core Parquet pipelines for 12.5M records, I focus on understanding the complete mechanical chain from first principles to user experience.
            </p>
          </section>

          <section id="training" className="case-chapter">
            <div className="case-chapter-eye">02 / MODEL TRAINING &amp; OPTIMIZATION</div>
            <h2>Knowing when to train—and when to formulate constraints</h2>
            <p>
              Sentinel AI taught me how real-world ML succeeds: not chasing raw accuracy on 3.5% fraud imbalance, but engineering behavioral ratios, keeping SMOTE strictly inside training folds, bounding inference under 15 ms, and exposing per-transaction SHAP waterfalls for risk decisions.
            </p>
            <p>
              TimeGrid proved the complementary rule: institutional timetable scheduling across shared labs and faculty workloads is better solved via mathematical invariants in Google OR-Tools CP-SAT combined with learned statistical priors than end-to-end neural guessing.
            </p>
          </section>

          <section id="systems" className="case-chapter">
            <div className="case-chapter-eye">03 / MEMORY CEILINGS, THROUGHPUT &amp; INFRASTRUCTURE</div>
            <h2>Designing for constrained compute</h2>
            <p>
              Strict memory and cost budgets sharpen architecture. In the Amazon ML entity resolution pipeline, replacing naive joins over 22.7 trillion candidate pairs with multi-key inverted indexing, 50K Parquet checkpoints, and float32 NumPy streaming kept LightGBM training under 2 GB RAM.
            </p>
            <p>
              In Aurum Studio, spatial BVH trees reduced ray-triangle checks from O(N) to O(log N) and baked normal-distance cubemaps delivered 60 FPS multi-bounce refraction in browser shaders.
            </p>
          </section>

          <section id="experience" className="case-chapter">
            <div className="case-chapter-eye">04 / EXPERIENCE &amp; BACKGROUND</div>
            <h2>Delivered work &amp; engineering training</h2>
            <p>
              <strong>Xylofy AI (March 2026 – May 2026, Remote)</strong> — AI &amp; Data Analyst Intern. Built Sentinel AI fraud intelligence (0.9787 ROC-AUC, &lt;15 ms), Telco Customer Churn models (7,043 records, 80% accuracy), and a 300 MB review sentiment pipeline.
            </p>
            <p>
              <strong>Kakadiya Graphic (1.5+ Years)</strong> — Led visual identity, typography, and digital design work that still shapes my technical UI hierarchy and product communication today.
            </p>
            <p>
              <strong>Uka Tarsadia University</strong> — B.Tech in Computer Engineering (Computer Engineering core: Data Structures &amp; Algorithms, Operating Systems, DBMS, OOP, Machine Learning).
            </p>
          </section>

          <section id="capabilities" className="case-chapter">
            <div className="case-chapter-eye">05 / FULL STACK &amp; CAPABILITIES</div>
            <h2>Verified tools &amp; foundations</h2>
            <div style={{ marginTop: 20 }}>
              {capabilityGroups.map((group) => (
                <details key={group.title} className="work-details" open>
                  <summary>
                    <strong style={{ fontSize: 16, fontWeight: 500, color: 'var(--ink)' }}>{group.title}</strong>
                    <Plus size={15} />
                  </summary>
                  <div className="work-details-body" style={{ paddingTop: 4 }}>
                    {group.items}
                  </div>
                </details>
              ))}
            </div>

            <div className="work-links-row" style={{ marginTop: 32 }}>
              <a href={`mailto:${PROFILE.email}`} className="pill-cta">
                <span>Email {PROFILE.email}</span>
                <ArrowUpRight size={15} />
              </a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="editorial-link">
                <span>GitHub (Meet9510)</span>
                <ArrowUpRight size={15} />
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="editorial-link">
                <span>LinkedIn</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
};
