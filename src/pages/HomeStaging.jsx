import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Clock, TrendingUp, Warehouse, Truck, ShieldCheck } from 'lucide-react';
import { stagingServices } from '../data/services';

export default function HomeStaging() {
  const processSteps = [
    {
      num: "01",
      title: "Architectural Consultation & Quote",
      desc: "Comprehensive on-site or digital assessment of square footage, sightlines, architectural style, and target buyer demographic."
    },
    {
      num: "02",
      title: "Warehouse Spatial Curation",
      desc: "Our design team hand-selects furniture, large-scale custom art, tactile bouclé textiles, and sculptural fixtures from our 10,000+ sq.ft inventory."
    },
    {
      num: "03",
      title: "White-Glove Installation",
      desc: "Our dedicated in-house transport and styling crew installs every element to perfection, ensuring photographic readiness."
    },
    {
      num: "04",
      title: "Seamless De-Staging",
      desc: "Once mutual acceptance and contingencies are satisfied, we discreetly and promptly remove all inventory prior to closing."
    }
  ];

  return (
    <div style={{ backgroundColor: 'var(--color-white)', paddingTop: 'clamp(6rem, 10vw, 8.5rem)', minHeight: '100vh' }}>
      
      {/* Hero Header */}
      <section style={{ padding: 'clamp(2.5rem, 5vw, 4.5rem) 0', borderBottom: '1px solid var(--color-gray-light)', backgroundColor: 'var(--color-parchment-light)' }}>
        <div className="container-wide">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-terracotta)', display: 'block', marginBottom: '0.5rem' }}>
            Primary Discipline &bull; Greater Seattle &amp; Eastside
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 6vw, 4rem)', color: 'var(--color-black)', margin: 0, lineHeight: 1.1, overflowWrap: 'break-word', wordBreak: 'break-word' }}>
            Home Staging Services
          </h1>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: 'var(--color-gray-mid)', maxWidth: '640px', marginTop: '0.75rem', lineHeight: 1.6 }}>
            Over 15 years turning vacant and occupied properties into irresistible real estate listings. Our staging consistently accelerates mutual acceptance and commands top-tier valuation.
          </p>
        </div>
      </section>

      {/* Services Breakdown */}
      <section style={{ padding: 'clamp(2rem, 4vw, 5rem) 0' }}>
        <div className="container-wide">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {stagingServices.map((service) => (
              <div
                key={service.id}
                style={{
                  border: '1px solid var(--color-gray-light)',
                  backgroundColor: 'var(--color-white)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  alignItems: 'stretch'
                }}
              >
                <div style={{ padding: 'clamp(2rem, 4vw, 3.5rem)', backgroundColor: 'var(--color-parchment-light)', borderRight: '1px solid var(--color-gray-light)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '2rem', fontWeight: 700, color: 'var(--color-terracotta)', display: 'block', marginBottom: '0.75rem' }}>
                      {service.number}
                    </span>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 2.5vw, 2.25rem)', color: 'var(--color-black)', marginBottom: '0.5rem' }}>
                      {service.title}
                    </h2>
                    <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-terracotta)', marginBottom: '1.5rem' }}>
                      {service.subtitle}
                    </div>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: '#4b5563', lineHeight: 1.7 }}>
                      {service.description}
                    </p>
                  </div>

                  <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid #e0dacf' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#777', marginBottom: '0.35rem' }}>
                      EXPECTED ROI / SPEED:
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--color-black)', fontWeight: 600 }}>
                      {service.roi}
                    </div>
                  </div>
                </div>

                <div style={{ padding: 'clamp(2rem, 4vw, 3.5rem)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-black)', marginBottom: '1.5rem' }}>
                      Scope &amp; Curated Deliverables
                    </h3>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {service.deliverables.map((item, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.95rem', color: '#333' }}>
                          <Check size={18} style={{ color: 'var(--color-terracotta)', flexShrink: 0, marginTop: '2px' }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ marginTop: '2.5rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-gray-light)' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#666' }}>
                      Timeline: {service.timeline}
                    </span>
                    <Link to="/freeconsultation" className="btn-editorial-terracotta">
                      Request Staging Quote <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Process Section */}
      <section style={{ padding: 'clamp(3.5rem, 7vw, 6.5rem) 0', backgroundColor: 'var(--color-dark)', color: 'var(--color-white)' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '650px', marginBottom: '3.5rem' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-terracotta)', display: 'block', marginBottom: '0.5rem' }}>
              Execution Rigor &bull; Seamless Workflow
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3.5vw, 3rem)', color: 'var(--color-white)', margin: 0 }}>
              The 4-Phase Staging Process
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '2rem'
            }}
          >
            {processSteps.map((step) => (
              <div
                key={step.num}
                style={{
                  backgroundColor: '#1a1a1a',
                  border: '1px solid #282828',
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '2rem', fontWeight: 700, color: 'var(--color-terracotta)', marginBottom: '1rem' }}>
                  {step.num}
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--color-white)', marginBottom: '0.75rem' }}>
                  {step.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: '#aaa', lineHeight: 1.6, margin: 0 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
