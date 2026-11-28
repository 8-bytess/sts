import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Phone } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Portfolio', path: '/staging-portfolio' },
    { name: 'Before & After', path: '/before-after' },
    { name: 'Home Staging', path: '/home-staging' },
    { name: 'Interior Design', path: '/interior-design-services' },
    { name: 'Our Story', path: '/our-story' },
    { name: 'Design Blog', path: '/design-blog' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200 py-3.5'
            : 'bg-white/80 backdrop-blur-sm border-b border-gray-100 py-5'
        }`}
        style={{
          backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.96)' : 'rgba(255, 255, 255, 0.88)',
          borderBottom: '1px solid var(--color-gray-light)',
          backdropFilter: 'blur(10px)'
        }}
      >
        <div className="container-wide" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          
          {/* Logo & Architectural Subtitle */}
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img
              src="/assets/images/2015/04/horizontal-logo_75.png"
              alt="Seattle Staged To Sell & Design"
              style={{ height: '36px', width: 'auto', objectFit: 'contain' }}
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </Link>

          {/* Desktop Nav Links */}
          <nav style={{ display: 'none' }} className="desktop-nav">
            <style>{`
              @media (min-width: 1024px) {
                .desktop-nav { display: flex !important; align-items: center; gap: 2rem; }
                .mobile-toggle { display: none !important; }
              }
              @media (max-width: 1023px) {
                .desktop-nav { display: none !important; }
                .mobile-toggle { display: flex !important; }
              }
            `}</style>
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  style={{
                    textDecoration: 'none',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.6525rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: isActive ? 'var(--color-terracotta)' : 'var(--color-black)',
                    position: 'relative',
                    padding: '0.5rem 0',
                    transition: 'color 0.2s ease'
                  }}
                  className="nav-item"
                >
                  {link.name}
                  {isActive && (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        width: '100%',
                        height: '2px',
                        backgroundColor: 'var(--color-terracotta)'
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Button & Phone */}
          <div style={{ display: 'none' }} className="desktop-actions">
            <style>{`
              @media (min-width: 1024px) {
                .desktop-actions { display: flex !important; align-items: center; gap: 1.5rem; }
              }
            `}</style>
            <a
              href="tel:2063955677"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--color-gray-mid)',
                textDecoration: 'none',
                letterSpacing: '0.05em'
              }}
            >
              <Phone size={13} style={{ color: 'var(--color-terracotta)' }} />
              206.395.5677
            </a>
            <Link
              to="/freeconsultation"
              className="btn-editorial"
              style={{ padding: '0.75rem 1.5rem', fontSize: '0.75rem' }}
            >
              Consultation
              <ArrowUpRight size={14} />
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="mobile-toggle"
            aria-label="Toggle Navigation Menu"
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '0.5rem',
              color: 'var(--color-black)'
            }}
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'var(--color-black)',
            color: 'var(--color-white)',
            zIndex: 49,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '2.5rem',
            animation: 'fadeIn 0.3s ease'
          }}
        >
          <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }}>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--color-white)',
                cursor: 'pointer'
              }}
            >
              <X size={30} />
            </button>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: 'var(--color-terracotta)',
              letterSpacing: '0.2em',
              textTransform: 'uppercase'
            }}>
              Seattle Staged To Sell
            </span>
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.75rem',
                  color: location.pathname === link.path ? 'var(--color-terracotta)' : 'var(--color-white)',
                  textDecoration: 'none',
                  letterSpacing: '0.04em'
                }}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #333' }}>
            <Link
              to="/freeconsultation"
              onClick={() => setIsOpen(false)}
              className="btn-editorial-terracotta"
              style={{ width: '100%', textAlign: 'center', marginBottom: '1.25rem' }}
            >
              Request Consultation
            </Link>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#999', textAlign: 'center' }}>
              Direct: 206.395.5677 &bull; info@seattlestagedtosell.com
            </p>
          </div>
        </div>
      )}
    </>
  );
}
