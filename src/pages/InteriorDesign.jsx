import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Compass, Palette, Sparkles, Layers } from 'lucide-react';
import { interiorDesignServices } from '../data/services';

export default function InteriorDesign() {
  return (
    <div style={{ backgroundColor: 'var(--color-white)', paddingTop: 'clamp(6rem, 10vw, 8.5rem)', minHeight: '100vh' }}>
      
      {/* Hero Header */}
      <section style={{ padding: 'clamp(2.5rem, 5vw, 4.5rem) 0', borderBottom: '1px solid var(--color-gray-light)', backgroundColor: 'var(--color-parchment-light)' }}>
        <div className="container-wide">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-terracotta)', display: 'block', marginBottom: '0.5rem' }}>
            Bespoke Living Spaces &bull; Full Scope
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 6vw, 4rem)', color: 'var(--color-black)', margin: 0, lineHeight: 1.1, overflowWrap: 'break-word', wordBreak: 'break-word' }}>
            Interior Design Services
          </h1>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: 'var(--color-gray-mid)', maxWidth: '640px', marginTop: '0.75rem', lineHeight: 1.6 }}>
            Tailored residential interior architecture and curation for discerning homeowners. We shape refined, enduring environments that express how you truly want to live.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section style={{ padding: 'clamp(2rem, 4vw, 5rem) 0' }}>
        <div className="container-wide">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2rem'
            }}
          >
            {interiorDesignServices.map((service) => (
              <div
                key={service.id}
                style={{
                  border: '1px solid var(--color-gray-light)',
                  backgroundColor: 'var(--color-white)',
                  padding: 'clamp(2rem, 3.5vw, 3rem)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-terracotta)' }}>
                      {service.number}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#777' }}>
                      {service.timeline}
                    </span>
                  </div>

                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--color-black)', marginBottom: '0.5rem' }}>
                    {service.title}
                  </h2>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-terracotta)', marginBottom: '1.25rem' }}>
                    {service.subtitle}
                  </div>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.925rem', color: '#4b5563', lineHeight: 1.6, marginBottom: '2rem' }}>
                    {service.description}
                  </p>

                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2.5rem' }}>
                    {service.deliverables.map((item, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.875rem', color: '#333' }}>
                        <Check size={16} style={{ color: 'var(--color-terracotta)', flexShrink: 0, marginTop: '2px' }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ borderTop: '1px solid var(--color-gray-light)', paddingTop: '1.5rem' }}>
                  <Link to="/freeconsultation" className="btn-editorial" style={{ width: '100%', textAlign: 'center' }}>
                    Schedule Design Consultation <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Materiality & Sourcing Banner */}
      <section style={{ backgroundColor: 'var(--color-parchment)', padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderTop: '1px solid var(--color-gray-light)', borderBottom: '1px solid var(--color-gray-light)' }}>
        <div className="container-editorial">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-terracotta)', display: 'block', marginBottom: '0.75rem' }}>
                Tactile Sourcing &bull; International Showrooms
              </span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3.5vw, 3rem)', color: 'var(--color-black)', margin: '0 0 1.25rem' }}>
                Honoring Authentic Materials
              </h2>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: '#444', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                We believe true architectural elegance comes from natural materials that develop a graceful patina over time—Belgian linen, wire-brushed European white oak, Honed Calacatta marble, and hand-finished unlacquered brass.
              </p>
              <Link to="/contact" className="btn-editorial-terracotta">
                Inquire with Principal Designer <ArrowUpRight size={14} />
              </Link>
            </div>

            <div className="img-reveal-wrapper" style={{ border: '1px solid var(--color-gray-light)' }}>
              <img
                src="/assets/images/bb-plugin/cache/Web_13-2-800x533-landscape-9a72c8176fabf058be41f9032c0ef08d-.jpg"
                alt="Seattle Luxury Interior Design Dining Room"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
