import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, TrendingUp, DollarSign, Calendar, Maximize2, X, Sparkles } from 'lucide-react';
import { beforeAfterShowcases } from '../data/beforeAfter';

export default function BeforeAfter() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <div style={{ backgroundColor: 'var(--color-white)', paddingTop: 'clamp(5.5rem, 9vw, 8rem)', minHeight: '100vh', width: '100%', overflowX: 'hidden' }}>
      
      {/* Editorial Header - Safe Mobile Typography */}
      <section style={{ padding: 'clamp(2rem, 4vw, 3.5rem) 0', borderBottom: '1px solid var(--color-gray-light)', backgroundColor: 'var(--color-parchment-light)' }}>
        <div className="container-wide">
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.6875rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--color-terracotta)',
            display: 'block',
            marginBottom: '0.5rem'
          }}>
            Empirical Results &bull; Before &amp; After
          </span>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.75rem, 6.5vw, 4rem)',
            color: 'var(--color-black)',
            margin: 0,
            lineHeight: 1.1,
            overflowWrap: 'break-word',
            wordBreak: 'break-word'
          }}>
            Transformational Showcase
          </h1>
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(0.9rem, 2vw, 1.05rem)',
            color: 'var(--color-gray-mid)',
            maxWidth: '620px',
            marginTop: '0.75rem',
            lineHeight: 1.6
          }}>
            Review our documented room-by-room staging transformations and their verified market sales results across Seattle, Bellevue, and Mercer Island.
          </p>
        </div>
      </section>

      {/* Grid of Before & After Cases - Image First, Dominant Visuals */}
      <section style={{ padding: 'clamp(2rem, 4vw, 5rem) 0' }}>
        <div className="container-wide">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            {beforeAfterShowcases.map((item, idx) => (
              <div
                key={item.id}
                style={{
                  border: '1px solid var(--color-gray-light)',
                  backgroundColor: 'var(--color-white)',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden'
                }}
              >
                {/* HERO PHOTO DISPLAY - Full Width, High Impact */}
                <div
                  onClick={() => setSelectedPhoto(item)}
                  className="img-reveal-wrapper"
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: 'clamp(260px, 46vh, 560px)',
                    backgroundColor: '#111',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      backgroundColor: '#161616'
                    }}
                  />

                  {/* Badges on image */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '0.75rem',
                      left: '0.75rem',
                      backgroundColor: 'rgba(0, 0, 0, 0.75)',
                      backdropFilter: 'blur(4px)',
                      color: '#fff',
                      padding: '0.3rem 0.65rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.625rem',
                      letterSpacing: '0.1em'
                    }}
                  >
                    NO. 0{idx + 1} &bull; {item.room.toUpperCase()}
                  </div>

                  <div
                    style={{
                      position: 'absolute',
                      top: '0.75rem',
                      right: '0.75rem',
                      backgroundColor: 'rgba(0, 0, 0, 0.75)',
                      backdropFilter: 'blur(4px)',
                      color: '#fff',
                      padding: '0.35rem 0.7rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.625rem',
                      letterSpacing: '0.08em',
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
                      backgroundColor: 'rgba(0, 0, 0, 0.75)',
                      color: '#fff',
                      padding: '0.25rem 0.55rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.5625rem',
                      letterSpacing: '0.08em'
                    }}
                  >
                    BEFORE &bull; AFTER ORIGINAL STAGING
                  </div>
                </div>

                {/* Sleek, Compact Editorial Metadata Below Image */}
                <div
                  style={{
                    padding: 'clamp(1.25rem, 3vw, 2.5rem)',
                    backgroundColor: 'var(--color-parchment)',
                    borderTop: '1px solid var(--color-gray-light)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem'
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.6875rem',
                      color: 'var(--color-terracotta)',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      fontWeight: 600
                    }}>
                      {item.location} &bull; {item.room}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#777' }}>
                      Verified Real Estate Comp
                    </span>
                  </div>

                  <h2 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.35rem, 3.5vw, 2.1rem)',
                    margin: 0,
                    color: 'var(--color-black)',
                    lineHeight: 1.2
                  }}>
                    {item.title}
                  </h2>

                  <p style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'clamp(0.875rem, 1.8vw, 0.95rem)',
                    color: '#444',
                    lineHeight: 1.6,
                    margin: 0
                  }}>
                    {item.narrative}
                  </p>

                  {/* Compact High-Impact Performance Strip */}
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
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          backgroundColor: 'var(--color-white)',
                          padding: '0.4rem 0.85rem',
                          border: '1px solid #d9d3c5',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.75rem'
                        }}
                      >
                        <Calendar size={13} style={{ color: 'var(--color-terracotta)' }} />
                        <span style={{ fontWeight: 600, color: '#111' }}>{item.daysOnMarket}</span>
                      </div>

                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          backgroundColor: 'var(--color-white)',
                          padding: '0.4rem 0.85rem',
                          border: '1px solid #d9d3c5',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.75rem'
                        }}
                      >
                        <DollarSign size={13} style={{ color: 'var(--color-terracotta)' }} />
                        <span style={{ fontWeight: 600, color: 'var(--color-terracotta)' }}>{item.salePrice}</span>
                      </div>
                    </div>

                    <Link
                      to="/freeconsultation"
                      className="btn-editorial-terracotta"
                      style={{ padding: '0.65rem 1.25rem', fontSize: '0.75rem' }}
                    >
                      Consult on Space <ArrowUpRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* High-Resolution Fullscreen Lightbox Modal */}
      {selectedPhoto && (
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
            padding: 'clamp(1rem, 3vw, 2.5rem)'
          }}
          onClick={() => setSelectedPhoto(null)}
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedPhoto(null)}
            style={{
              position: 'absolute',
              top: '1.25rem',
              right: '1.25rem',
              backgroundColor: 'var(--color-black)',
              border: '1px solid #444',
              color: '#fff',
              width: '42px',
              height: '42px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10
            }}
          >
            <X size={24} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '1200px',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              backgroundColor: '#121212',
              border: '1px solid #333'
            }}
          >
            <img
              src={selectedPhoto.image}
              alt={selectedPhoto.title}
              style={{
                width: '100%',
                maxHeight: '75vh',
                objectFit: 'contain',
                display: 'block'
              }}
            />

            <div
              style={{
                padding: '1.25rem',
                backgroundColor: 'var(--color-black)',
                color: '#fff',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                borderTop: '1px solid #222'
              }}
            >
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-terracotta)', letterSpacing: '0.1em' }}>
                  {selectedPhoto.location} &bull; {selectedPhoto.room}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
                  {selectedPhoto.title}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#aaa' }}>
                  {selectedPhoto.daysOnMarket} &bull; {selectedPhoto.salePrice}
                </span>
                <Link
                  to="/freeconsultation"
                  onClick={() => setSelectedPhoto(null)}
                  className="btn-editorial-terracotta"
                  style={{ padding: '0.5rem 1rem', fontSize: '0.7rem' }}
                >
                  Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
