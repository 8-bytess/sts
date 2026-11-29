import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search, Calendar, User, Clock, ChevronRight } from 'lucide-react';
import { blogPosts, blogCategories } from '../data/blogPosts';

export default function DesignBlog() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeArticle, setActiveArticle] = useState(null);

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCat = selectedCategory === "All" || post.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = searchQuery === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div style={{ backgroundColor: 'var(--color-white)', paddingTop: 'clamp(6rem, 10vw, 8.5rem)', minHeight: '100vh' }}>
      
      {/* Editorial Title */}
      <section style={{ padding: 'clamp(2.5rem, 5vw, 4.5rem) 0', borderBottom: '1px solid var(--color-gray-light)', backgroundColor: 'var(--color-parchment-light)' }}>
        <div className="container-wide">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-terracotta)', display: 'block', marginBottom: '0.5rem' }}>
            Architectural Journal &bull; Editorial Insights
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 6vw, 4rem)', color: 'var(--color-black)', margin: 0, lineHeight: 1.1, overflowWrap: 'break-word', wordBreak: 'break-word' }}>
            Design Blog
          </h1>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: 'var(--color-gray-mid)', maxWidth: '640px', marginTop: '0.75rem', lineHeight: 1.6 }}>
            Read about our latest staging projects, architectural design principles, and strategic real estate advice from Shirin Sarikhani and our team.
          </p>
        </div>
      </section>

      {/* Category Tabs & Instant Search Bar */}
      <div style={{ position: 'sticky', top: '70px', zIndex: 30, backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', borderBottom: '1px solid var(--color-gray-light)', padding: '1rem 0' }}>
        <div className="container-wide" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          
          {/* Categories */}
          <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', whiteSpace: 'nowrap', scrollbarWidth: 'none' }}>
            {blogCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '0.45rem 1rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  border: '1px solid',
                  borderColor: selectedCategory === cat ? 'var(--color-black)' : 'var(--color-gray-light)',
                  backgroundColor: selectedCategory === cat ? 'var(--color-black)' : 'transparent',
                  color: selectedCategory === cat ? 'var(--color-white)' : 'var(--color-black)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div style={{ position: 'relative', minWidth: '260px' }}>
            <input
              type="text"
              placeholder="Search design articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.5rem 1rem 0.5rem 2.25rem',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.8125rem',
                border: '1px solid var(--color-gray-light)',
                backgroundColor: 'var(--color-white)',
                outline: 'none'
              }}
            />
            <Search size={15} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#888' }} />
          </div>

        </div>
      </div>

      {/* Articles Grid */}
      <section style={{ padding: 'clamp(2.5rem, 5vw, 4.5rem) 0' }}>
        <div className="container-wide">
          {filteredPosts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', color: '#888' }}>
                No articles found matching your criteria.
              </p>
              <button
                onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
                className="btn-editorial-outline"
                style={{ marginTop: '1rem' }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: 'clamp(1.5rem, 3vw, 2.5rem)'
              }}
            >
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  onClick={() => setActiveArticle(post)}
                  style={{
                    border: '1px solid var(--color-gray-light)',
                    backgroundColor: 'var(--color-white)',
                    display: 'flex',
                    flexDirection: 'column',
                    cursor: 'pointer'
                  }}
                  className="group"
                >
                  <div
                    className="img-reveal-wrapper"
                    style={{
                      aspectRatio: '16 / 10',
                      overflow: 'hidden',
                      backgroundColor: '#111',
                      position: 'relative'
                    }}
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        top: '1rem',
                        left: '1rem',
                        backgroundColor: 'rgba(0,0,0,0.75)',
                        backdropFilter: 'blur(4px)',
                        color: 'var(--color-white)',
                        padding: '0.25rem 0.65rem',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.625rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase'
                      }}
                    >
                      {post.category}
                    </div>
                  </div>

                  <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flexGrow: 1 }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#888', marginBottom: '0.75rem' }}>
                        <span>{post.date}</span>
                        <span>&bull;</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: 'var(--color-black)', margin: '0 0 0.75rem', lineHeight: 1.3 }}>
                        {post.title}
                      </h2>

                      <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: '#555', lineHeight: 1.6, margin: 0 }}>
                        {post.excerpt}
                      </p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--color-gray-light)' }}>
                      <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: '#777' }}>
                        By {post.author}
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-terracotta)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        Read Article <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Article Modal Reader */}
      {activeArticle && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
          }}
          onClick={() => setActiveArticle(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: 'var(--color-white)',
              maxWidth: '850px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              border: '1px solid #333'
            }}
          >
            <div style={{ position: 'relative' }}>
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                style={{ width: '100%', maxHeight: '440px', objectFit: 'cover', display: 'block' }}
              />
              <button
                onClick={() => setActiveArticle(null)}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  backgroundColor: 'var(--color-black)',
                  color: '#fff',
                  border: 'none',
                  width: '36px',
                  height: '36px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                &times;
              </button>
            </div>

            <div style={{ padding: 'clamp(1.5rem, 4vw, 3rem)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-terracotta)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                <span>{activeArticle.category}</span>
                <span>&bull;</span>
                <span>{activeArticle.date}</span>
                <span>&bull;</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: 'var(--color-black)', marginBottom: '1.5rem', lineHeight: 1.2 }}>
                {activeArticle.title}
              </h1>

              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '1.05rem', color: '#333', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
                {activeArticle.content}
              </div>

              <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-gray-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#777' }}>
                  Author: {activeArticle.author}
                </span>
                <Link to="/freeconsultation" className="btn-editorial-terracotta" onClick={() => setActiveArticle(null)}>
                  Discuss Your Project <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
