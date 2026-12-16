import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../types';
import { PORTFOLIO_PROJECTS } from './GalleryTunnel';

interface ProjectsSectionProps {
  language: 'pt' | 'en';
  onSelectProject?: (slug: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ 
  language,
  onSelectProject,
}) => {
  const handleProjectClick = (project: ProjectItem) => {
    if (project.hasCaseStudy && project.slug && onSelectProject) {
      onSelectProject(project.slug);
    } else if (project.link) {
      window.open(project.link, '_blank');
    }
  };

  return (
    <section 
      id="portfolio-grid-section" 
      className="relative w-full bg-[#050505] text-white py-24 px-6 md:px-12 xl:px-16 border-t border-neutral-900 selection:bg-white selection:text-black overflow-hidden"
    >
      <div className="max-w-[1720px] mx-auto flex flex-col gap-16 relative z-10">
        
        {/* Section Header with 3D "MY WORK" Lettering */}
        <div className="flex items-center justify-start border-b border-neutral-800 pb-10">
          <div className="relative flex items-center">
            <h2 className="sr-only">
              {language === 'pt' ? 'My Work — Trabalhos Selecionados & Design de Produto' : 'My Work — Selected Works & Product Design'}
            </h2>
            {/* Subtle ambient backlight so glossy black 3D silhouette separates cleanly across all themes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-full opacity-20 blur-2xl"
              style={{
                background: 'radial-gradient(ellipse at center, var(--text-primary, #ffffff) 0%, transparent 70%)',
              }}
            />
            <picture className="relative z-10 block">
              <source srcSet="/my-work-3d-lettering.webp" type="image/webp" />
              <img
                src="/my-work-3d-lettering.png"
                alt="MY WORK"
                className="w-[260px] sm:w-[360px] md:w-[440px] lg:w-[500px] h-auto object-contain select-none"
                draggable={false}
              />
            </picture>
          </div>
        </div>

        {/* Projects Grid: Pure Minimalist Visuals (Only Image + Title Underneath) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <AnimatePresence mode="popLayout">
            {PORTFOLIO_PROJECTS.map((project, idx) => {
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  onClick={() => handleProjectClick(project)}
                  className="group flex flex-col gap-4 cursor-pointer"
                >
                  {/* 1. Project Cover (Video or Image) */}
                  <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800/80 group-hover:border-neutral-500 transition-all duration-500 shadow-lg group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
                    {project.video ? (
                      <video
                        ref={(el) => {
                          if (el) el.playbackRate = project.videoPlaybackRate ?? 1;
                        }}
                        src={project.video}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        onLoadedMetadata={(e) => {
                          e.currentTarget.playbackRate = project.videoPlaybackRate ?? 1;
                        }}
                        onPlay={(e) => {
                          e.currentTarget.playbackRate = project.videoPlaybackRate ?? 1;
                        }}
                        aria-label={project.title}
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : project.image ? (
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900">
                        <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-400 mb-2">
                          {project.year} · {project.category}
                        </span>
                        <span className="font-sans font-bold text-2xl sm:text-3xl tracking-tight text-white">
                          {project.title}
                        </span>
                        <span className="text-xs text-neutral-400 mt-2 max-w-xs">
                          {project.subtitle}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* 2. Underneath: Project Name */}
                  <div className="flex items-center justify-between px-1">
                    <h3 className="font-sans font-bold text-xl sm:text-2xl uppercase tracking-tight text-white group-hover:text-neutral-300 transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="w-5 h-5 text-neutral-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Bottom Minimalist Status / Next Section Navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 border-t border-neutral-800 pt-8 text-xs font-mono text-neutral-500 uppercase tracking-widest">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-neutral-300">
              {language === 'pt' ? 'Nipon Spa, SUE Mobile App, Plataforma de Helpdesk e novos projetos' : 'Nipon Spa, SUE Mobile App, Helpdesk Platform & live platforms'}
            </span>
          </div>

          <a 
            href="#sobre" 
            className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
          >
            <span>{language === 'pt' ? 'Avançar para Sobre Mim' : 'Proceed to About'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};
