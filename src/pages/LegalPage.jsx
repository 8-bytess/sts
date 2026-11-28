import React from 'react';
import { Link } from 'react-router-dom';

export default function LegalPage({ title, content }) {
  return (
    <div style={{ backgroundColor: 'var(--color-white)', paddingTop: 'clamp(6rem, 10vw, 8.5rem)', minHeight: '100vh' }}>
      <section style={{ padding: 'clamp(2.5rem, 5vw, 4rem) 0', borderBottom: '1px solid var(--color-gray-light)', backgroundColor: 'var(--color-parchment-light)' }}>
        <div className="container-editorial">
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--color-black)', margin: 0 }}>
            {title}
          </h1>
        </div>
      </section>

      <section style={{ padding: '4rem 0' }}>
        <div className="container-editorial" style={{ maxWidth: '800px', lineHeight: 1.8, color: '#444' }}>
          <p style={{ marginBottom: '1.5rem' }}>
            <strong>Seattle Staged To Sell &amp; Design LLC</strong> complies with all applicable privacy laws and professional standards. All project inquiries, architectural floor plans, and seller contact details are maintained with strict commercial confidentiality.
          </p>
          <p style={{ marginBottom: '1.5rem' }}>
            We do not sell, rent, or distribute personal information to external third parties. All photography presented across this website represents genuine staging installations executed by Seattle Staged To Sell &amp; Design LLC.
          </p>
          <p style={{ marginBottom: '2rem' }}>
            For questions regarding our privacy practices or terms of service, please contact our Seattle office at <a href="mailto:info@seattlestagedtosell.com" style={{ color: 'var(--color-terracotta)' }}>info@seattlestagedtosell.com</a> or call 206.395.5677.
          </p>
          <Link to="/" className="btn-editorial">
            Return to Homepage
          </Link>
        </div>
      </section>
    </div>
  );
}
