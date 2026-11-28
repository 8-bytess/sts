import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, TrendingUp, DollarSign, Calendar, Sparkles } from 'lucide-react';
import { beforeAfterShowcases } from '../data/beforeAfter';

export default function BeforeAfter() {
  return (
    <div style={{ backgroundColor: 'var(--color-white)', paddingTop: 'clamp(6rem, 10vw, 8.5rem)', minHeight: '100vh' }}>
      
      {/* Editorial Header */}
      <section style={{ padding: 'clamp(2.5rem, 5vw, 4.5rem) 0', borderBottom: '1px solid var(--color-gray-light)', backgroundColor: 'var(--color-parchment-light)' }}>
        <div className="container-wide">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-terracotta)', display: 'block', marginBottom: '0.5rem' }}>
            Empirical Results &bull; Before &amp; After
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', color: 'var(--color-black)', margin: 0, lineHeight: 1.05 }}>
            Transformational Showcase
          </h1>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1.05rem', color: 'var(--color-gray-mid)', maxWidth: '620px', marginTop: '1rem', lineHeight: 1.6 }}>
            Every staged home begins with architectural potential waiting to be articulated. Review our documented room-by-room transformations and their verified market sales results.
          </p>
        </div>
      </section>

      {/* Grid of Before & After Cases */}
      <section style={{ padding: 'clamp(3rem, 6vw, 6rem) 0' }}>
        <div className="container-wide">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
            {beforeAfterShowcases.map((item, idx) => (
              <div
                key={item.id}
                style={{
                  border: '1px solid var(--color-gray-light)',
                  backgroundColor: 'var(--color-white)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                  alignItems: 'stretch'
                }}
              >
                {/* Photo Comparison Display */}
                <div style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    style={{ width: '100%', height: 'auto', display: 'block', maxHeight: '550px', objectFit: 'contain' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      left: '1rem',
                      backgroundColor: 'rgba(0,0,0,0.8)',
                      color: '#fff',
                      padding: '0.35rem 0.75rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.6875rem',
                      letterSpacing: '0.1em'
                    }}
                  >
                    TRANSFORMATION NO. 0{idx + 1}
                  </div>
                </div>

                {/* Narrative & ROI Breakdown */}
                <div style={{ padding: 'clamp(2rem, 4vw, 3.5rem)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: 'var(--color-parchment)' }}>
                  <div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-terracotta)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                      {item.location} &bull; {item.room}
                    </span>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 2.5vw, 2.25rem)', margin: '0.5rem 0 1rem', color: 'var(--color-black)' }}>
                      {item.title}
                    </h2>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: '#444', lineHeight: 1.7, marginBottom: '2rem' }}>
                      {item.narrative}
                    </p>
                  </div>

                  {/* Financial & Time Metrics */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', paddingTop: '1.5rem', borderTop: '1px solid #dcd7ca', marginBottom: '2rem' }}>
                    <div style={{ backgroundColor: 'var(--color-white)', padding: '1.25rem', border: '1px solid #e2ddd3' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-terracotta)', marginBottom: '0.3rem' }}>
                        <Calendar size={15} />
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', textTransform: 'uppercase' }}>Market Time</span>
                      </div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600 }}>
                        {item.daysOnMarket}
                      </div>
                    </div>

                    <div style={{ backgroundColor: 'var(--color-white)', padding: '1.25rem', border: '1px solid #e2ddd3' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-terracotta)', marginBottom: '0.3rem' }}>
                        <DollarSign size={15} />
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', textTransform: 'uppercase' }}>Sale Outcome</span>
                      </div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600 }}>
                        {item.salePrice}
                      </div>
                    </div>
                  </div>

                  <div>
                    <Link to="/freeconsultation" className="btn-editorial-terracotta" style={{ width: '100%', textAlign: 'center' }}>
                      Consult on Similar Space <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
