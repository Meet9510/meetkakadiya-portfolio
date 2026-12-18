import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-wordmark">
          {PROFILE.name}
          <span>.</span>
        </div>

        <div className="footer-socials">
          <Link to="/blogs" className="editorial-link" style={{ paddingBottom: 4 }}>
            Blogs <ArrowUpRight size={13} />
          </Link>
          <Link to="/work" className="editorial-link" style={{ paddingBottom: 4 }}>
            Work <ArrowUpRight size={13} />
          </Link>
          <a href={PROFILE.github} target="_blank" rel="me noreferrer" className="editorial-link" style={{ paddingBottom: 4 }}>
            GitHub <ArrowUpRight size={13} />
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="me noreferrer" className="editorial-link" style={{ paddingBottom: 4 }}>
            LinkedIn <ArrowUpRight size={13} />
          </a>
          <a href={`mailto:${PROFILE.email}`} className="editorial-link" style={{ paddingBottom: 4 }}>
            Email <ArrowUpRight size={13} />
          </a>
          <a href={PROFILE.studioUrl} target="_blank" rel="noreferrer" className="editorial-link" style={{ paddingBottom: 4 }}>
            Kakadiya Graphic <ArrowUpRight size={13} />
          </a>
        </div>

        <button
          type="button"
          className="top-btn"
          aria-label="Scroll back to top"
          onClick={scrollToTop}
        >
          <ArrowUp size={16} />
        </button>
      </div>

      <div className="footer-bottom">
        <span>© 2026 MEET R. KAKADIYA</span>
        <span>ENGINEERED FROM FIRST PRINCIPLES.</span>
        <span>SURAT, INDIA ↗ REAL-WORLD SYSTEMS</span>
      </div>
    </footer>
  );
};
