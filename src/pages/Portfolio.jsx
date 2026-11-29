import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Filter, X, Maximize2 } from 'lucide-react';
import { projects } from '../data/projects';

const categories = ["All", "Living Room", "Dining Room", "Bedroom", "Grand Spaces", "Workspaces"];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <div style={{ backgroundColor: 'var(--color-white)', paddingTop: 'clamp(6rem, 10vw, 8.5rem)', minHeight: '100vh' }}>
      
      {/* Editorial Title Banner */}
      <section style={{ padding: 'clamp(2rem, 4vw, 3.5rem) 0', borderBottom: '1px solid var(--color-gray-light)', backgroundColor: 'var(--color-parchment-light)' }}>
        <div className="container-wide">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--color-terracotta)', display: 'block', marginBottom: '0.5rem' }}>
            Curated Works &bull; 2011 &ndash; 2025
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 6.5vw, 4rem)', color: 'var(--color-black)', margin: 0, lineHeight: 1.1, overflowWrap: 'break-word', wordBreak: 'break-word' }}>
            Staging Portfolio
          </h1>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: 'var(--color-gray-mid)', maxWidth: '580px', marginTop: '0.75rem', lineHeight: 1.6 }}>
            Explore our curated residential transformations across Seattle, Mercer Island, Bellevue, and Lake Washington. Every space is tailored to its architectural character.
          </p>
        </div>
      </section>

      {/* Filter Tabs Bar */}
      <div style={{ position: 'sticky', top: '70px', zIndex: 30, backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', borderBottom: '1px solid var(--color-gray-light)', padding: '1rem 0' }}>
        <div className="container-wide" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', overflowX: 'auto' }}>
          <div style={{ display: 'flex', gap: '0.5rem', whiteSpace: 'nowrap' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '0.5rem 1.15rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  border: '1px solid',
                  borderColor: activeCategory === cat ? 'var(--color-black)' : 'var(--color-gray-light)',
                  backgroundColor: activeCategory === cat ? 'var(--color-black)' : 'transparent',
                  color: activeCategory === cat ? 'var(--color-white)' : 'var(--color-black)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-gray-mid)', whiteSpace: 'nowrap' }}>
            Showing {filteredProjects.length} Architectural Spaces
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <section style={{ padding: 'clamp(2rem, 5vw, 4rem) 0' }}>
        <div className="container-wide">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: '2.5rem'
            }}
          >
            {filteredProjects.map((project, idx) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                style={{
                  border: '1px solid var(--color-gray-light)',
                  backgroundColor: 'var(--color-white)',
                  display: 'flex',
                  flexDirection: 'column',
                  cursor: 'pointer',
                  position: 'relative'
                }}
                className="group"
              >
                {/* Image Container with Zoom & Prominent Height */}
                <div
                  className="img-reveal-wrapper"
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: 'clamp(250px, 42vh, 440px)',
                    overflow: 'hidden',
                    backgroundColor: '#111'
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      left: '1rem',
                      backgroundColor: 'rgba(0,0,0,0.7)',
                      backdropFilter: 'blur(4px)',
                      color: '#fff',
                      padding: '0.3rem 0.65rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.625rem',
                      letterSpacing: '0.1em'
                    }}
                  >
                    0{idx + 1} &bull; {project.year}
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      backgroundColor: 'rgba(0,0,0,0.7)',
                      color: '#fff',
                      width: '32px',
                      height: '32px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Maximize2 size={14} />
                  </div>
                </div>

                {/* Details */}
                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flexGrow: 1 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-terracotta)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                        {project.category}
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#888' }}>
                        {project.area}
                      </span>
                    </div>

                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: 'var(--color-black)', margin: '0 0 0.5rem' }}>
                      {project.title}
                    </h3>
                    <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', color: '#666', marginBottom: '1rem' }}>
                      {project.location}
                    </div>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: '#555', lineHeight: 1.5, margin: 0 }}>
                      {project.description}
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--color-gray-light)' }}>
                    <div style={{ display: 'flex', gap: '0.35rem' }}>
                      {project.palette.map((c, i) => (
                        <span key={i} style={{ width: '10px', height: '10px', backgroundColor: c, border: '1px solid #ccc' }} />
                      ))}
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-terracotta)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      Inspect Space <ArrowUpRight size={12} />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedProject && (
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
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: 'var(--color-white)',
              maxWidth: '900px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              border: '1px solid #333',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <div style={{ position: 'relative' }}>
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                style={{ width: '100%', maxHeight: '550px', objectFit: 'cover', display: 'block' }}
              />
              <button
                onClick={() => setSelectedProject(null)}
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
                <X size={20} />
              </button>
            </div>

            <div style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-terracotta)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                  {selectedProject.category} &bull; {selectedProject.location}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#666' }}>
                  {selectedProject.area} &bull; Completed {selectedProject.year}
                </span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '1rem' }}>
                {selectedProject.title}
              </h2>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: '#444', lineHeight: 1.7, marginBottom: '2rem' }}>
                {selectedProject.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1.5rem', borderTop: '1px solid var(--color-gray-light)', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: '#777' }}>ARCHITECTURAL PALETTE:</span>
                  {selectedProject.palette.map((c, i) => (
                    <span key={i} style={{ width: '16px', height: '16px', backgroundColor: c, border: '1px solid #bbb' }} />
                  ))}
                </div>
                <Link to="/freeconsultation" className="btn-editorial-terracotta" onClick={() => setSelectedProject(null)}>
                  Inquire for Your Property <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
