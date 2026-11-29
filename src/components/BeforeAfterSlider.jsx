import React, { useState } from 'react';
import { ArrowLeftRight, CheckCircle2, TrendingUp, DollarSign, Maximize2, X } from 'lucide-react';
import { beforeAfterShowcases } from '../data/beforeAfter';
import { Link } from 'react-router-dom';

export default function BeforeAfterSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const activeItem = beforeAfterShowcases[activeIndex];

  return (
    <section style={{ backgroundColor: 'var(--color-white)', padding: 'clamp(2.5rem, 6vw, 6rem) 0', width: '100%', overflowX: 'hidden' }}>
      <div className="container-editorial">
        
        {/* Section Header */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'clamp(1.5rem, 4vw, 3rem)', gap: '1rem' }}>
          <div style={{ maxWidth: '650px' }}>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.6875rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--color-terracotta)',
              display: 'block',
              marginBottom: '0.35rem'
            }}>
              Transformational Proven ROI
            </span>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.65rem, 5vw, 3rem)',
              color: 'var(--color-black)',
              lineHeight: 1.15,
              margin: 0,
              overflowWrap: 'break-word',
              wordBreak: 'break-word'
            }}>
              Before &amp; After Transformations
            </h2>
          </div>
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(0.875rem, 1.8vw, 0.95rem)',
            color: 'var(--color-gray-mid)',
            maxWidth: '420px',
            margin: 0,
            lineHeight: 1.5
          }}>
            Explore how strategic staging transforms spatial proportions and unleashes buyer emotion across Seattle listings.
          </p>
        </div>

        {/* Tab Selector - Horizontal Scrolling without breaking layout */}
        <div
          style={{
            display: 'flex',
            overflowX: 'auto',
            gap: '0.5rem',
            paddingBottom: '0.75rem',
            marginBottom: '1.5rem',
            borderBottom: '1px solid var(--color-gray-light)',
            scrollbarWidth: 'none',
            WebkitOverflowScrolling: 'touch'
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
                padding: '0.5rem 1rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6875rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s ease',
                flexShrink: 0
              }}
            >
              0{idx + 1}. {item.room}
            </button>
          ))}
        </div>

        {/* Showcase Stage - Dominant Visual Area */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'var(--color-parchment)',
            border: '1px solid var(--color-gray-light)',
            overflow: 'hidden'
          }}
        >
          {/* Main Comparison Image - High-Impact */}
          <div
            onClick={() => setIsZoomed(true)}
            className="img-reveal-wrapper"
            style={{
              position: 'relative',
              width: '100%',
              height: 'clamp(260px, 48vh, 560px)',
              backgroundColor: '#141414',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <img
              src={activeItem.image}
              alt={activeItem.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                backgroundColor: '#161616',
                display: 'block'
              }}
            />

            <div
              style={{
                position: 'absolute',
                top: '0.75rem',
                right: '0.75rem',
                backgroundColor: 'rgba(0,0,0,0.75)',
                color: '#fff',
                padding: '0.3rem 0.65rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.625rem',
                letterSpacing: '0.08em',
                backdropFilter: 'blur(4px)',
                border: '1px solid rgba(255,255,255,0.2)'
              }}
            >
              <Maximize2 size={12} /> Tap to Expand
            </div>

            <div
              style={{
                position: 'absolute',
                bottom: '0.75rem',
                left: '0.75rem',
                backgroundColor: 'rgba(0,0,0,0.75)',
                color: '#fff',
                padding: '0.25rem 0.55rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.625rem',
                letterSpacing: '0.08em'
              }}
            >
              BEFORE &bull; AFTER
            </div>
          </div>

          {/* Compact Metadata Strip */}
          <div
            style={{
              padding: 'clamp(1.25rem, 3vw, 2rem)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem'
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '0.5rem' }}>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6875rem',
                letterSpacing: '0.14em',
                color: 'var(--color-terracotta)',
                textTransform: 'uppercase',
                fontWeight: 600
              }}>
                {activeItem.location} &bull; {activeItem.room}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#777' }}>
                100% Original High-Res Staging Photography
              </span>
            </div>

            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.25rem, 3vw, 1.85rem)',
              margin: 0,
              color: 'var(--color-black)',
              lineHeight: 1.2
            }}>
              {activeItem.title}
            </h3>

            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.85rem, 1.8vw, 0.95rem)',
              color: '#444',
              lineHeight: 1.6,
              margin: 0
            }}>
              {activeItem.narrative}
            </p>

            {/* Sleek Performance Pills */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                paddingTop: '0.75rem',
                borderTop: '1px solid #dfd9cb'
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  backgroundColor: 'var(--color-white)',
                  padding: '0.35rem 0.75rem',
                  border: '1px solid #d9d3c5',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem'
                }}>
                  <TrendingUp size={13} style={{ color: 'var(--color-terracotta)' }} />
                  <span style={{ fontWeight: 600 }}>{activeItem.daysOnMarket}</span>
                </div>

                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  backgroundColor: 'var(--color-white)',
                  padding: '0.35rem 0.75rem',
                  border: '1px solid #d9d3c5',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem'
                }}>
                  <DollarSign size={13} style={{ color: 'var(--color-terracotta)' }} />
                  <span style={{ fontWeight: 600, color: 'var(--color-terracotta)' }}>{activeItem.salePrice}</span>
                </div>
              </div>

              <Link
                to="/before-after"
                className="btn-editorial-outline"
                style={{ padding: '0.55rem 1.15rem', fontSize: '0.75rem' }}
              >
                View Full Gallery
              </Link>
            </div>
          </div>

        </div>

      </div>

      {/* Lightbox Modal */}
      {isZoomed && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            backgroundColor: 'rgba(0, 0, 0, 0.94)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 'clamp(1rem, 3vw, 2rem)'
          }}
          onClick={() => setIsZoomed(false)}
        >
          <button
            onClick={() => setIsZoomed(false)}
            style={{
              position: 'absolute',
              top: '1.25rem',
              right: '1.25rem',
              backgroundColor: 'var(--color-black)',
              border: '1px solid #444',
              color: '#fff',
              width: '40px',
              height: '40px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10
            }}
          >
            <X size={22} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '1200px',
              width: '100%',
              backgroundColor: '#121212',
              border: '1px solid #333'
            }}
          >
            <img
              src={activeItem.image}
              alt={activeItem.title}
              style={{
                width: '100%',
                maxHeight: '75vh',
                objectFit: 'contain',
                display: 'block'
              }}
            />
            <div style={{
              padding: '1rem',
              backgroundColor: 'var(--color-black)',
              color: '#fff',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: 'var(--color-terracotta)' }}>{activeItem.location} &bull; {activeItem.room}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>{activeItem.title}</div>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#bbb' }}>{activeItem.salePrice}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
