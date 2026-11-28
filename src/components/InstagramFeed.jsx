import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const InstagramIcon = ({ size = 16, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const instagramPhotos = [
  {
    id: 1,
    image: "/assets/images/bb-plugin/cache/Web01-800x533-landscape-93100700e7ec5f101c31f7e73b96d85f-.jpg",
    caption: "Art Deco grandeur meets modern editorial restraint in Queen Anne."
  },
  {
    id: 2,
    image: "/assets/images/bb-plugin/cache/MLS_02-800x533-landscape-edc09ab949ea7ca8164c2aafcb352970-.jpg",
    caption: "Mercer Island waterfront living room ready for sunset showings."
  },
  {
    id: 3,
    image: "/assets/images/bb-plugin/cache/Web_13-2-800x533-landscape-9a72c8176fabf058be41f9032c0ef08d-.jpg",
    caption: "Sculptural lighting and organic wood textures in Matthew's Beach."
  },
  {
    id: 4,
    image: "/assets/images/bb-plugin/cache/3a-800x534-landscape-16a364c152c94ba324967bcee6c535d4-.jpg",
    caption: "Japanese-influenced mid-century warmth and tailored craftsmanship."
  },
  {
    id: 5,
    image: "/assets/images/bb-plugin/cache/08-800x534-landscape-d417401018f8631385d98302b39b684e-.jpg",
    caption: "Serene primary suite staging calibrated for buyer serenity."
  },
  {
    id: 6,
    image: "/assets/images/bb-plugin/cache/Web_34-800x533-landscape-67a46d4ec1cfae49da04e937a6daeddc-.jpg",
    caption: "Transitional luxury framing panoramic Lake Washington views."
  }
];

export default function InstagramFeed() {
  return (
    <section style={{ backgroundColor: 'var(--color-parchment)', padding: 'clamp(3rem, 6vw, 6rem) 0', borderTop: '1px solid var(--color-gray-light)', borderBottom: '1px solid var(--color-gray-light)' }}>
      <div className="container-wide">
        
        {/* Header */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '2.5rem', gap: '1rem' }}>
          <div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-terracotta)', display: 'block', marginBottom: '0.5rem' }}>
              Live Studio Journal &bull; @seattlestagedtosell
            </span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', margin: 0 }}>
              On-Site Installations &amp; Behind the Scenes
            </h3>
          </div>

          <a
            href="https://instagram.com/seattlestagedtosell"
            target="_blank"
            rel="noreferrer"
            className="btn-editorial-outline"
            style={{ backgroundColor: 'var(--color-white)' }}
          >
            <InstagramIcon size={15} />
            Follow Instagram
            <ArrowUpRight size={13} />
          </a>
        </div>

        {/* 6-Photo Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1rem'
          }}
        >
          {instagramPhotos.map((item) => (
            <a
              key={item.id}
              href="https://instagram.com/seattlestagedtosell"
              target="_blank"
              rel="noreferrer"
              className="img-reveal-wrapper"
              style={{
                position: 'relative',
                aspectRatio: '1 / 1',
                overflow: 'hidden',
                border: '1px solid #e0dacf',
                display: 'block',
                textDecoration: 'none'
              }}
            >
              <img
                src={item.image}
                alt={item.caption}
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: 'rgba(0, 0, 0, 0.65)',
                  color: '#fff',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '1.25rem',
                  opacity: 0,
                  transition: 'opacity 0.3s ease'
                }}
                className="insta-overlay"
              >
                <style>{`
                  .img-reveal-wrapper:hover .insta-overlay { opacity: 1 !important; }
                `}</style>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', lineHeight: 1.4, margin: 0 }}>
                  {item.caption}
                </p>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: 'var(--color-terracotta)', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  View on Instagram <ArrowUpRight size={10} />
                </span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
