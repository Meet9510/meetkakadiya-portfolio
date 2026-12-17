import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { PROFILE } from '../data/portfolioData';
import { SignalText } from './SignalText';

interface NavbarProps {
  activeSection?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection = '' }) => {
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 120 && y > lastY + 8) {
        setHidden(true);
        setMobileOpen(false);
      } else if (y < lastY - 6 || y < 80) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
    { id: 'archive', label: 'Archive' },
    { id: 'philosophy', label: 'Philosophy' },
  ];

  return (
    <>
      <div className="nav-wrap" data-hidden={hidden ? 'true' : 'false'}>
        <nav className="glass-navigation" aria-label="Primary navigation">
          <Link to="/" className="nav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            {PROFILE.name}
          </Link>

          <div className="nav-links">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className="nav-link"
                data-active={location.pathname === '/' && activeSection === item.id ? 'true' : 'false'}
                onClick={() => scrollToSection(item.id)}
              >
                <SignalText text={item.label} />
              </button>
            ))}

            <Link
              to="/blogs"
              className="nav-link"
              data-active={location.pathname.startsWith('/blogs') ? 'true' : 'false'}
            >
              <SignalText text="Blogs" />
            </Link>

            <button
              type="button"
              className="nav-cta"
              onClick={() => scrollToSection('contact')}
            >
              <SignalText text="Let’s talk" />
              <ArrowUpRight size={14} />
            </button>
          </div>

          <button
            type="button"
            className="nav-mobile-btn"
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
            {mobileOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
        </nav>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile menu">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className="mobile-drawer-link"
              onClick={() => scrollToSection(item.id)}
            >
              {item.label}
            </button>
          ))}
          <Link to="/work" className="mobile-drawer-link" onClick={() => setMobileOpen(false)}>
            All Case Studies
          </Link>
          <Link to="/blogs" className="mobile-drawer-link" onClick={() => setMobileOpen(false)}>
            Engineering Blogs
          </Link>
          <Link to="/about" className="mobile-drawer-link" onClick={() => setMobileOpen(false)}>
            Engineering Story
          </Link>
          <button
            type="button"
            className="pill-cta"
            style={{ justifyContent: 'center', marginTop: 8 }}
            onClick={() => scrollToSection('contact')}
          >
            <span>Let’s talk</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
      )}
    </>
  );
};
