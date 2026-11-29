import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, Sparkles, ShieldCheck, Warehouse, Trophy } from 'lucide-react';
import { awards } from '../data/testimonials';

export default function AwardsPage() {
  return (
    <div style={{ backgroundColor: 'var(--color-white)', paddingTop: 'clamp(6rem, 10vw, 8.5rem)', minHeight: '100vh' }}>
      <section style={{ padding: 'clamp(2.5rem, 5vw, 4.5rem) 0', borderBottom: '1px solid var(--color-gray-light)', backgroundColor: 'var(--color-parchment-light)' }}>
        <div className="container-wide">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-terracotta)', display: 'block', marginBottom: '0.5rem' }}>
            Excellence Recognized &bull; National &amp; Regional
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 6vw, 4rem)', color: 'var(--color-black)', margin: 0, lineHeight: 1.1, overflowWrap: 'break-word', wordBreak: 'break-word' }}>
            Awards &amp; Press
          </h1>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1.05rem', color: 'var(--color-gray-mid)', maxWidth: '640px', marginTop: '1rem', lineHeight: 1.6 }}>
            Over 15 years of industry leadership, continuous design innovation, and client service distinction.
          </p>
        </div>
      </section>

      <section style={{ padding: 'clamp(3rem, 6vw, 6rem) 0' }}>
        <div className="container-editorial">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {awards.map((award, idx) => (
              <div key={idx} style={{ border: '1px solid var(--color-gray-light)', padding: '2.5rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', backgroundColor: idx % 2 === 0 ? 'var(--color-white)' : 'var(--color-parchment-light)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <Trophy size={36} style={{ color: 'var(--color-terracotta)' }} />
                  <div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-terracotta)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                      {award.year}
                    </span>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', margin: '0.25rem 0' }}>
                      {award.title}
                    </h3>
                    <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: '#666' }}>
                      {award.issuer}
                    </div>
                  </div>
                </div>

                <Link to="/freeconsultation" className="btn-editorial-outline">
                  Partner with Us <ArrowUpRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
