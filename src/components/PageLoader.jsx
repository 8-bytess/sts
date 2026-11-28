import React, { useEffect, useState } from 'react';
import gsap from 'gsap';

export default function PageLoader() {
  const [complete, setComplete] = useState(false);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    // Animate percentage counter
    const counter = { val: 0 };
    const tween = gsap.to(counter, {
      val: 100,
      duration: 1.2,
      ease: 'power2.out',
      onUpdate: () => {
        setPercent(Math.floor(counter.val));
      },
      onComplete: () => {
        // Slide out curtains
        gsap.to('.loader-panel-top', {
          yPercent: -100,
          duration: 0.8,
          ease: 'power4.inOut'
        });
        gsap.to('.loader-panel-bottom', {
          yPercent: 100,
          duration: 0.8,
          ease: 'power4.inOut',
          onComplete: () => {
            setComplete(true);
          }
        });
      }
    });

    return () => {
      tween.kill();
    };
  }, []);

  if (complete) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 9999,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* Top Half Curtain */}
      <div
        className="loader-panel-top"
        style={{
          flex: 1,
          backgroundColor: 'var(--color-black)',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          padding: '2rem clamp(1.5rem, 5vw, 4rem)',
          borderBottom: '1px solid #222'
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: 'var(--color-terracotta)',
            letterSpacing: '0.2em',
            textTransform: 'uppercase'
          }}
        >
          SEATTLE STAGED TO SELL &bull; STUDIO 2025
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: '#666',
            letterSpacing: '0.1em'
          }}
        >
          47.6062&deg; N, 122.3321&deg; W
        </span>
      </div>

      {/* Bottom Half Curtain */}
      <div
        className="loader-panel-bottom"
        style={{
          flex: 1,
          backgroundColor: 'var(--color-black)',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          padding: '2rem clamp(1.5rem, 5vw, 4rem)',
          borderTop: '1px solid #222'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              color: 'var(--color-white)',
              lineHeight: 1
            }}
          >
            {percent}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1rem',
              color: 'var(--color-terracotta)'
            }}
          >
            %
          </span>
        </div>

        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: '#888',
            letterSpacing: '0.15em',
            textTransform: 'uppercase'
          }}
        >
          Curating Architectural Space...
        </span>
      </div>
    </div>
  );
}
