import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, Star } from 'lucide-react';
import { testimonials, awards } from '../data/testimonials';

export default function TestimonialsPage() {
  return (
    <div style={{ backgroundColor: 'var(--color-white)', paddingTop: 'clamp(6rem, 10vw, 8.5rem)', minHeight: '100vh' }}>
      <section style={{ padding: 'clamp(2.5rem, 5vw, 4.5rem) 0', borderBottom: '1px solid var(--color-gray-light)', backgroundColor: 'var(--color-parchment-light)' }}>
        <div className="container-wide">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-terracotta)', display: 'block', marginBottom: '0.5rem' }}>
            Client &amp; Broker Voice &bull; 100% Verified
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 6vw, 4rem)', color: 'var(--color-black)', margin: 0, lineHeight: 1.1, overflowWrap: 'break-word', wordBreak: 'break-word' }}>
            Client Testimonials
          </h1>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: 'var(--color-gray-mid)', maxWidth: '640px', marginTop: '0.75rem', lineHeight: 1.6 }}>
            Hear directly from managing brokers, luxury realtors, and Pacific Northwest homeowners who have trusted Seattle Staged To Sell with their highest-value listings.
          </p>
        </div>
      </section>

      <section style={{ padding: 'clamp(2rem, 4vw, 5rem) 0' }}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {testimonials.map((item) => (
              <div key={item.id} style={{ border: '1px solid var(--color-gray-light)', padding: '2.5rem', backgroundColor: 'var(--color-white)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', gap: '0.25rem', color: 'var(--color-terracotta)', marginBottom: '1.5rem' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: '#333', lineHeight: 1.8, marginBottom: '2rem' }}>
                    "{item.quote}"
                  </p>
                </div>
                <div style={{ paddingTop: '1.25rem', borderTop: '1px solid var(--color-gray-light)' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600 }}>{item.author}</div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', color: 'var(--color-terracotta)' }}>{item.role}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#777', marginTop: '0.25rem' }}>{item.location} &bull; {item.projectType}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '4rem', textAlign: 'center' }}>
            <Link to="/freeconsultation" className="btn-editorial-terracotta">
              Experience the Difference <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
