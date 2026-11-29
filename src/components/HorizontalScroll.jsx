import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { projects } from '../data/projects';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalScroll() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  const featuredProjects = projects.filter((p) => p.featured);

  useGSAP(
    () => {
      const track = trackRef.current;
      const panels = gsap.utils.toArray('.horizontal-panel');
      if (!track || panels.length === 0) return;

      const mm = gsap.matchMedia();

      // Only pin and horizontal-scroll on desktop/tablet screens (>= 1024px)
      mm.add('(min-width: 1024px)', () => {
        const totalScroll = track.scrollWidth - window.innerWidth;

        gsap.to(track, {
          x: () => -totalScroll,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            pin: true,
            scrub: 1,
            start: 'top top',
            end: () => `+=${totalScroll}`,
            invalidateOnRefresh: true,
            anticipatePin: 1
          }
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      style={{
        position: 'relative',
        backgroundColor: 'var(--color-dark)',
        color: 'var(--color-white)',
        overflow: 'hidden'
      }}
    >
      {/* Editorial Header Bar */}
      <div
        style={{
          padding: 'clamp(2rem, 5vw, 4rem) clamp(1.5rem, 5vw, 4rem)',
          borderBottom: '1px solid #222',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: '1.5rem'
        }}
      >
        <div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--color-terracotta)',
              display: 'block',
              marginBottom: '0.5rem'
            }}
          >
            Curated Portfolio &bull; Flagship Installations
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              color: 'var(--color-white)',
              margin: 0
            }}
          >
            Spatial Architecture in Motion
          </h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8125rem',
              color: '#888',
              maxWidth: '300px',
              margin: 0
            }}
          >
            [ Scroll down to explore flagship spaces across Seattle, Bellevue &amp; Mercer Island ]
          </p>
          <Link
            to="/staging-portfolio"
            className="btn-editorial-outline"
            style={{ borderColor: '#444', color: 'var(--color-white)' }}
          >
            All Works <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      {/* Horizontal Track Container */}
      <div
        ref={trackRef}
        className="horizontal-track"
        style={{
          display: 'flex',
          flexWrap: 'nowrap',
          padding: 'clamp(1.5rem, 4vw, 4rem) clamp(1rem, 4vw, 4rem)',
          gap: 'clamp(1rem, 3vw, 3rem)'
        }}
      >
        {featuredProjects.map((project, idx) => (
          <div
            key={project.id}
            className="horizontal-panel"
            style={{
              flex: '0 0 clamp(290px, 48vw, 680px)',
              display: 'flex',
              flexDirection: 'column',
              backgroundColor: '#181818',
              border: '1px solid #282828',
              overflow: 'hidden',
              position: 'relative'
            }}
          >
            {/* Project Image - Prominent Visual Height */}
            <div
              className="img-reveal-wrapper"
              style={{
                width: '100%',
                height: 'clamp(260px, 42vh, 460px)',
                position: 'relative',
                overflow: 'hidden',
                backgroundColor: '#111'
              }}
            >
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '1rem',
                  left: '1rem',
                  backgroundColor: 'rgba(0,0,0,0.7)',
                  backdropFilter: 'blur(4px)',
                  padding: '0.35rem 0.75rem',
                  border: '1px solid #333'
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6875rem',
                    color: 'var(--color-white)',
                    letterSpacing: '0.1em'
                  }}
                >
                  NO. 0{idx + 1} &bull; {project.year}
                </span>
              </div>
            </div>

            {/* Project Details */}
            <div
              style={{
                padding: 'clamp(1.25rem, 2.5vw, 2rem)',
                display: 'flex',
                flexDirection: 'column',
                flexGrow: 1,
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.75rem'
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.6875rem',
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: 'var(--color-terracotta)'
                    }}
                  >
                    {project.category} &bull; {project.location}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.6875rem',
                      color: '#888'
                    }}
                  >
                    {project.area}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.35rem, 2vw, 1.85rem)',
                    color: 'var(--color-white)',
                    marginBottom: '0.75rem'
                  }}
                >
                  {project.title}
                </h3>

                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.875rem',
                    color: '#aaa',
                    lineHeight: 1.6,
                    marginBottom: '1.5rem'
                  }}
                >
                  {project.description}
                </p>
              </div>

              {/* Architectural Palette & Link */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '1rem',
                  borderTop: '1px solid #282828'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.625rem',
                      color: '#666',
                      letterSpacing: '0.1em'
                    }}
                  >
                    PALETTE:
                  </span>
                  {project.palette.map((color, i) => (
                    <span
                      key={i}
                      style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '0px',
                        backgroundColor: color,
                        display: 'inline-block',
                        border: '1px solid #444'
                      }}
                    />
                  ))}
                </div>

                <Link
                  to="/staging-portfolio"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--color-terracotta)',
                    textDecoration: 'none',
                    letterSpacing: '0.08em'
                  }}
                >
                  View Case Study <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
