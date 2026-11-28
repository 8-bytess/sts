import React, { useState } from 'react';
import { ArrowLeftRight, CheckCircle2, TrendingUp, DollarSign } from 'lucide-react';
import { beforeAfterShowcases } from '../data/beforeAfter';

export default function BeforeAfterSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = beforeAfterShowcases[activeIndex];

  return (
    <section style={{ backgroundColor: 'var(--color-white)', padding: 'clamp(3rem, 8vw, 7rem) 0' }}>
      <div className="container-editorial">
        
        {/* Section Header */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'clamp(2rem, 5vw, 4rem)', gap: '1.5rem' }}>
          <div style={{ maxWidth: '650px' }}>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--color-terracotta)',
              display: 'block',
              marginBottom: '0.5rem'
            }}>
              Transformational Proven ROI
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: 'var(--color-black)' }}>
              Before &amp; After Transformations
            </h2>
          </div>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', color: 'var(--color-gray-mid)', maxWidth: '420px', margin: 0 }}>
            See how strategic architectural staging redefines spatial proportions, ignites emotional connection, and drives record-setting Seattle sales prices.
          </p>
        </div>

        {/* Tab Selector */}
        <div
          style={{
            display: 'flex',
            overflowX: 'auto',
            gap: '0.75rem',
            paddingBottom: '1rem',
            marginBottom: '2rem',
            borderBottom: '1px solid var(--color-gray-light)',
            scrollbarWidth: 'none'
          }}
        >
          {beforeAfterShowcases.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              style={{
                background: activeIndex === idx ? 'var(--color-black)' : 'transparent',
                color: activeIndex === idx ? 'var(--color-white)' : 'var(--color-black)',
                border: '1px solid',
                borderColor: activeIndex === idx ? 'var(--color-black)' : 'var(--color-gray-light)',
                padding: '0.6rem 1.25rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.25s ease'
              }}
            >
              0{idx + 1}. {item.room}
            </button>
          ))}
        </div>

        {/* Showcase Stage */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            alignItems: 'center',
            backgroundColor: 'var(--color-parchment)',
            border: '1px solid var(--color-gray-light)',
            padding: 'clamp(1.5rem, 4vw, 3rem)'
          }}
        >
          {/* Main Comparison Image */}
          <div style={{ position: 'relative', overflow: 'hidden', border: '1px solid #ddd', backgroundColor: '#000' }}>
            <img
              src={activeItem.image}
              alt={activeItem.title}
              style={{ width: '100%', height: 'auto', display: 'block', maxHeight: '500px', objectFit: 'contain' }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '1rem',
                left: '1rem',
                backgroundColor: 'rgba(0,0,0,0.75)',
                color: '#fff',
                padding: '0.4rem 0.8rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.1em'
              }}
            >
              BEFORE &bull; AFTER COMPARISON
            </div>
          </div>

          {/* Impact Metrics & Narrative */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            <div>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                color: 'var(--color-terracotta)',
                textTransform: 'uppercase'
              }}>
                {activeItem.location} &bull; {activeItem.room}
              </span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)', margin: '0.5rem 0 1rem' }}>
                {activeItem.title}
              </h3>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: '#444', lineHeight: 1.7 }}>
                {activeItem.narrative}
              </p>
            </div>

            {/* Results Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', paddingTop: '1.5rem', borderTop: '1px solid #e0dbce' }}>
              <div style={{ backgroundColor: 'var(--color-white)', padding: '1.25rem', border: '1px solid #e5e0d4' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-terracotta)', marginBottom: '0.35rem' }}>
                  <TrendingUp size={16} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Market Speed
                  </span>
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600 }}>
                  {activeItem.daysOnMarket}
                </div>
              </div>

              <div style={{ backgroundColor: 'var(--color-white)', padding: '1.25rem', border: '1px solid #e5e0d4' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-terracotta)', marginBottom: '0.35rem' }}>
                  <DollarSign size={16} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Final Sale Result
                  </span>
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600 }}>
                  {activeItem.salePrice}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <CheckCircle2 size={16} style={{ color: 'var(--color-terracotta)' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#666' }}>
                100% Original High-Res Staging Photography by Seattle Staged To Sell
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
