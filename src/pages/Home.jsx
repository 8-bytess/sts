import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Award, Compass, ShieldCheck, Sparkles, Check, ChevronRight } from 'lucide-react';
import HorizontalScroll from '../components/HorizontalScroll';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import InstagramFeed from '../components/InstagramFeed';
import { testimonials, awards } from '../data/testimonials';
import { stagingServices, interiorDesignServices } from '../data/services';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      // Architectural text reveal in hero
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-kicker', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        delay: 0.2
      })
      .from('.hero-headline span', {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 1
      }, '-=0.5')
      .from('.hero-subtext', {
        y: 25,
        opacity: 0,
        duration: 0.8
      }, '-=0.6')
      .from('.hero-cta-group', {
        y: 20,
        opacity: 0,
        duration: 0.7
      }, '-=0.6')
      .from('.hero-image-wrap', {
        scale: 0.96,
        opacity: 0,
        duration: 1.2,
        ease: 'power2.out'
      }, '-=0.8');
    },
    { scope: heroRef }
  );

  return (
    <div style={{ backgroundColor: 'var(--color-white)' }}>
      
      {/* Editorial Hero Section */}
      <section
        ref={heroRef}
        style={{
          paddingTop: 'clamp(7rem, 8vw, 10rem)',
          paddingBottom: 'clamp(3rem, 6vw, 5rem)',
          borderBottom: '1px solid var(--color-gray-light)',
          position: 'relative'
        }}
      >
        <div className="container-wide">
          
          {/* Top Label & Coordinate Header */}
          <div
            className="hero-kicker"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: '1.25rem',
              borderBottom: '1px solid var(--color-gray-light)',
              marginBottom: 'clamp(2rem, 4vw, 3.5rem)'
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--color-terracotta)',
                fontWeight: 600
              }}
            >
              Pacific Northwest Architectural Staging &amp; Design
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--color-gray-mid)',
                letterSpacing: '0.1em'
              }}
            >
              Est. 2011 &bull; Seattle &bull; Bellevue &bull; Mercer Island
            </span>
          </div>

          {/* Hero Typography & Impact Narrative */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 'clamp(1.5rem, 4vw, 4rem)',
              alignItems: 'flex-end',
              marginBottom: 'clamp(2rem, 4vw, 4rem)'
            }}
          >
            <div>
              <h1
                className="hero-headline"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.85rem, 6.5vw, 5.5rem)',
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                  color: 'var(--color-black)',
                  margin: 0,
                  overflowWrap: 'break-word',
                  wordBreak: 'break-word'
                }}
              >
                <span>SPATIAL ELEGANCE.</span><br />
                <span style={{ color: 'var(--color-terracotta)', fontStyle: 'italic', fontFamily: 'var(--font-serif)' }}>
                  PROVEN VALUATION.
                </span>
              </h1>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              <p
                className="hero-subtext"
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(1rem, 1.3vw, 1.25rem)',
                  color: '#4b5563',
                  lineHeight: 1.6,
                  maxWidth: '520px',
                  margin: 0
                }}
              >
                We orchestrate high-end residential spaces that awaken buyer desire. Over 15 years turning luxury Pacific Northwest properties into unforgettable, record-breaking listings.
              </p>

              <div className="hero-cta-group" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                <Link to="/freeconsultation" className="btn-editorial-terracotta">
                  Book Staging Consultation <ArrowUpRight size={14} />
                </Link>
                <Link to="/staging-portfolio" className="btn-editorial-outline">
                  Explore Portfolio
                </Link>
              </div>
            </div>
          </div>

          {/* Hero Flagship Photography Banner */}
          <div
            className="hero-image-wrap img-reveal-wrapper"
            style={{
              width: '100%',
              height: 'clamp(360px, 60vh, 700px)',
              position: 'relative',
              border: '1px solid var(--color-gray-light)',
              overflow: 'hidden'
            }}
          >
            <img
              src="/assets/images/bb-plugin/cache/Web01-800x533-landscape-93100700e7ec5f101c31f7e73b96d85f-.jpg"
              alt="Seattle Staged To Sell Art Deco Architectural Staging"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '1.5rem',
                left: '1.5rem',
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                color: '#fff',
                padding: '0.75rem 1.25rem',
                backdropFilter: 'blur(6px)',
                border: '1px solid #333'
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-terracotta)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                Featured Installation
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 600 }}>
                Queen Anne Art Deco Grand Hall &bull; Sold 12% Above Asking
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Architectural Performance Metrics Bar */}
      <section style={{ backgroundColor: 'var(--color-parchment)', borderBottom: '1px solid var(--color-gray-light)', padding: '3rem 0' }}>
        <div className="container-wide">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '2rem'
            }}
          >
            {[
              { metric: "15+", label: "Years Pioneering Seattle Staging", note: "Founded by Shirin Sarikhani in 2011" },
              { metric: "$2B+", label: "Staged Luxury Real Estate", note: "Across Greater Seattle & Eastside" },
              { metric: "11x", label: "Best of Houzz Winner", note: "Continuous Design & Service Excellence" },
              { metric: "4-7", label: "Days Avg. to Mutual Acceptance", note: "Significantly outpacing market comps" }
            ].map((stat, idx) => (
              <div
                key={idx}
                style={{
                  borderLeft: '2px solid var(--color-terracotta)',
                  paddingLeft: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem'
                }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.25rem, 3.5vw, 3.25rem)', color: 'var(--color-black)', lineHeight: 1 }}>
                  {stat.metric}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-black)', letterSpacing: '0.04em' }}>
                  {stat.label}
                </div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'var(--color-gray-mid)' }}>
                  {stat.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Statement / Design Philosophy */}
      <section style={{ padding: 'clamp(4rem, 10vw, 8rem) 0', borderBottom: '1px solid var(--color-gray-light)' }}>
        <div className="container-editorial">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 'clamp(2.5rem, 6vw, 6rem)',
              alignItems: 'center'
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
                  marginBottom: '1rem'
                }}
              >
                Studio Philosophy
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                  lineHeight: 0.75,
                  marginBottom: '0.75rem',
                  color: 'var(--color-black)'
                }}
              >
                We do not decorate rooms.<br />
                <span style={{ color: 'var(--color-terracotta)',fontSize: '2.05rem',lineHeight: 0.76 }}>We architect emotional connections.</span>
              </h2>
              <div style={{ height: '2px', width: '60px', backgroundColor: 'var(--color-terracotta)', marginBottom: '1.75rem' }} />
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1.05rem', color: '#4b5563', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                Every residence possess an architectural cadence—a dialogue between incoming Pacific Northwest daylight, spatial proportions, and material textures.
              </p>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1.05rem', color: '#4b5563', lineHeight: 1.8, marginBottom: '2rem' }}>
                Our 10,000-square-foot proprietary design warehouse houses an exclusive, curated inventory of bespoke European-inspired furnishings, artisanal ceramics, and commissioned artwork unavailable in retail catalogs.
              </p>
              <Link to="/our-story" className="btn-editorial">
                Read Shirin's Story <ArrowUpRight size={14} />
              </Link>
            </div>

            <div style={{ position: 'relative' }}>
              <div
                className="img-reveal-wrapper"
                style={{
                  border: '1px solid var(--color-gray-light)',
                  boxShadow: '0 20px 40px -15px rgba(0,0,0,0.07)'
                }}
              >
                <img
                  src="/assets/images/bb-plugin/cache/MLS_02-800x533-landscape-edc09ab949ea7ca8164c2aafcb352970-.jpg"
                  alt="Mercer Island Luxury Waterfront Staging by Seattle Staged To Sell"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
              <div
                style={{
                  position: 'absolute',
                  bottom: '-2rem',
                  right: '-1.5rem',
                  backgroundColor: 'var(--color-black)',
                  color: 'var(--color-white)',
                  padding: '1.5rem',
                  maxWidth: '280px',
                  display: 'none'
                }}
                className="floating-quote"
              >
                <style>{`
                  @media (min-width: 768px) { .floating-quote { display: block !important; } }
                `}</style>
                <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '0.875rem', lineHeight: 1.5, margin: 0 }}>
                  "Shirin's acute understanding of buyer psychology transformed our listing into a bidding war."
                </p>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-terracotta)', display: 'block', marginTop: '0.5rem' }}>
                  — Compass Luxury Broker
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Horizontal Projects Scroll */}
      <HorizontalScroll />

      {/* Core Studio Disciplines (Services) */}
      <section style={{ padding: 'clamp(4rem, 8vw, 7rem) 0', backgroundColor: 'var(--color-white)', borderBottom: '1px solid var(--color-gray-light)' }}>
        <div className="container-wide">
          
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'clamp(2.5rem, 5vw, 4.5rem)', gap: '1.5rem' }}>
            <div style={{ maxWidth: '600px' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-terracotta)', display: 'block', marginBottom: '0.5rem' }}>
                Studio Disciplines &bull; High-Yield Solutions
              </span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: 'var(--color-black)', margin: 0 }}>
                Services Tailored for Maximum Valuation
              </h2>
            </div>
            <Link to="/home-staging" className="btn-editorial-outline">
              All Staging Programs <ArrowUpRight size={14} />
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2rem'
            }}
          >
            {stagingServices.map((service) => (
              <div
                key={service.id}
                style={{
                  border: '1px solid var(--color-gray-light)',
                  padding: 'clamp(1.75rem, 3vw, 2.5rem)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  backgroundColor: 'var(--color-parchment-light)',
                  position: 'relative'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-terracotta)' }}>
                      {service.number}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-gray-mid)', letterSpacing: '0.1em' }}>
                      {service.timeline}
                    </span>
                  </div>

                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--color-black)', marginBottom: '0.5rem' }}>
                    {service.title}
                  </h3>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-terracotta)', marginBottom: '1.25rem' }}>
                    {service.subtitle}
                  </div>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: '#4b5563', lineHeight: 1.6, marginBottom: '1.75rem' }}>
                    {service.description}
                  </p>

                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.8125rem', color: '#333' }}>
                        <Check size={14} style={{ color: 'var(--color-terracotta)', marginTop: '3px', flexShrink: 0 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ borderTop: '1px solid var(--color-gray-light)', paddingTop: '1.25rem' }}>
                  <Link
                    to="/home-staging"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: 'var(--color-black)',
                      textDecoration: 'none',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase'
                    }}
                  >
                    <span>Inquire About {service.title}</span>
                    <ChevronRight size={14} style={{ color: 'var(--color-terracotta)' }} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Interactive Before & After Slider */}
      <BeforeAfterSlider />

      {/* Real Estate Broker & Homeowner Endorsements */}
      <section style={{ padding: 'clamp(4rem, 8vw, 7rem) 0', backgroundColor: 'var(--color-dark)', color: 'var(--color-white)' }}>
        <div className="container-editorial">
          
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto clamp(2.5rem, 5vw, 4rem)' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-terracotta)', display: 'block', marginBottom: '0.75rem' }}>
              Unrivaled Reputation &bull; Verified Reviews
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3.5vw, 3rem)', color: 'var(--color-white)', margin: 0 }}>
              Endorsed by Top Seattle Luxury Brokers
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2rem'
            }}
          >
            {testimonials.slice(0, 3).map((item) => (
              <div
                key={item.id}
                style={{
                  backgroundColor: '#1a1a1a',
                  border: '1px solid #2a2a2a',
                  padding: 'clamp(1.75rem, 3vw, 2.5rem)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', color: 'var(--color-terracotta)', lineHeight: 1, display: 'block', marginBottom: '0.5rem' }}>
                    &ldquo;
                  </span>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', color: '#ccc', lineHeight: 1.7, marginBottom: '2rem' }}>
                    {item.quote}
                  </p>
                </div>

                <div style={{ borderTop: '1px solid #333', paddingTop: '1.25rem' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--color-white)', fontWeight: 600 }}>
                    {item.author}
                  </div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', color: 'var(--color-terracotta)' }}>
                    {item.role}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#777', marginTop: '0.25rem' }}>
                    {item.location} &bull; {item.projectType}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Awards & Industry Recognition Strip */}
      <section style={{ backgroundColor: 'var(--color-black)', borderTop: '1px solid #222', borderBottom: '1px solid #222', padding: '2.5rem 0' }}>
        <div className="container-wide">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-around', gap: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Award size={32} style={{ color: 'var(--color-terracotta)' }} />
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--color-white)' }}>
                  Best of Houzz Design &amp; Service
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#888' }}>
                  11 Consecutive Years (2014 &ndash; 2025)
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Sparkles size={32} style={{ color: 'var(--color-terracotta)' }} />
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--color-white)' }}>
                  Top 50 Staging Industry Experts
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#888' }}>
                  Fixr.com National Recognition 2025
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <ShieldCheck size={32} style={{ color: 'var(--color-terracotta)' }} />
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--color-white)' }}>
                  10,000+ Sq.Ft Design Warehouse
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#888' }}>
                  White-Glove In-House Logistics Team
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Live Feed */}
      <InstagramFeed />

      {/* Editorial Final Consultation Banner */}
      <section style={{ padding: 'clamp(5rem, 10vw, 8rem) 0', backgroundColor: 'var(--color-white)', textAlign: 'center' }}>
        <div className="container-editorial">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--color-terracotta)', display: 'block', marginBottom: '1rem' }}>
            Next Steps &bull; Immediate Booking
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.25rem, 5vw, 4rem)', color: 'var(--color-black)', maxWidth: '800px', margin: '0 auto 1.5rem', lineHeight: 1.1 }}>
            Ready to maximize your home's equity?
          </h2>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1.1rem', color: 'var(--color-gray-mid)', maxWidth: '580px', margin: '0 auto 2.5rem', lineHeight: 1.6 }}>
            Contact Shirin Sarikhani and our design studio today for a comprehensive staging proposal or interior design consultation.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <Link to="/freeconsultation" className="btn-editorial-terracotta" style={{ padding: '1.1rem 2.75rem' }}>
              Request Staging Proposal <ArrowUpRight size={14} />
            </Link>
            <a href="tel:2063955677" className="btn-editorial-outline" style={{ padding: '1.1rem 2.75rem' }}>
              Call 206.395.5677
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
