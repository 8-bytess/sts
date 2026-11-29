import React, { useState } from 'react';
import { ArrowUpRight, Phone, Mail, MapPin, Clock, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    serviceType: 'vacant-staging',
    squareFeet: '',
    timeline: 'within-2-weeks',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ backgroundColor: 'var(--color-white)', paddingTop: 'clamp(6rem, 10vw, 8.5rem)', minHeight: '100vh' }}>
      
      {/* Editorial Title */}
      <section style={{ padding: 'clamp(2.5rem, 5vw, 4.5rem) 0', borderBottom: '1px solid var(--color-gray-light)', backgroundColor: 'var(--color-parchment-light)' }}>
        <div className="container-wide">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-terracotta)', display: 'block', marginBottom: '0.5rem' }}>
            Direct Studio Inquiry &bull; Rapid Response
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 6vw, 4rem)', color: 'var(--color-black)', margin: 0, lineHeight: 1.1, overflowWrap: 'break-word', wordBreak: 'break-word' }}>
            Request Consultation
          </h1>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: 'var(--color-gray-mid)', maxWidth: '640px', marginTop: '0.75rem', lineHeight: 1.6 }}>
            Whether preparing a multi-million dollar waterfront listing or seeking turnkey interior architecture for your family residence, our team provides custom, room-by-room proposals within 24 business hours.
          </p>
        </div>
      </section>

      {/* Main Grid: Form & Studio Coordinates */}
      <section style={{ padding: 'clamp(2rem, 4vw, 5rem) 0' }}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'clamp(2rem, 4vw, 4rem)' }}>
            
            {/* Form Column */}
            <div>
              {submitted ? (
                <div style={{ backgroundColor: 'var(--color-parchment)', border: '1px solid #e0dacf', padding: '3rem', textAlign: 'center' }}>
                  <CheckCircle2 size={48} style={{ color: 'var(--color-terracotta)', margin: '0 auto 1.5rem' }} />
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '1rem' }}>
                    Consultation Request Received
                  </h2>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: '#555', lineHeight: 1.7, maxWidth: '480px', margin: '0 auto 2rem' }}>
                    Thank you, {formData.name || 'valued client'}. Shirin Sarikhani and our senior staging team will review your property specifications and contact you within 24 hours.
                  </p>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: '#777', padding: '1rem', backgroundColor: '#fff', border: '1px solid #ddd', display: 'inline-block' }}>
                    Reference Confirmation: STS-{Math.floor(100000 + Math.random() * 900000)}
                  </div>
                  <div style={{ marginTop: '2rem' }}>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn-editorial-outline"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                    <div>
                      <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#333', display: 'block', marginBottom: '0.5rem' }}>
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Eleanor Vance"
                        style={{ width: '100%', padding: '0.85rem 1rem', border: '1px solid var(--color-gray-light)', fontSize: '0.9375rem', outline: 'none' }}
                      />
                    </div>

                    <div>
                      <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#333', display: 'block', marginBottom: '0.5rem' }}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. eleanor@compass.com"
                        style={{ width: '100%', padding: '0.85rem 1rem', border: '1px solid var(--color-gray-light)', fontSize: '0.9375rem', outline: 'none' }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                    <div>
                      <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#333', display: 'block', marginBottom: '0.5rem' }}>
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="206.555.0199"
                        style={{ width: '100%', padding: '0.85rem 1rem', border: '1px solid var(--color-gray-light)', fontSize: '0.9375rem', outline: 'none' }}
                      />
                    </div>

                    <div>
                      <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#333', display: 'block', marginBottom: '0.5rem' }}>
                        Property Address &bull; Neighborhood *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        placeholder="e.g. Mercer Island / Queen Anne / Bellevue"
                        style={{ width: '100%', padding: '0.85rem 1rem', border: '1px solid var(--color-gray-light)', fontSize: '0.9375rem', outline: 'none' }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                    <div>
                      <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#333', display: 'block', marginBottom: '0.5rem' }}>
                        Service Program Needed
                      </label>
                      <select
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        style={{ width: '100%', padding: '0.85rem 1rem', border: '1px solid var(--color-gray-light)', fontSize: '0.9375rem', outline: 'none', backgroundColor: '#fff' }}
                      >
                        <option value="vacant-staging">Vacant Home Staging</option>
                        <option value="occupied-staging">Occupied Staging Consultation</option>
                        <option value="builder-spec">Builder &bull; Spec Home Staging</option>
                        <option value="interior-design">Turnkey Interior Design</option>
                        <option value="furnishing-procurement">Furnishing &bull; Art Procurement</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#333', display: 'block', marginBottom: '0.5rem' }}>
                        Estimated Square Footage
                      </label>
                      <input
                        type="text"
                        value={formData.squareFeet}
                        onChange={(e) => setFormData({ ...formData, squareFeet: e.target.value })}
                        placeholder="e.g. 4,200 sq.ft"
                        style={{ width: '100%', padding: '0.85rem 1rem', border: '1px solid var(--color-gray-light)', fontSize: '0.9375rem', outline: 'none' }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#333', display: 'block', marginBottom: '0.5rem' }}>
                      Project Details &bull; Target Photography Date
                    </label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details regarding architectural style, ceiling heights, key view orientations, or specific rooms to prioritize..."
                      style={{ width: '100%', padding: '0.85rem 1rem', border: '1px solid var(--color-gray-light)', fontSize: '0.9375rem', outline: 'none', fontFamily: 'var(--font-sans)' }}
                    />
                  </div>

                  <div>
                    <button type="submit" className="btn-editorial-terracotta" style={{ width: '100%', padding: '1.1rem' }}>
                      Submit Architectural Consultation Request <ArrowUpRight size={15} />
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Studio Info Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ backgroundColor: 'var(--color-parchment)', border: '1px solid #e0dacf', padding: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-terracotta)', display: 'block', marginBottom: '0.5rem' }}>
                  Direct Contact
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '1.5rem' }}>
                  Studio &amp; Warehouse
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <MapPin size={18} style={{ color: 'var(--color-terracotta)', flexShrink: 0, marginTop: '2px' }} />
                    <div style={{ fontSize: '0.9rem', color: '#333' }}>
                      <strong>Seattle Staged To Sell &amp; Design LLC</strong><br />
                      Greater Seattle &bull; Bellevue &bull; Mercer Island, WA
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <Phone size={18} style={{ color: 'var(--color-terracotta)', flexShrink: 0, marginTop: '2px' }} />
                    <div style={{ fontSize: '0.9rem', color: '#333' }}>
                      <a href="tel:2063955677" style={{ color: '#000', textDecoration: 'none', fontWeight: 600 }}>206.395.5677</a>
                      <div style={{ fontSize: '0.75rem', color: '#777' }}>Direct Client Line</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <Mail size={18} style={{ color: 'var(--color-terracotta)', flexShrink: 0, marginTop: '2px' }} />
                    <div style={{ fontSize: '0.9rem', color: '#333' }}>
                      <a href="mailto:info@seattlestagedtosell.com" style={{ color: '#000', textDecoration: 'none' }}>info@seattlestagedtosell.com</a>
                      <div style={{ fontSize: '0.75rem', color: '#777' }}>Proposal Submissions &amp; Media</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <Clock size={18} style={{ color: 'var(--color-terracotta)', flexShrink: 0, marginTop: '2px' }} />
                    <div style={{ fontSize: '0.9rem', color: '#333' }}>
                      Monday &ndash; Friday: 8:30 AM &ndash; 5:30 PM<br />
                      <span style={{ fontSize: '0.75rem', color: '#777' }}>Weekend staging installs coordinated by appointment</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Guarantees Box */}
              <div style={{ border: '1px solid var(--color-gray-light)', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <ShieldCheck size={20} style={{ color: 'var(--color-terracotta)' }} />
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 600 }}>
                    White-Glove Insurance &amp; Bonding
                  </span>
                </div>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: '#555', lineHeight: 1.6, margin: 0 }}>
                  We carry comprehensive commercial general liability coverage, fully protecting multi-million dollar luxury residences throughout move-in, installation, and de-staging.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
