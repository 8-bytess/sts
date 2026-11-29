import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, Warehouse, Heart, CheckCircle2 } from 'lucide-react';
import { awards } from '../data/testimonials';

export default function OurStory() {
  return (
    <div style={{ backgroundColor: 'var(--color-white)', paddingTop: 'clamp(6rem, 10vw, 8.5rem)', minHeight: '100vh' }}>
      
      {/* Editorial Title */}
      <section style={{ padding: 'clamp(2.5rem, 5vw, 4.5rem) 0', borderBottom: '1px solid var(--color-gray-light)', backgroundColor: 'var(--color-parchment-light)' }}>
        <div className="container-wide">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-terracotta)', display: 'block', marginBottom: '0.5rem' }}>
            Origins &bull; Founder Shirin Sarikhani
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 6vw, 4rem)', color: 'var(--color-black)', margin: 0, lineHeight: 1.1, overflowWrap: 'break-word', wordBreak: 'break-word' }}>
            Our Story &amp; Studio
          </h1>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: 'var(--color-gray-mid)', maxWidth: '640px', marginTop: '0.75rem', lineHeight: 1.6 }}>
            Founded in 2011, Seattle Staged To Sell &amp; Design was born from a singular conviction: residential staging should be treated with the same artistic rigor and material discipline as fine architecture.
          </p>
        </div>
      </section>

      {/* Founder Section */}
      <section style={{ padding: 'clamp(2.5rem, 6vw, 6rem) 0', borderBottom: '1px solid var(--color-gray-light)' }}>
        <div className="container-editorial">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'clamp(2rem, 5vw, 5rem)', alignItems: 'center' }}>
            
            <div className="img-reveal-wrapper" style={{ border: '1px solid var(--color-gray-light)', position: 'relative' }}>
              <img
                src="/assets/images/bb-plugin/cache/fixr-2025home-staging-expert_46-800x800-landscape-44516fab8118c337a0ef6bec0a25f256-.jpg"
                alt="Shirin Sarikhani, Founder and Principal Designer"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
              <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', backgroundColor: 'var(--color-black)', color: '#fff', padding: '0.75rem 1.25rem' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 600 }}>Shirin Sarikhani</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-terracotta)', letterSpacing: '0.1em' }}>Founder &amp; Principal Designer</div>
              </div>
            </div>

            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-terracotta)', display: 'block', marginBottom: '1rem' }}>
                A Decade and a Half of Vision
              </span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', color: 'var(--color-black)', margin: '0 0 1.5rem', lineHeight: 1.2 }}>
                "We don't stage to decorate. We stage to reveal what a home can truly become."
              </h2>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: '#444', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                When Shirin Sarikhani started Seattle Staged To Sell, most staging in the Pacific Northwest was formulaic—generic beige sofas, identical mass-produced prints, and uninspired layouts.
              </p>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: '#444', lineHeight: 1.8, marginBottom: '1.75rem' }}>
                Recognizing that high-net-worth buyers purchase with both emotional intuition and aesthetic discernment, Shirin invested in an uncompromising model: a proprietary 10,000+ square-foot warehouse stocked exclusively with designer furniture, bespoke trade pieces, and curated fine art.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.875rem', color: '#222' }}>
                  <CheckCircle2 size={16} style={{ color: 'var(--color-terracotta)' }} />
                  <span>Named Top 50 National Staging Expert 2025 by Fixr.com</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.875rem', color: '#222' }}>
                  <CheckCircle2 size={16} style={{ color: 'var(--color-terracotta)' }} />
                  <span>Winner of Best of Houzz for 11 Consecutive Years</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.875rem', color: '#222' }}>
                  <CheckCircle2 size={16} style={{ color: 'var(--color-terracotta)' }} />
                  <span>Over $2 Billion in Staged Real Estate Successfully Sold</span>
                </div>
              </div>
              <Link to="/contact" className="btn-editorial-terracotta">
                Connect with Our Team <ArrowUpRight size={14} />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Studio Infrastructure: Warehouse & White Glove Logistics */}
      <section style={{ padding: 'clamp(3.5rem, 7vw, 6.5rem) 0', backgroundColor: 'var(--color-parchment)' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '680px', marginBottom: '3rem' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-terracotta)', display: 'block', marginBottom: '0.5rem' }}>
              In-House Operational Excellence
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3.5vw, 3rem)', color: 'var(--color-black)', margin: 0 }}>
              The Seattle Staged Advantage
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <div style={{ backgroundColor: 'var(--color-white)', border: '1px solid #e0dacf', padding: '2.25rem' }}>
              <Warehouse size={28} style={{ color: 'var(--color-terracotta)', marginBottom: '1rem' }} />
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginBottom: '0.75rem' }}>10,000+ Sq.Ft Warehouse</h3>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: '#555', lineHeight: 1.6, margin: 0 }}>
                We do not rent from third-party rental companies. Our private warehouse houses millions of dollars of premium contemporary furniture, lighting, and art.
              </p>
            </div>

            <div style={{ backgroundColor: 'var(--color-white)', border: '1px solid #e0dacf', padding: '2.25rem' }}>
              <Award size={28} style={{ color: 'var(--color-terracotta)', marginBottom: '1rem' }} />
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginBottom: '0.75rem' }}>Design-Trained Stylists</h3>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: '#555', lineHeight: 1.6, margin: 0 }}>
                Every staging is designed by formally trained interior designers who understand proportions, ceiling heights, and camera framing.
              </p>
            </div>

            <div style={{ backgroundColor: 'var(--color-white)', border: '1px solid #e0dacf', padding: '2.25rem' }}>
              <Heart size={28} style={{ color: 'var(--color-terracotta)', marginBottom: '1rem' }} />
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginBottom: '0.75rem' }}>Client-First Dedication</h3>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: '#555', lineHeight: 1.6, margin: 0 }}>
                We adhere stringently to real estate timelines, coordinating seamlessly with photographers, broker open schedules, and escrow deadlines.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
