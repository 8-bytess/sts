import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, Phone, MapPin, Award } from 'lucide-react';

const InstagramIcon = ({ size = 16, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: 'var(--color-black)',
        color: 'var(--color-white)',
        borderTop: '1px solid #222',
        paddingTop: 'clamp(3.5rem, 8vw, 6.5rem)',
        paddingBottom: '3rem'
      }}
    >
      <div className="container-wide">
        
        {/* Top Architectural Statement & CTA */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem',
            paddingBottom: 'clamp(2.5rem, 5vw, 4.5rem)',
            borderBottom: '1px solid #222'
          }}
        >
          <div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6875rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--color-terracotta)',
                display: 'block',
                marginBottom: '1rem'
              }}
            >
              Pacific Northwest Architectural Staging
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                lineHeight: 1.15,
                color: 'var(--color-white)',
                maxWidth: '560px'
              }}
            >
              Elevating residential spaces through uncompromising design discipline.
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: '1.5rem' }}>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', color: '#999', lineHeight: 1.7, maxWidth: '440px', margin: 0 }}>
              Partner with Seattle's most trusted staging and interior design team. We collaborate with homeowners, luxury real estate brokers, and builders across Seattle, Bellevue, and Mercer Island.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <Link to="/freeconsultation" className="btn-editorial-terracotta">
                Request Free Consultation <ArrowUpRight size={14} />
              </Link>
              <a href="tel:2063955677" className="btn-editorial-outline" style={{ borderColor: '#444', color: '#fff' }}>
                <Phone size={14} /> 206.395.5677
              </a>
            </div>
          </div>
        </div>

        {/* 4-Column Navigation & Info */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2.5rem',
            padding: '3.5rem 0',
            borderBottom: '1px solid #222'
          }}
        >
          {/* Col 1: Studio */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--color-terracotta)',
                marginBottom: '1.25rem'
              }}
            >
              Studio
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><Link to="/our-story" className="link-editorial" style={{ color: '#bbb', fontSize: '0.875rem' }}>Our Story &amp; Team</Link></li>
              <li><Link to="/why-choose-us" className="link-editorial" style={{ color: '#bbb', fontSize: '0.875rem' }}>Why Choose Us</Link></li>
              <li><Link to="/testimonials" className="link-editorial" style={{ color: '#bbb', fontSize: '0.875rem' }}>Client Testimonials</Link></li>
              <li><Link to="/press" className="link-editorial" style={{ color: '#bbb', fontSize: '0.875rem' }}>Press &amp; Recognition</Link></li>
              <li><Link to="/awards" className="link-editorial" style={{ color: '#bbb', fontSize: '0.875rem' }}>Awards &amp; Accolades</Link></li>
            </ul>
          </div>

          {/* Col 2: Services */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--color-terracotta)',
                marginBottom: '1.25rem'
              }}
            >
              Services
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><Link to="/home-staging" className="link-editorial" style={{ color: '#bbb', fontSize: '0.875rem' }}>Vacant Home Staging</Link></li>
              <li><Link to="/home-staging" className="link-editorial" style={{ color: '#bbb', fontSize: '0.875rem' }}>Occupied Staging Consult</Link></li>
              <li><Link to="/home-staging" className="link-editorial" style={{ color: '#bbb', fontSize: '0.875rem' }}>Builder Spec Model Homes</Link></li>
              <li><Link to="/interior-design-services" className="link-editorial" style={{ color: '#bbb', fontSize: '0.875rem' }}>Turnkey Interior Design</Link></li>
              <li><Link to="/interior-design-services" className="link-editorial" style={{ color: '#bbb', fontSize: '0.875rem' }}>Furnishing &amp; Art Procurement</Link></li>
            </ul>
          </div>

          {/* Col 3: Portfolio & Journal */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--color-terracotta)',
                marginBottom: '1.25rem'
              }}
            >
              Showcase
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><Link to="/staging-portfolio" className="link-editorial" style={{ color: '#bbb', fontSize: '0.875rem' }}>Complete Staging Portfolio</Link></li>
              <li><Link to="/before-after" className="link-editorial" style={{ color: '#bbb', fontSize: '0.875rem' }}>Before &amp; After Galleries</Link></li>
              <li><Link to="/design-blog" className="link-editorial" style={{ color: '#bbb', fontSize: '0.875rem' }}>Design Blog &amp; Insights</Link></li>
              <li><a href="https://instagram.com/seattlestagedtosell" target="_blank" rel="noreferrer" className="link-editorial" style={{ color: '#bbb', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>Instagram @seattlestagedtosell <ArrowUpRight size={12} /></a></li>
            </ul>
          </div>

          {/* Col 4: Studio Headquarters */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--color-terracotta)',
                marginBottom: '1.25rem'
              }}
            >
              Headquarters
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem', color: '#999' }}>
              <p style={{ margin: 0, display: 'flex', gap: '0.5rem' }}>
                <MapPin size={16} style={{ color: 'var(--color-terracotta)', flexShrink: 0 }} />
                <span>Seattle Staged To Sell &amp; Design<br />Seattle &bull; Bellevue &bull; Mercer Island, WA</span>
              </p>
              <p style={{ margin: 0, display: 'flex', gap: '0.5rem' }}>
                <Phone size={16} style={{ color: 'var(--color-terracotta)', flexShrink: 0 }} />
                <a href="tel:2063955677" style={{ color: '#bbb', textDecoration: 'none' }}>206.395.5677</a>
              </p>
              <p style={{ margin: 0, display: 'flex', gap: '0.5rem' }}>
                <Mail size={16} style={{ color: 'var(--color-terracotta)', flexShrink: 0 }} />
                <a href="mailto:info@seattlestagedtosell.com" style={{ color: '#bbb', textDecoration: 'none' }}>info@seattlestagedtosell.com</a>
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                <Award size={16} style={{ color: 'var(--color-terracotta)' }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#888' }}>
                  Best of Houzz Winner 2014-2025
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sub-bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '2rem',
            gap: '1rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: '#666'
          }}
        >
          <div>
            &copy; {new Date().getFullYear()} Seattle Staged To Sell &amp; Design LLC. All Rights Reserved.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/privacy-policy" style={{ color: '#777', textDecoration: 'none' }}>Privacy Policy</Link>
            <Link to="/disclaimer" style={{ color: '#777', textDecoration: 'none' }}>Terms &amp; Disclaimer</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
