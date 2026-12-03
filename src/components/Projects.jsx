import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { SectionLabel, BrowserMockup, StitchBadge } from './Common';
import { PROJECTS } from '../utils/data';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'featured', label: 'Featured' },
  { id: 'web', label: 'Web & Product' },
  { id: 'desktop', label: 'Desktop' },
];

const laneOf = (project) => project.lane || 'web';

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, amount: 0.12 }}
      className="group"
    >
      <div className="bg-sand-card border border-sand-border rounded-2xl overflow-hidden transition-[transform,box-shadow,border-color] duration-300 hover:border-bronze hover:-translate-y-1.5 hover:shadow-xl flex flex-col h-full shadow-sm">
        
        {/* Preview Header & Mockup */}
        <div className="p-4 md:p-6 pb-0 bg-sand-medium/40">
          <BrowserMockup title={project.id.toUpperCase()} className="aspect-[16/10] bg-sand-medium overflow-hidden relative shadow-sm">
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-dark/20 via-transparent to-transparent opacity-40 z-10 pointer-events-none" />
            
            {project.image ? (
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover object-top z-0 transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  e.target.style.display = 'none';
                  const fallback = e.target.parentElement.querySelector('.image-fallback');
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
            ) : null}

            {/* Fallback */}
            <div 
              className="image-fallback absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-sand-medium"
              style={{ display: project.image ? 'none' : 'flex' }}
            >
              <span className="font-mono text-bronze text-2xl mb-2">⚡</span>
              <span className="font-mono text-xs text-espresso-dark font-bold uppercase tracking-widest">
                {project.title}
              </span>
              <span className="font-mono text-[9px] text-espresso-muted mt-1">
                {project.subtitle}
              </span>
            </div>

            </BrowserMockup>
        </div>
        
        {/* Project Details */}
        <div className="p-4 sm:p-6 md:p-8 flex-1 flex flex-col justify-between bg-sand-card">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 mb-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-bronze font-bold leading-tight">
                  {project.category}
                </span>
                {project.featured && (
                  <span className="shrink-0 px-2 py-0.5 rounded bg-espresso-dark text-sand-badge font-mono text-[8px] font-bold uppercase tracking-widest">
                    Featured
                  </span>
                )}
              </div>
              <span className="text-[9px] font-mono text-espresso-muted font-semibold shrink-0">
                {project.period || `PROJ_${String(index + 1).padStart(2, '0')}`}
              </span>
            </div>

            <h3 className="text-espresso-dark text-lg sm:text-xl md:text-2xl font-mono font-bold mb-2 group-hover:text-bronze transition-colors leading-tight">
              {project.title}
            </h3>

            <p className="text-espresso-body text-xs md:text-sm leading-relaxed mb-4 font-sans">
              {project.description}
            </p>

            {/* Metrics Chips */}
            {project.metrics && (
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.metrics.map((metric, mIdx) => (
                  <div key={mIdx} className="px-2.5 py-1 rounded bg-sand-medium/60 border border-sand-border text-[9px] font-mono text-espresso-body flex items-center gap-1.5 font-medium">
                    <span className="text-bronze font-bold">✓</span>
                    <span>{metric}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Tech Badges */}
            <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-4">
              {project.tech.map((t) => (
                <span key={t} className="px-1.5 sm:px-2 py-0.5 rounded border border-sand-border text-[9px] font-mono uppercase text-espresso-body bg-sand-medium font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>
          
          {/* Action Links */}
          <div className="flex items-center justify-between pt-3 border-t border-sand-border">
            <div className="flex items-center gap-4">
              {project.demoLink ? (
                <a 
                  href={project.demoLink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-espresso-dark hover:text-bronze font-bold flex items-center gap-1.5 transition-colors"
                >
                  <span>Live Demo</span>
                  <span>↗</span>
                </a>
              ) : (
                <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-espresso-muted flex items-center gap-1">
                  <span className="text-bronze">◈</span>
                  <span>
                    {project.statusLabel || 'A private build'}
                  </span>
                </span>
              )}
            </div>

            {project.githubLink && (
              <a 
                href={project.githubLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-espresso-body hover:text-espresso-dark font-semibold transition-colors flex items-center gap-1"
              >
                <span>Source</span>
                <span>→</span>
              </a>
            )}
          </div>

        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const visible = useMemo(() => {
    return PROJECTS.map((project, index) => ({ project, index })).filter(({ project }) => {
      if (filter === 'featured') return project.featured;
      if (filter === 'all') return true;
      return laneOf(project) === filter;
    });
  }, [filter]);

  return (
    <section id="projects" className="section-container relative bg-sand-light">
      <SectionLabel text="SELECTED WORK // 05" className="mb-8" />
      
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-8">
        <div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-6xl text-espresso-dark leading-tight">
            WORK THAT <span className="text-bronze">STAYED</span><br/>
            WITH ME
          </h2>
          <p className="text-espresso-body text-xs sm:text-sm md:text-base font-sans mt-3 max-w-xl font-medium">
            Video homes, a park kiosk, catalogs, and the systems a team opens every morning. I stay until it feels right for the person using it.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <StitchBadge variant="cyan">{String(PROJECTS.length).padStart(2, '0')} SHIPPED WITH CARE</StitchBadge>
          <StitchBadge variant="dashed">MADE TO LAST</StitchBadge>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-10">
        {FILTERS.map((item) => {
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`px-4 py-2 rounded-lg text-[10px] sm:text-xs font-mono uppercase tracking-widest transition-all duration-300 ${
                active
                  ? 'bg-espresso-dark text-white font-bold shadow-md'
                  : 'bg-sand-card text-espresso-body border border-sand-border hover:border-bronze font-semibold'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {visible.map(({ project, index }) => (
          <ProjectCard key={project.id || index} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
