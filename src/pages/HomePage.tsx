import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Minus,
  Plus,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ParticlePortrait } from '../components/ParticlePortrait';
import { SignalExplorer } from '../components/SignalExplorer';
import { SignalText } from '../components/SignalText';
import { Footer } from '../components/Footer';
import { SeoHead, SITE_URL, buildPersonSchema, buildWebsiteSchema } from '../components/SeoHead';
import { BLOG_POSTS } from '../data/blogsData';
import {
  ARCHIVE_BUILDS,
  EXPERTISE_TRACKS,
  JOURNEY_NODES,
  MORE_WORK_ROWS,
  PROFILE,
  PROJECTS,
  PROOF_STATS,
} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  motionEnabled: boolean;
  onSectionChange: (id: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  motionEnabled,
  onSectionChange,
}) => {
  const [openTrackIdx, setOpenTrackIdx] = useState(0);
  const [archiveFilter, setArchiveFilter] = useState<'all' | 'ml' | 'systems' | 'mobile'>('all');
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sections = ['top', 'about', 'work', 'expertise', 'impact', 'archive', 'philosophy', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            onSectionChange(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    if (!motionEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return () => observer.disconnect();
    }

    const ctx = gsap.context(() => {
      // 1. Hero line-mask entrance
      gsap.fromTo(
        '.hero .reveal-line',
        { yPercent: 105, filter: 'blur(5px)' },
        {
          yPercent: 0,
          filter: 'blur(0px)',
          duration: 1.25,
          stagger: 0.12,
          ease: 'power4.out',
          clearProps: 'transform,filter',
        }
      );

      gsap.fromTo(
        '.hero-subtitle',
        { filter: 'blur(3px)', y: 8 },
        {
          filter: 'blur(0px)',
          y: 0,
          duration: 0.75,
          delay: 0.15,
          ease: 'power2.out',
          clearProps: 'filter,transform',
        }
      );

      // 2. Hero parallax scrub on scroll
      gsap.to('.hero-center', {
        y: -65,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: '25% top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // 3. Display Heading blur-in focus across sections
      gsap.utils.toArray<HTMLElement>('.chapter h2, .brand-story h3').forEach((el) => {
        gsap.fromTo(
          el,
          { filter: 'blur(7px)', y: 14, opacity: 0.65 },
          {
            filter: 'blur(0px)',
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'filter,transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 91%',
              once: true,
            },
          }
        );
      });

      // 4. Editorial scroll reveals
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 93%',
              once: true,
            },
          }
        );
      });

      // 5. Work image clip-path scrub
      gsap.utils.toArray<HTMLElement>('.work-artwork').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(6% 3% 6% 3%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              end: 'top 40%',
              scrub: 0.65,
            },
          }
        );
      });

      // 6. Giant KPI letter-spacing scrub
      gsap.fromTo(
        '.giant-kpi',
        { letterSpacing: '-0.08em' },
        {
          letterSpacing: '-0.045em',
          ease: 'none',
          scrollTrigger: {
            trigger: '.impact-lead',
            start: 'top bottom',
            end: 'top 35%',
            scrub: 0.8,
          },
        }
      );

      // 7. Milestone horizontal slide-in
      gsap.utils.toArray<HTMLElement>('.story-node').forEach((el, idx) => {
        gsap.fromTo(
          el,
          { x: 20 },
          {
            x: 0,
            duration: 0.75,
            delay: 0.08 * idx,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, mainRef);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, [motionEnabled, onSectionChange]);

  const featuredProject = PROJECTS[0];
  const gridProjects = [PROJECTS[1], PROJECTS[2]];

  const filteredArchive =
    archiveFilter === 'all'
      ? ARCHIVE_BUILDS
      : ARCHIVE_BUILDS.filter((b) => b.category === archiveFilter);

  const activeTrack = EXPERTISE_TRACKS[openTrackIdx];

  return (
    <main ref={mainRef} id="main-content">
      <SeoHead
        title="Meet Kakadiya — Systems & Machine Learning Engineer"
        description="Meet R. Kakadiya — Systems & ML Engineer building 0.9787 AUC fraud models, 12.5M-row entity resolution, OR-Tools CP-SAT solvers, and Aurum Studio 3D WebGL2 SDK."
        path="/"
        type="website"
        image="/images/aurum-studio-v2-ui.png"
        keywords={[
          'Meet Kakadiya',
          'Meet R. Kakadiya',
          'Systems & Machine Learning Engineer',
          'Machine Learning Engineer Portfolio',
          'Aurum Studio 3D',
          'Sentinel AI LightGBM',
          'TimeGrid OR-Tools CP-SAT',
          'ZEROTRACE distributed systems',
          'WebGL2 Three.js 3D SDK',
        ]}
        jsonLd={[
          buildPersonSchema(),
          buildWebsiteSchema(),
          {
            '@type': 'ProfilePage',
            '@id': `${SITE_URL}/`,
            url: `${SITE_URL}/`,
            name: 'Meet R. Kakadiya — Systems & Machine Learning Engineering Portfolio',
            mainEntity: { '@id': `${SITE_URL}/#person` },
          },
        ]}
      />
      {/* ================================================================
          HERO
         ================================================================ */}
      <section id="top" className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <ParticlePortrait imageSrc="/images/meet-hero-portrait.jpg" motionEnabled={motionEnabled} />

        <div className="hero-topline">
          <div className="hero-topline-left">
            <span className="live-dot" aria-hidden="true" />
            <SignalText text="SYSTEMS. MODELS. FIRST PRINCIPLES." triggerOnHover={false} />
          </div>
          <span className="hero-topline-right">BASED IN INDIA · THINKING BEYOND</span>
        </div>

        <aside className="hero-side-note" aria-hidden="true">
          <span className="hero-side-code">01 / PRESENCE</span>
          <span className="hero-side-plus">+</span>
          <div className="hero-side-list">
            <span>SYSTEM DESIGN</span>
            <span>MODEL TRAINING</span>
            <span>REAL PROBLEMS</span>
          </div>
        </aside>

        <div className="hero-center">
          <span className="hero-eyebrow">
            <SignalText text="A WIDE-THINKING APPROACH TO ENGINEERING" triggerOnHover={false} />
          </span>
          <h1 className="hero-title">
            <span className="line-mask">
              <span className="reveal-line">
                {PROFILE.firstName} <em>{PROFILE.lastName}</em>
              </span>
            </span>
            <span className="sr-only">
              {' '}
              — Systems &amp; Machine Learning Engineer (LightGBM, OR-Tools CP-SAT, Distributed Systems &amp; WebGL2 3D SDK)
            </span>
          </h1>
          <p className="hero-subtitle">
            I design systems, train ML models,
            <br />
            and engineer how real-world things actually work.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="pill-cta"
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span>Explore my work</span>
              <ArrowDown size={15} />
            </button>
            <button
              type="button"
              className="editorial-link"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span>Start a conversation</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        <div className="hero-bottom">
          <button
            type="button"
            className="hero-scroll-cue"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span className="hero-scroll-line" aria-hidden="true" />
            <span>SCROLL TO DISCOVER</span>
            <ArrowDown size={13} />
          </button>

          <span className="hero-bottom-mid">SYSTEMS · ML INFRASTRUCTURE · PRODUCTION CODE</span>
          <Link to="/about" className="hero-bottom-right">
            <span>HOW I THINK</span>
            <ArrowUpRight size={12} />
          </Link>
        </div>
      </section>

      {/* ================================================================
          PROOF STRIP
         ================================================================ */}
      <section className="proof-strip" aria-label="Verified engineering highlights">
        <div className="proof-grid">
          {PROOF_STATS.map((stat) => (
            <div key={stat.label} className="proof-cell">
              <div className="proof-metric">
                {stat.value}
                {stat.suffix && <span>{stat.suffix}</span>}
              </div>
              <div className="proof-label">{stat.label}</div>
            </div>
          ))}
          <div className="proof-cell">
            <button
              type="button"
              className="proof-cta"
              onClick={() => document.getElementById('impact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span>
                REAL SYSTEMS.
                <br />
                MEASURED NUMBERS.
              </span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================
          01 / ABOUT & GPU THREE.JS SIGNAL EXPLORER
         ================================================================ */}
      <section id="about" className="chapter section-head">
        <span className="bg-watermark" aria-hidden="true">01</span>

        <div className="section-label">
          <span className="section-label-left">
            <span className="section-square" aria-hidden="true" />
            <SignalText text="01 / THE ENGINEER BEHIND THE SYSTEMS" />
          </span>
          <span className="section-label-right">WIDE THINKING, FIRST PRINCIPLES</span>
        </div>

        <div className="about-grid" data-reveal="">
          <SignalExplorer
            headerLeft="THREE PERSPECTIVES. ONE SYSTEM."
            defaultIndex={0}
            motionEnabled={motionEnabled}
          />

          <div className="about-copy">
            <h2 className="display-h2">
              Models are one piece.
              <br />
              <em>The whole system</em> is the craft.
            </h2>

            <p className="about-lead">
              I connect system architecture, ML training, and operational constraints.
            </p>

            <p className="about-body">
              From{' '}
              <span className="copy-highlight">
                LightGBM fraud pipelines, OR-Tools constraint solvers, and WebGL2 diamond shaders
              </span>{' '}
              to keeping co-op servers conflict-free—I want to know how every layer actually runs in production.
            </p>

            <div>
              <Link to="/about" className="editorial-link">
                <span>Read my engineering story</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="about-portrait-card">
              <img
                src="/images/meet-about-portrait.jpg"
                alt="Meet Kakadiya in studio"
                className="about-portrait-thumb"
              />
              <div className="about-portrait-meta">
                <strong>Meet R. Kakadiya</strong>
                <span>
                  Systems Design · Applied Machine Learning · Infrastructure &amp; WebGL2 Engineering
                </span>
              </div>
            </div>

            <div className="about-tags">
              <span>SYSTEM DESIGN.</span>
              <span>MODEL TRAINING.</span>
              <span>REAL-WORLD SCALE.</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          02 / SELECTED WORK
         ================================================================ */}
      <section id="work" className="chapter section-head">
        <span className="bg-watermark" aria-hidden="true">02</span>

        <div className="section-label">
          <span className="section-label-left">
            <span className="section-square" aria-hidden="true" />
            <SignalText text="02 / SELECTED WORK" />
          </span>
          <span className="section-label-right">BUILT. BENCHMARKED. IN PRODUCTION.</span>
        </div>

        <div className="work-header-split" data-reveal="">
          <h2 className="display-h2">
            Theory is a start.
            <br />
            <em>Systems prove it.</em>
          </h2>
          <p className="work-intro">
            Applied ML, distributed coordination, constraint solvers, and WebGL2 optics—backed by source repositories and measured metrics.
          </p>
        </div>

        <div className="work-gallery">
          {/* 01 FEATURED FULL-WIDTH CARD */}
          <article className="work-featured" data-reveal="">
            <Link to={`/work/${featuredProject.slug}`} className="work-artwork">
              <div className="browser-chrome">
                <div className="browser-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span>{featuredProject.browserHost}</span>
                <span className="browser-chrome-arrow">↗</span>
              </div>
              <div className="work-artwork-media">
                <img src={featuredProject.image} alt={featuredProject.imageAlt} />
              </div>
              <span className="circle-arrow" aria-hidden="true">
                <ArrowUpRight size={17} />
              </span>
              <div className="work-artwork-foot">
                <span>{featuredProject.footerLabel}</span>
                <span>0.9787 AUC</span>
              </div>
            </Link>

            <div>
              <div className="work-meta-line">
                <span className="work-meta-num">{featuredProject.index}</span>
                <span>{featuredProject.category}</span>
              </div>
              <h3 className="work-card-title">{featuredProject.title}</h3>
              <p className="work-card-desc">{featuredProject.shortDesc}</p>

              <div className="metric-chips">
                {featuredProject.metrics.map((m) => (
                  <span key={m} className="metric-chip">
                    {m}
                  </span>
                ))}
              </div>

              <div className="work-links-row">
                <Link to={`/work/${featuredProject.slug}`} className="editorial-link">
                  <span>Explore case study</span>
                  <ArrowUpRight size={15} />
                </Link>
                {featuredProject.liveUrl && (
                  <a
                    href={featuredProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link"
                    style={{ color: 'var(--muted-warm)' }}
                  >
                    <span>Live site</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
                {featuredProject.githubUrl && (
                  <a
                    href={featuredProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link"
                    style={{ color: 'var(--muted-warm)' }}
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>
          </article>

          {/* 02 & 03 SIDE-BY-SIDE CARDS */}
          {gridProjects.map((project) => (
            <article key={project.slug} data-reveal="">
              <Link to={`/work/${project.slug}`} className="work-artwork" style={{ marginBottom: 22 }}>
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

              <div className="work-meta-line">
                <span className="work-meta-num">{project.index}</span>
                <span>{project.category}</span>
              </div>
              <h3 className="work-card-title">{project.title}</h3>
              <p className="work-card-desc">{project.shortDesc}</p>

              <div className="metric-chips">
                {project.metrics.slice(0, 4).map((m) => (
                  <span key={m} className="metric-chip">
                    {m}
                  </span>
                ))}
              </div>

              <div className="work-links-row">
                <Link to={`/work/${project.slug}`} className="editorial-link">
                  <span>Explore case study</span>
                  <ArrowUpRight size={15} />
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link"
                    style={{ color: 'var(--muted-warm)' }}
                  >
                    <span>Live site</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* 04 & 05 HAIRLINE ROWS + VERIFIED SOURCES */}
        <div className="work-more" data-reveal="">
          {MORE_WORK_ROWS.map((row) => (
            <Link key={row.slug} to={`/work/${row.slug}`} className="work-row">
              <div className="work-row-left">
                <span className="work-row-eye">{row.eyebrow}</span>
                <div className="work-row-title-wrap">
                  <h3 className="work-row-title">{row.title}</h3>
                  <span className="mvp-pill">{row.badge}</span>
                </div>
                <span className="work-row-metrics">{row.metrics}</span>
              </div>
              <ArrowUpRight size={20} style={{ flexShrink: 0, color: 'var(--accent-soft)' }} />
            </Link>
          ))}

          <details className="work-details">
            <summary>
              <span>How every system metric was benchmarked</span>
              <Plus size={16} />
            </summary>
            <div className="work-details-body">
              Every figure comes directly from project repositories and evaluation pipelines: Sentinel AI’s LightGBM AUC (0.9787), precision (86.7%), recall (83.1%), F1 (84.9%), and ~12 ms latency across 590,540 IEEE-CIS rows; ZEROTRACE’s 28,124 LOC across 125 files, 300 s lease TTL, and 85% idle RAM trim; TimeGrid’s 11 CP-SAT constraints, 92 subjects, and 44 faculty; Aurum Studio 3D v2.0.0’s 13,269 LOC, BVH picking, 17 gemstones, 11 alloys, and drop-in aurum-viewer-sdk; and Amazon ML’s 12.53M-row inverted blocking and &lt;2 GB float32 training profile.
            </div>
          </details>
        </div>

        <div className="chapter-index">
          <Link to="/work" className="editorial-link">
            <span>All 5 flagship case studies</span>
            <ArrowRight size={15} />
          </Link>
          <Link to="/about" className="editorial-link">
            <span>Engineering story &amp; stack</span>
            <ArrowUpRight size={15} />
          </Link>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="editorial-link">
            <span>GitHub repositories</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

      {/* ================================================================
          03 / HOW I THINK & WORK
         ================================================================ */}
      <section id="expertise" className="chapter section-head">
        <span className="bg-watermark" aria-hidden="true">03</span>

        <div className="section-label">
          <span className="section-label-left">
            <span className="section-square" aria-hidden="true" />
            <SignalText text="03 / HOW I THINK & WORK" />
          </span>
          <span className="section-label-right">SYSTEMS MEET INTELLIGENCE</span>
        </div>

        <div className="expertise-grid" data-reveal="">
          <div>
            <h2 className="display-h2">
              How I work.
              <br />
              <em>From internals to scale.</em>
            </h2>
            <p style={{ color: 'var(--muted)', margin: '18px 0 0', fontSize: 15.5 }}>
              Select a discipline. Follow the engineering sequence.
            </p>

            <div className="thinking-wrap">
              <div className="thinking-kicker">
                <SignalText text={activeTrack.eyebrow} triggerOnHover={false} />
              </div>
              <div key={activeTrack.id} className="thinking-path">
                {activeTrack.steps.map((step, i) => (
                  <div
                    key={step}
                    className="thinking-step"
                    style={{ animationDelay: `${70 * i}ms` }}
                  >
                    <span className="thinking-node">0{i + 1}</span>
                    <span className="thinking-step-title">{step}</span>
                  </div>
                ))}
              </div>
              <Link to={activeTrack.linkHref} className="editorial-link">
                <span>{activeTrack.linkLabel}</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          <div>
            {EXPERTISE_TRACKS.map((track, idx) => {
              const isOpen = openTrackIdx === idx;
              return (
                <div
                  key={track.id}
                  className={`accordion-item ${isOpen ? 'expanded' : ''}`}
                >
                  <button
                    type="button"
                    className="accordion-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenTrackIdx(idx)}
                  >
                    <div>
                      <span className="accordion-eye">
                        <SignalText text={track.code} />
                      </span>
                      <span className="accordion-title">{track.title}</span>
                    </div>
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </button>

                  {isOpen && (
                    <div className="accordion-body">
                      <p className="accordion-summary">{track.summary}</p>
                      <div className="capability-strip">{track.capabilities}</div>
                      <div>
                        <Link to="/about#capabilities" className="editorial-link">
                          <span>Background &amp; full technical stack</span>
                          <ArrowUpRight size={14} />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          04 / IMPACT & NUMBERS THAT PROVE IT
         ================================================================ */}
      <section id="impact" className="chapter section-head impact-stage">
        <span className="bg-watermark" aria-hidden="true">04</span>

        <div className="section-label">
          <span className="section-label-left">
            <span className="section-square" aria-hidden="true" />
            <SignalText text="04 / NUMBERS THAT PROVE IT" />
          </span>
          <span className="section-label-right">SCALE. SPEED. REAL CONSTRAINTS.</span>
        </div>

        <div className="work-header-split" data-reveal="">
          <h2 className="display-h2">
            Claims are easy.
            <br />
            <em>Benchmarks tell the truth.</em>
          </h2>
          <p className="work-intro">
            Every system built to survive tight memory budgets, real concurrency, imbalanced datasets, and live operations.
          </p>
        </div>

        <div className="impact-lead" data-reveal="">
          <p className="giant-kpi">
            12.5M<span>+</span>
          </p>
          <div className="impact-lead-copy">
            <h3>Records resolved under strict memory limits.</h3>
            <p>
              In the Amazon ML Challenge entity resolution pipeline, multi-key inverted index blocking cut ~22.7 trillion pairwise comparisons by &gt;99.9999% down to ~12.4 candidates per query—training LightGBM in &lt;2 GB float32 RAM.
            </p>
            <Link to="/work/amazon-ml-entity-resolution" className="editorial-link">
              <span>The blocking &amp; streaming pipeline</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <div className="impact-pair" data-reveal="">
          <div className="impact-pair-item">
            <div className="impact-pair-num">
              97.87<span>%</span>
            </div>
            <h3>ROC-AUC in &lt;15 ms</h3>
            <p>
              Optuna-tuned LightGBM + SMOTE on 590,540 IEEE-CIS transactions, paired with SHAP waterfall explanations (~12 ms inference).
            </p>
          </div>

          <div className="impact-pair-item">
            <div className="impact-pair-num">
              60<span> FPS</span>
            </div>
            <h3>Real-time WebGL2 3D optics &amp; SDK</h3>
            <p>
              13,269-line jewelry configurator &amp; aurum-viewer-sdk featuring iterative BVH picking, 17 gemstone profiles, and 9-tap shadow filtering.
            </p>
          </div>

          <div className="common-thread">
            <span className="common-thread-eye">THE WIDE-THINKING PRINCIPLE</span>
            <p className="common-thread-quote">
              Understand the math. Respect the hardware. <em>Ship what works.</em>
            </p>
          </div>
        </div>

        <div className="brand-story" data-reveal="">
          <div>
            <div className="thinking-kicker">EXPERIENCE &amp; ENGINEERING FOUNDATION</div>
            <h3>
              From visual craft.
              <br />
              <em>To production intelligence.</em>
            </h3>
            <p className="about-body" style={{ marginBottom: 20 }}>
              Combining 1.5+ years of visual systems experience at <span className="copy-highlight">Kakadiya Graphic</span>, a Computer Engineering foundation at <span className="copy-highlight">Uka Tarsadia University</span>, and applied ML engineering delivery at <span className="copy-highlight">Xylofy AI</span>.
            </p>
            <Link to="/about" className="editorial-link">
              <span>Read experience &amp; architecture notes</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="story-timeline">
            <div className="story-node">
              <div className="story-node-date">XYLOFY AI · MAR – MAY 2026</div>
              <p>
                <strong>AI &amp; Data Analyst Intern (Remote)</strong> — Delivered Sentinel AI real-time fraud intelligence, Telco Customer Churn models (7,043 rows, 80% accuracy), and a 300 MB review sentiment pipeline.
              </p>
            </div>
            <div className="story-node">
              <div className="story-node-date">INSTITUTIONAL DEPLOYMENT · TIMEGRID</div>
              <p>
                <strong>Constraint Optimization Engine</strong> — Built and deployed a 17K-line FastAPI + Google OR-Tools CP-SAT scheduler eliminating manual schedule clashes across 92 subjects and 44 faculty.
              </p>
            </div>
            <div className="story-node">
              <div className="story-node-date">SYSTEMS &amp; GRAPHICS · 2026</div>
              <p>
                <strong>Scale &amp; Real-Time Internals</strong> — Authored 28K+ lines in ZEROTRACE, evolved Aurum Studio 3D to v2.0.0 (13,269 LOC + embeddable Viewer SDK), and engineered 12.5M-row Amazon ML blocking.
              </p>
            </div>
          </div>
        </div>

        <div data-reveal="">
          <SignalExplorer
            headerLeft="HOW WIDE THINKING COMPOUNDS"
            defaultIndex={1}
            boxed
            motionEnabled={motionEnabled}
          />
        </div>

        <div className="reach-strip" data-reveal="">
          <div>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: 'var(--ink)' }}>
              Verified engineering footprint across production codebases and live deployments.
            </p>
            <p style={{ margin: '8px 0 0', fontSize: 12.5, color: 'var(--muted-soft)' }}>
              All metrics measured directly from repositories, solver benchmarks, and deployed services.
            </p>
          </div>
          <div>
            <div className="reach-num">
              58K<span>+</span>
            </div>
            <div className="proof-label">lines of code across ZEROTRACE, TimeGrid &amp; Aurum Studio v2.0.0</div>
          </div>
          <div>
            <div className="reach-num">
              10<span>+</span>
            </div>
            <div className="proof-label">shipped repositories across ML, Distributed Systems, 3D &amp; Mobile</div>
          </div>
        </div>
      </section>

      {/* ================================================================
          05 / FILTERABLE ENGINEERING ARCHIVE + SOCIAL EDITORIAL
         ================================================================ */}
      <section id="archive" className="chapter section-head">
        <span className="bg-watermark" aria-hidden="true">05</span>

        <div className="section-label">
          <span className="section-label-left">
            <span className="section-square" aria-hidden="true" />
            <SignalText text="05 / ENGINEERING ARCHIVE" />
          </span>
          <span className="section-label-right">MODELS. HARDWARE. SHADERS. MOBILE.</span>
        </div>

        <div className="work-header-split" data-reveal="">
          <h2 className="display-h2">
            Wide curiosity.
            <br />
            <em>In every medium.</em>
          </h2>
          <p className="work-intro">
            Beyond the flagship systems—BLE hardware localization, offline SQLite ledgers, reactive proxy engines, and visual craft.
          </p>
        </div>

        <div className="filter-bar">
          <div className="filter-pills" role="tablist" aria-label="Filter engineering archive">
            {[
              { id: 'all', label: 'All builds' },
              { id: 'ml', label: 'ML & Data' },
              { id: 'systems', label: 'Systems & 3D' },
              { id: 'mobile', label: 'Mobile & Design' },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                className="filter-pill"
                data-active={archiveFilter === pill.id}
                onClick={() => setArchiveFilter(pill.id as typeof archiveFilter)}
              >
                {pill.label}
              </button>
            ))}
          </div>
          <span className="filter-count">0{filteredArchive.length} ARCHIVE BUILDS</span>
        </div>

        <div className="archive-grid" data-reveal="">
          {filteredArchive.map((item) => {
            const cardContent = (
              <>
                <div className="archive-thumb">
                  <img src={item.image} alt={item.title} />
                  <span className="archive-badge">{item.metricBadge}</span>
                </div>
                <span className="archive-eye">{item.eyebrow}</span>
                <h3 className="archive-title">{item.title}</h3>
                <p className="archive-desc">{item.shortDesc}</p>
                <span className="editorial-link" style={{ alignSelf: 'flex-start', marginTop: 4 }}>
                  <span>{item.linkLabel}</span>
                  <ArrowUpRight size={14} />
                </span>
              </>
            );

            return item.external ? (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="archive-card"
              >
                {cardContent}
              </a>
            ) : (
              <Link key={item.id} to={item.href} className="archive-card">
                {cardContent}
              </Link>
            );
          })}
        </div>

        <div className="social-editorial" data-reveal="">
          <div className="social-col">
            <span className="thinking-kicker" style={{ margin: 0 }}>
              CODE &amp; PROFILES
            </span>
            <p style={{ margin: 0, fontSize: 14.5, color: 'var(--muted-warm)', lineHeight: 1.6 }}>
              Inspect source code, notebooks, technical reports, and live demos directly.
            </p>
          </div>

          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="social-col">
            <span className="thinking-kicker" style={{ margin: 0 }}>
              GITHUB / MEET9510
            </span>
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 400 }}>
              Public Repositories &amp; Live ML Code
            </strong>
            <span className="editorial-link" style={{ alignSelf: 'flex-start' }}>
              <span>github.com/Meet9510</span>
              <ArrowUpRight size={14} />
            </span>
          </a>

          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="social-col">
            <span className="thinking-kicker" style={{ margin: 0 }}>
              LINKEDIN &amp; DESIGN STUDIO
            </span>
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 400 }}>
              Engineering Notes &amp; Kakadiya Graphic
            </strong>
            <span className="editorial-link" style={{ alignSelf: 'flex-start' }}>
              <span>Connect on LinkedIn</span>
              <ArrowUpRight size={14} />
            </span>
          </a>
        </div>
      </section>

      {/* ================================================================
          06 / WIDE THINKING BANNER + DEEP DIVES
         ================================================================ */}
      <section id="philosophy" className="chapter section-head">
        <span className="bg-watermark" aria-hidden="true">06</span>

        <div className="section-label">
          <span className="section-label-left">
            <span className="section-square" aria-hidden="true" />
            <SignalText text="06 / WIDE THINKING" />
          </span>
          <span className="section-label-right">HOW REAL-WORLD THINGS WORK</span>
        </div>

        <div className="banner-frame" data-reveal="">
          <img
            src="/images/systems-banner.jpg"
            alt="Minimalist obsidian gradient descent landscape, node graph, and optical prism"
            className="banner-img"
          />
          <div className="banner-scrim" aria-hidden="true" />

          <div className="banner-content">
            <div className="banner-kicker">FIRST-PRINCIPLES ENGINEERING</div>
            <h2 className="banner-title">
              Know the internals.
              <br />
              <em>Solve the real problem.</em>
            </h2>
            <Link to="/about" className="pill-cta">
              <span>Read my engineering mindset</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <span className="banner-corner">SYSTEMS · MODELS · REALITY</span>
        </div>

        <div className="voice-grid" data-reveal="">
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3vw, 42px)', fontWeight: 400, margin: '0 0 12px', lineHeight: 1.08 }}>
              Not confined to a single stack.
              <br />
              Built to connect the whole engine.
            </h3>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: 'var(--muted)', maxWidth: 460 }}>
              Whether it’s why a LightGBM tree splits on skewed ratios, how a 300 s distributed lock survives power loss, or why a diamond bends RGB light at 24.4°—mechanics come first.
            </p>
            <div className="topic-pills">
              <span className="topic-pill">System Architecture</span>
              <span className="topic-pill">ML Training &amp; Inference</span>
              <span className="topic-pill">OR-Tools Optimization</span>
              <span className="topic-pill">WebGL2 &amp; Shaders</span>
            </div>
          </div>

          <div className="deepdive-list">
            <Link to="/blogs/aurum-studio-v2-webgl2-sdk-architecture" className="deepdive-item">
              <div>
                <span className="work-row-eye">3D ENGINE &amp; SDK · NEW ENGINEERING ESSAY</span>
                <div style={{ fontSize: 18, fontWeight: 450, marginTop: 4 }}>
                  Aurum Studio 3D v2.0.0: BVH picking, 9-tap shadows &amp; embeddable WebGL SDK
                </div>
              </div>
              <ArrowUpRight size={18} />
            </Link>

            <Link to="/blogs/out-of-core-entity-resolution-12-million-records" className="deepdive-item">
              <div>
                <span className="work-row-eye">LARGE-SCALE ML / MEMORY DISCIPLINE</span>
                <div style={{ fontSize: 18, fontWeight: 450, marginTop: 4 }}>
                  Cutting 22.7 trillion candidate pairs in &lt;2 GB float32 RAM
                </div>
              </div>
              <ArrowUpRight size={18} />
            </Link>

            <Link to="/blogs/why-companies-need-engineers-who-connect-systems" className="deepdive-item">
              <div>
                <span className="work-row-eye">PHILOSOPHY / WHAT ENGINEERING TEAMS TEST FOR</span>
                <div style={{ fontSize: 18, fontWeight: 450, marginTop: 4 }}>
                  Thinking across memory ceilings, model math, SDKs &amp; business ROI
                </div>
              </div>
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        {/* Dedicated Editorial Blog Index Preview */}
        <div className="home-blogs-strip" data-reveal="">
          <div className="home-blogs-head">
            <div>
              <span className="thinking-kicker" style={{ margin: 0 }}>
                06B / ENGINEERING BLOGS &amp; ARCHITECTURE NOTES
              </span>
              <h3 className="home-blogs-title">
                Deep breakdowns written for engineers &amp; hiring teams.
              </h3>
            </div>
            <Link to="/blogs" className="pill-cta">
              <span>Explore all 5 engineering articles</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="home-blogs-cards">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <Link key={post.slug} to={`/blogs/${post.slug}`} className="home-blog-mini">
                <div className="home-blog-mini-top">
                  <span>{post.index} / {post.category}</span>
                  <span>{post.readTime}</span>
                </div>
                <h4>{post.title}</h4>
                <p>{post.subtitle}</p>
                <span className="editorial-link" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
                  <span>Read essay</span>
                  <ArrowUpRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          INTERLUDE / JOURNEY
         ================================================================ */}
      <section id="journey" className="chapter section-head">
        <div className="section-label">
          <span className="section-label-left">
            <span className="section-square" aria-hidden="true" />
            <SignalText text="INTERLUDE / EVOLUTION" />
          </span>
          <span className="section-label-right">A JOURNEY IN MOTION</span>
        </div>

        <div className="journey-split" data-reveal="">
          <div>
            <h2 className="display-h2">
              Started with curiosity.
              <br />
              <em>Kept asking why.</em>
            </h2>
          </div>

          <div className="journey-timeline">
            {JOURNEY_NODES.map((node) => (
              <div key={node.date} className="journey-node">
                <div className="journey-date">{node.date}</div>
                <h3>{node.title}</h3>
                <p>{node.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          07 / CONTACT & FOOTER
         ================================================================ */}
      <section id="contact" className="chapter section-head contact-chapter">
        <div className="section-label">
          <span className="section-label-left">
            <span className="section-square" aria-hidden="true" />
            <SignalText text="07 / THE NEXT CHAPTER" />
          </span>
          <span className="section-label-right">LET’S BUILD SOMETHING REAL</span>
        </div>

        <div data-reveal="">
          <div className="contact-status">
            <span className="live-dot" aria-hidden="true" />
            <span>OPEN TO ML SYSTEMS, APPLIED AI &amp; INFRASTRUCTURE ROLES</span>
          </div>

          <h2 className="contact-title">
            Something real
            <br />
            starts with <em>a hello.</em>
          </h2>

          <div className="contact-actions">
            <a href={`mailto:${PROFILE.email}`} className="contact-big-link">
              <span>{PROFILE.email}</span>
              <ArrowUpRight size={22} />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="editorial-link">
              <span>LinkedIn</span>
              <ArrowUpRight size={15} />
            </a>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--muted)' }}>
              {PROFILE.phone}
            </span>
          </div>

          <p className="contact-blurb">
            Applied machine learning, optimization solvers, distributed backends, or real-time engineering problems. Based in India—collaborating with teams that value ownership and first-principles craft.
          </p>
        </div>

        <Footer />
      </section>
    </main>
  );
};
