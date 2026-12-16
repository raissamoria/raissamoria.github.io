/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Monitor,
  Tablet,
  Smartphone,
  Image as ImageIcon,
  Globe,
  Code2,
  Search,
  BarChart3,
  MousePointerClick,
  ShieldCheck,
  Compass,
  Layers,
  MapPin,
  Play,
  Pause,
} from 'lucide-react';
import { Language } from '../types';
import { EditorialProjectLayout } from './editorial/EditorialProjectLayout';
import kiberHeroVideo from '../../kiber/mobile_comprimido.mp4';

interface KiberSurfProjectProps {
  language: Language;
  onToggleLanguage?: (lang: Language) => void;
  onBack: () => void;
  onNextProject?: () => void;
  onPrevProject?: () => void;
}

type PhaseId = 'discovery' | 'structure' | 'visual-design' | 'solution';
type ServiceCategory = 'all' | 'lessons' | 'rental' | 'experiences';

export const KiberSurfProject: React.FC<KiberSurfProjectProps> = ({
  language,
  onToggleLanguage,
  onBack,
  onNextProject,
  onPrevProject,
}) => {
  const isPt = language === 'pt';
  const prefersReducedMotion = useReducedMotion();
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const [isHeroVideoPlaying, setIsHeroVideoPlaying] = useState<boolean>(() => !prefersReducedMotion);
  const [activePhase, setActivePhase] = useState<PhaseId>('discovery');
  const [selectedServiceCategory, setSelectedServiceCategory] = useState<ServiceCategory>('all');
  const [componentFilter, setComponentFilter] = useState<'all' | 'packs' | 'rental'>('all');

  const toggleHeroVideoPlay = () => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsHeroVideoPlaying(true);
    } else {
      vid.pause();
      setIsHeroVideoPlaying(false);
    }
  };

  const phases: { id: PhaseId; num: string; label: string }[] = [
    { id: 'discovery', num: '01', label: isPt ? 'Descoberta & Desafio' : 'Discovery & Challenge' },
    { id: 'structure', num: '02', label: isPt ? 'Estrutura & Experiência' : 'Structure & Experience' },
    { id: 'visual-design', num: '03', label: isPt ? 'Design Visual & UI' : 'Visual Design & UI' },
    { id: 'solution', num: '04', label: isPt ? 'Solução Final & Implementação' : 'Final Solution & Implementation' },
  ];

  const scrollToPhase = (id: PhaseId) => {
    setActivePhase(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const improvementAreas = isPt
    ? [
        'Hierarquia de informação e organização de conteúdos.',
        'Navegação e descoberta dos serviços.',
        'Consistência visual e expressão da marca.',
        'Experiência responsiva em todos os dispositivos.',
        'Percursos mais claros para marcação e contacto.',
        'Comunicação adaptada a público local e internacional.',
      ]
    : [
        'Information hierarchy and content organisation.',
        'Navigation and service discoverability.',
        'Visual consistency and brand expression.',
        'Responsive experience across devices.',
        'Clearer pathways to booking and contact.',
        'Communication with local and international audiences.',
      ];

  const architectureGroups = isPt
    ? [
        {
          area: 'Início & Posicionamento',
          items: ['Apresentação da escola (Matosinhos)', 'Acesso direto a packs de aulas', 'Alternância bilingue PT / EN'],
        },
        {
          area: 'Aulas de Surf & Packs',
          items: ['Aulas de iniciação e evolução', 'Packs de múltiplas sessões', 'Acompanhamento individual ou grupo'],
        },
        {
          area: 'Aluguer de Equipamento',
          items: ['Pranchas de surf', 'Fatos de surf', 'Aluguer flexível por sessão'],
        },
        {
          area: 'Experiências & Contacto',
          items: ['Experiências de grupo e eventos', 'Sobre a escola e localização', 'Reserva direta e WhatsApp'],
        },
      ]
    : [
        {
          area: 'Home & First Impression',
          items: ['Brand positioning (Matosinhos)', 'Primary packs shortcut', 'Bilingual PT / EN entry'],
        },
        {
          area: 'Surf Lessons & Packs',
          items: ['Beginner & intermediate classes', 'Multi-session lesson packs', 'Private & small-group coaching'],
        },
        {
          area: 'Equipment Rental',
          items: ['Surfboard rentals', 'Wetsuit selection', 'Flexible session durations'],
        },
        {
          area: 'Experiences & Contact',
          items: ['Group & school experiences', 'School story & location', 'Direct booking & WhatsApp'],
        },
      ];

  const sampleServices: {
    id: string;
    category: Exclude<ServiceCategory, 'all'>;
    title: string;
    summary: string;
    tag: string;
  }[] = isPt
    ? [
        {
          id: 'packs',
          category: 'lessons',
          title: 'Packs de Aulas de Surf',
          summary: 'Opções estruturadas em várias sessões para aprendizagem progressiva em Matosinhos.',
          tag: 'Aulas',
        },
        {
          id: 'private',
          category: 'lessons',
          title: 'Aulas Individuais & Duo',
          summary: 'Acompanhamento dedicado adaptado ao nível, confiança e condições do mar.',
          tag: 'Aulas',
        },
        {
          id: 'rental',
          category: 'rental',
          title: 'Aluguer de Prancha & Fato',
          summary: 'Acesso prático a equipamento junto à praia para surfistas autónomos.',
          tag: 'Aluguer',
        },
        {
          id: 'groups',
          category: 'experiences',
          title: 'Sessões para Grupos',
          summary: 'Experiências organizadas na praia para grupos, escolas e equipas.',
          tag: 'Experiências',
        },
      ]
    : [
        {
          id: 'packs',
          category: 'lessons',
          title: 'Surf Lesson Packs',
          summary: 'Structured multi-class options tailored for progressive learning in Matosinhos.',
          tag: 'Lessons',
        },
        {
          id: 'private',
          category: 'lessons',
          title: 'Individual & Duo Coaching',
          summary: 'Focused instructor guidance adapted to personal comfort and wave conditions.',
          tag: 'Lessons',
        },
        {
          id: 'rental',
          category: 'rental',
          title: 'Board & Wetsuit Rental',
          summary: 'Accessible surf gear selection directly at the beach for independent surfers.',
          tag: 'Rental',
        },
        {
          id: 'groups',
          category: 'experiences',
          title: 'Group & Team Surf Sessions',
          summary: 'Shared coastal experiences organised for visiting groups, schools and teams.',
          tag: 'Experiences',
        },
      ];

  const filteredServices =
    selectedServiceCategory === 'all'
      ? sampleServices
      : sampleServices.filter((s) => s.category === selectedServiceCategory);

  const journeySteps = isPt
    ? [
        { step: '01', title: 'Descobrir', note: 'Conhecer a escola e o ambiente em Matosinhos' },
        { step: '02', title: 'Explorar Serviços', note: 'Navegar entre aulas, packs ou aluguer' },
        { step: '03', title: 'Escolher uma Experiência', note: 'Comparar formatos com clareza' },
        { step: '04', title: 'Contactar ou Reservar', note: 'Ação direta sem passos desnecessários' },
      ]
    : [
        { step: '01', title: 'Discover', note: 'Understand the school and coastal setting' },
        { step: '02', title: 'Explore Services', note: 'Filter lessons, packs or rentals' },
        { step: '03', title: 'Choose an Experience', note: 'Compare formats and details clearly' },
        { step: '04', title: 'Contact or Book', note: 'Direct action without friction' },
      ];

  const paletteSlots = isPt
    ? [
        {
          name: 'Laranja Energético (Acento)',
          role: 'Botões principais, destaques direcionais e energia da marca',
          hexPlaceholder: 'HEX: #______ (a adicionar)',
          swatchStyle: { backgroundColor: '#F97316' },
        },
        {
          name: 'Base Clara & Neutra',
          role: 'Fundo editorial luminoso e espaço negativo entre secções',
          hexPlaceholder: 'HEX: #______ (a adicionar)',
          swatchStyle: { backgroundColor: '#FAF9F6' },
        },
        {
          name: 'Texto Principal Escuro',
          role: 'Títulos, leitura confortável e contraste estrutural',
          hexPlaceholder: 'HEX: #______ (a adicionar)',
          swatchStyle: { backgroundColor: '#18181B' },
        },
        {
          name: 'Tons Neutros de Apoio',
          role: 'Superfícies de cartões, legendas secundárias e divisórias subtis',
          hexPlaceholder: 'HEX: #______ (a adicionar)',
          swatchStyle: { backgroundColor: '#E5E7EB' },
        },
      ]
    : [
        {
          name: 'Energetic Orange Accent',
          role: 'Primary calls to action, directional highlights & energy focus',
          hexPlaceholder: 'HEX: #______ (to be added)',
          swatchStyle: { backgroundColor: '#F97316' },
        },
        {
          name: 'Light Canvas Surface',
          role: 'Primary editorial background & generous breathing space',
          hexPlaceholder: 'HEX: #______ (to be added)',
          swatchStyle: { backgroundColor: '#FAF9F6' },
        },
        {
          name: 'Deep Ink / Charcoal',
          role: 'Primary headings, body legibility & structural contrast',
          hexPlaceholder: 'HEX: #______ (to be added)',
          swatchStyle: { backgroundColor: '#18181B' },
        },
        {
          name: 'Supporting Neutrals',
          role: 'Card surfaces, muted captions & hairline dividers',
          hexPlaceholder: 'HEX: #______ (to be added)',
          swatchStyle: { backgroundColor: '#E5E7EB' },
        },
      ];

  const technicalCards = isPt
    ? [
        {
          title: 'Desenvolvimento & Publicação',
          description: 'Desenvolvimento do website, repositório GitHub, publicação na Vercel e configuração de domínio.',
          icon: <Code2 className="w-4 h-4" />,
        },
        {
          title: 'SEO Técnico',
          description: 'Metadados de páginas, sitemap, robots.txt e estrutura bilingue para apoiar a indexação nos motores de pesquisa.',
          icon: <Globe className="w-4 h-4" />,
        },
        {
          title: 'Google Search Console',
          description: 'Verificação do website e monitorização da visibilidade e indexação nas pesquisas.',
          icon: <Search className="w-4 h-4" />,
        },
        {
          title: 'Google Analytics 4',
          description: 'Configuração de analítica para acompanhar tráfego do website e comportamento de navegação.',
          icon: <BarChart3 className="w-4 h-4" />,
        },
        {
          title: 'Rastreamento de Conversões',
          description: 'Medição de interações com o WhatsApp e botões principais de reserva.',
          icon: <MousePointerClick className="w-4 h-4" />,
        },
        {
          title: 'Privacidade & Cookies',
          description: 'Gestão de preferências de cookies e interfaces de privacidade.',
          icon: <ShieldCheck className="w-4 h-4" />,
        },
      ]
    : [
        {
          title: 'Development & Deployment',
          description: 'Website development, GitHub repository, Vercel deployment and domain configuration.',
          icon: <Code2 className="w-4 h-4" />,
        },
        {
          title: 'Technical SEO',
          description: 'Page metadata, sitemap, robots.txt and bilingual page structure to support search engine discovery.',
          icon: <Globe className="w-4 h-4" />,
        },
        {
          title: 'Google Search Console',
          description: 'Website verification and monitoring of search visibility and indexing.',
          icon: <Search className="w-4 h-4" />,
        },
        {
          title: 'Google Analytics 4',
          description: 'Analytics configuration to support the measurement of website traffic and user behaviour.',
          icon: <BarChart3 className="w-4 h-4" />,
        },
        {
          title: 'Conversion Tracking',
          description: 'Tracking interactions with WhatsApp and booking calls to action.',
          icon: <MousePointerClick className="w-4 h-4" />,
        },
        {
          title: 'Privacy & Cookies',
          description: 'Cookie preferences and privacy-related interfaces.',
          icon: <ShieldCheck className="w-4 h-4" />,
        },
      ];

  return (
    <EditorialProjectLayout
      title="Kiber Surf School"
      subtitle={
        isPt
          ? 'Redesenhar a Experiência Digital de Surf'
          : 'Redesigning the Digital Surfing Experience'
      }
      categories={
        isPt
          ? [
              'Projeto Real de Cliente',
              'Redesign de Website',
              'Arquitetura de Informação',
              'Desenvolvimento Web Responsivo',
            ]
          : [
              'Real Client Project',
              'Website Redesign',
              'Information Architecture',
              'Responsive Web Development',
            ]
      }
      heroIntro={
        isPt
          ? 'Transformar a presença digital de uma escola de surf numa experiência coesa, responsiva e orientada para a conversão.'
          : "Transforming a surf school's digital presence into a cohesive, responsive and conversion-oriented experience."
      }
      overview={{
        projectLabel: isPt ? 'Visão Geral do Projeto' : 'Project Overview',
        headline: isPt
          ? 'Matosinhos, Portugal · Website Real em Produção'
          : 'Matosinhos, Portugal · Live Client Website',
        description: isPt
          ? 'Redesign completo e desenvolvimento do novo website da Kiber Surf School, trazendo organização clara de serviços, consistência visual e navegação responsiva para visitantes locais e internacionais.'
          : 'A complete website redesign and front-end build for Kiber Surf School, bringing structure, responsive clarity and approachable surf energy to local and international visitors.',
        secondaryDescription: isPt
          ? 'Website publicado: https://www.kibersurf.com — construído como um produto digital bilingue que aproxima a identidade da escola das ações de reserva e contacto.'
          : 'Live Website: https://www.kibersurf.com — built as a bilingual digital product connecting brand expression with accessible paths to booking.',
        rolesLabel: isPt ? 'Papel & Âmbito' : 'Role & Scope',
        rolesAsList: true,
        roles: isPt
          ? [
              'UX/UI Designer & Web Developer',
              'Redesign de Website',
              'Arquitetura de Informação',
              'Design Visual',
              'Design Responsivo & Desenvolvimento',
            ]
          : [
              'UX/UI Designer & Web Developer',
              'Website Redesign',
              'Information Architecture',
              'Visual Design',
              'Responsive Design & Development',
            ],
        technologies: ['Figma', 'React', 'GitHub', 'Vercel', 'GA4', 'Search Console'],
        methodology: isPt
          ? ['Projeto Real de Cliente', 'Estrutura Bilingue (PT / EN)', 'Implementação Ponta a Ponta']
          : ['Real Client Project', 'Bilingual Structure (PT / EN)', 'End-to-End Implementation'],
        usersLabel: isPt ? 'Localização & Ano' : 'Location & Year',
        users: ['Matosinhos, Portugal', '2026'],
      }}
      language={language}
      onToggleLanguage={onToggleLanguage}
      onBack={onBack}
      onNextProject={onNextProject}
      onPrevProject={onPrevProject}
      prevProjectName={isPt ? 'Plataforma de Helpdesk' : 'Helpdesk Platform'}
      nextProjectName="Nipon Spa"
    >
      {/* =========================================================================
          HERO DEVICE MOCKUP COMPOSITION (DESKTOP + MOBILE PLACEHOLDERS)
          ========================================================================= */}
      <section className="flex flex-col gap-10">
        {/* Project Key Details Strip + Live Link */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 py-6 border-y border-neutral-200/80 text-sm">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
              {isPt ? 'Tipo de Projeto' : 'Project Type'}
            </span>
            <span className="font-semibold text-[#0F1115]">
              {isPt ? 'Projeto Real de Cliente' : 'Real Client Project'}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
              {isPt ? 'Função' : 'Role'}
            </span>
            <span className="font-semibold text-[#0F1115]">
              UX/UI Designer &amp; Web Developer
            </span>
          </div>
          <div className="flex flex-col gap-1 sm:col-span-2 lg:col-span-1">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
              {isPt ? 'Ano' : 'Year'}
            </span>
            <span className="font-semibold text-[#0F1115] tabular-nums">2026</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
              {isPt ? 'Âmbito' : 'Scope'}
            </span>
            <span className="font-medium text-neutral-700">
              {isPt ? 'Redesign, AI, UI & Desenvolvimento' : 'Redesign, IA, UI & Development'}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
              {isPt ? 'Website Publicado' : 'Live Website'}
            </span>
            <a
              href="https://www.kibersurf.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#0F1115] hover:opacity-70 transition-opacity"
            >
              <span>kibersurf.com</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Large Desktop + Mobile Mockup Showcase Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Desktop Mockup Slot — Real Video Showcase */}
          <div className="lg:col-span-9 flex flex-col gap-3">
            <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-neutral-200/80 bg-transparent group">
              <video
                ref={heroVideoRef}
                src={kiberHeroVideo}
                autoPlay={!prefersReducedMotion}
                loop
                muted
                playsInline
                preload="auto"
                onPlay={() => setIsHeroVideoPlaying(true)}
                onPause={() => setIsHeroVideoPlaying(false)}
                onClick={toggleHeroVideoPlay}
                aria-label="Kiber Surf School — mobile_comprimido.mp4"
                className="w-full h-auto block cursor-pointer"
              />
              <button
                type="button"
                onClick={toggleHeroVideoPlay}
                aria-label={
                  isHeroVideoPlaying
                    ? isPt
                      ? 'Pausar vídeo'
                      : 'Pause video'
                    : isPt
                      ? 'Reproduzir vídeo'
                      : 'Play video'
                }
                className="absolute bottom-4 right-4 bg-black/80 hover:bg-black text-white text-[11px] font-mono px-3.5 py-1.5 rounded-full flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {isHeroVideoPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>{isPt ? 'Pausar' : 'Pause'}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>{isPt ? 'Reproduzir' : 'Play'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Mockup Slot */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <div className="w-full max-w-[280px] mx-auto lg:max-w-none aspect-[9/16] rounded-3xl border border-dashed border-neutral-300 bg-[#F4F4F6] flex flex-col items-center justify-center p-6 text-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200 flex items-center justify-center text-neutral-500">
                <Smartphone className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
                {isPt ? 'Versão Mobile' : 'Mobile Version'}
              </span>
              <p className="text-xs text-neutral-600 font-light leading-relaxed">
                {isPt
                  ? 'Espaço reservado para a captura responsiva mobile.'
                  : 'Placeholder for the responsive mobile homepage capture.'}
              </p>
            </div>
          </div>
        </div>

        {/* Subtle 4-Phase Navigation System */}
        <nav
          aria-label={isPt ? 'Fases do caso de estudo' : 'Case study phases'}
          className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-neutral-200/80"
        >
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-neutral-400">
            {isPt ? 'Índice do Caso de Estudo' : 'Case Study Index'}
          </span>
          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            {phases.map((phase) => {
              const isActive = activePhase === phase.id;
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => scrollToPhase(phase.id)}
                  className={`text-xs sm:text-sm transition-colors cursor-pointer pb-1 border-b whitespace-nowrap ${
                    isActive
                      ? 'text-[#0F1115] font-semibold border-[#0F1115]'
                      : 'text-neutral-500 hover:text-[#0F1115] border-transparent'
                  }`}
                >
                  {phase.num}. {phase.label}
                </button>
              );
            })}
          </div>
        </nav>
      </section>

      {/* =========================================================================
          PHASE 01 — DISCOVERY & CHALLENGE
          ========================================================================= */}
      <section id="discovery" className="scroll-mt-24 flex flex-col gap-12">
        <div className="flex flex-col gap-4 max-w-4xl">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
            {isPt ? '01 — Descoberta & Desafio' : '01 — Discovery & Challenge'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0F1115]">
            {isPt ? 'Para além de um redesign visual' : 'Beyond a Visual Redesign'}
          </h2>
          <div className="flex flex-col gap-5 text-base sm:text-lg text-neutral-700 leading-relaxed font-light mt-2">
            <p>
              {isPt
                ? 'A Kiber Surf School é uma escola de surf sediada em Matosinhos, Portugal, que oferece aulas de surf, aluguer de equipamento e experiências para públicos locais e internacionais.'
                : 'Kiber Surf School is a surf school based in Matosinhos, Portugal, offering surf lessons, equipment rental and experiences for both local and international audiences.'}
            </p>
            <p>
              {isPt
                ? 'O desafio passou por redesenhar a sua presença digital, criando uma experiência visual mais coesa e tornando os serviços mais fáceis de descobrir, compreender e aceder.'
                : 'The challenge was to redesign its digital presence, creating a more cohesive visual experience while making its services easier to discover, understand and access.'}
            </p>
            <p>
              {isPt
                ? 'O projeto foi além da melhoria estética, focando-se na hierarquia de informação, navegação, responsividade e no percurso desde a exploração dos serviços até à marcação.'
                : 'The project went beyond visual improvements, focusing on information hierarchy, navigation, responsiveness and the journey from exploring services to booking an experience.'}
            </p>
          </div>
        </div>

        {/* Key Areas of Improvement */}
        <div className="flex flex-col gap-6 pt-2">
          <h3 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
            {isPt ? 'Principais áreas de melhoria' : 'Key areas of improvement'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 border-t border-neutral-200/80 pt-8">
            {improvementAreas.map((area, idx) => (
              <div
                key={area}
                className="flex flex-col gap-2.5 pb-6 border-b border-neutral-200/70"
              >
                <span className="text-xs font-mono text-neutral-400 tabular-nums">
                  0{idx + 1}
                </span>
                <p className="text-base sm:text-lg font-medium text-[#0F1115] leading-snug">
                  {area}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Previous Website Captures Placeholder Area */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
              {isPt ? 'Capturas do Website Anterior' : 'Previous Website Captures'}
            </h3>
            <span className="text-xs font-mono text-neutral-400">
              {isPt ? 'Imagens a adicionar posteriormente' : 'Screenshots to be added'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map((slot) => (
              <div
                key={slot}
                className="aspect-[16/10] rounded-2xl border border-dashed border-neutral-300 bg-[#F4F4F6] flex flex-col items-center justify-center p-8 text-center gap-3"
              >
                <ImageIcon className="w-6 h-6 text-neutral-400" />
                <span className="text-xs font-mono uppercase tracking-[0.18em] text-neutral-500">
                  {isPt ? `Website Anterior · Captura 0${slot}` : `Previous Website · Capture 0${slot}`}
                </span>
                <p className="text-xs text-neutral-500 font-light max-w-xs">
                  {isPt
                    ? 'Área reservada para captura de ecrã da versão anterior da Kiber Surf School.'
                    : 'Reserved frame for screenshot of the original Kiber Surf School interface.'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          PHASE 02 — STRUCTURE & EXPERIENCE
          ========================================================================= */}
      <section id="structure" className="scroll-mt-24 flex flex-col gap-14">
        <div className="flex flex-col gap-4 max-w-4xl">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
            {isPt ? '02 — Estrutura & Experiência' : '02 — Structure & Experience'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0F1115]">
            {isPt ? 'Tornar a experiência mais fácil de navegar' : 'Making the Experience Easier to Navigate'}
          </h2>
          <div className="flex flex-col gap-5 text-base sm:text-lg text-neutral-700 leading-relaxed font-light mt-2">
            <p>
              {isPt
                ? 'A arquitetura de informação do website foi reorganizada para proporcionar um acesso mais claro aos serviços da escola e à informação essencial.'
                : "The website's information architecture was reorganised to provide clearer access to the school's services and essential information."}
            </p>
            <p>
              {isPt
                ? 'A experiência foi pensada para diferentes perfis de utilizador, desde quem procura a primeira aula de surf até clientes habituais que procuram packs, aluguer de equipamento ou experiências em grupo.'
                : 'The experience was designed around different user needs, from first-time surfers exploring lessons to returning customers looking for packages, equipment rental or group experiences.'}
            </p>
          </div>
        </div>

        {/* Information Architecture Visual Map */}
        <div className="flex flex-col gap-6 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/90 p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-neutral-200 pb-4 gap-2">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.18em] text-neutral-500">
              <Layers className="w-4 h-4" />
              <span>{isPt ? 'Arquitetura de Informação' : 'Information Architecture'}</span>
            </div>
            <span className="text-xs font-mono text-neutral-400">
              {isPt ? 'kibersurf.com · Estrutura Bilingue (PT / EN)' : 'kibersurf.com · Bilingual Structure (PT / EN)'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {architectureGroups.map((group, idx) => (
              <div
                key={group.area}
                className="flex flex-col gap-4 p-5 rounded-xl bg-[#F8F8FA] border border-neutral-200/80"
              >
                <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                  <span>0{idx + 1}</span>
                  <span>{isPt ? 'ÁREA' : 'SECTION'}</span>
                </div>
                <h3 className="text-base font-bold text-[#0F1115]">{group.area}</h3>
                <ul className="flex flex-col gap-2 text-xs sm:text-sm text-neutral-600 font-light">
                  {group.items.map((item) => (
                    <li key={item} className="leading-snug">
                      · {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Service Organisation with Interactive Category Filter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1115]">
              {isPt ? 'Organização de Serviços' : 'Service Organisation'}
            </h3>
            <p className="text-base text-neutral-700 leading-relaxed font-light">
              {isPt
                ? 'Os serviços foram organizados por categorias para ajudar os utilizadores a explorar diferentes experiências sem terem de navegar por excesso de informação.'
                : 'The services were organised into categories to help users explore different experiences without having to navigate through an overwhelming amount of information.'}
            </p>
            <p className="text-base text-neutral-700 leading-relaxed font-light">
              {isPt
                ? 'Cartões de serviço e opções de filtragem apoiam uma navegação mais focada e objetiva.'
                : 'Service cards and filtering options support a more focused browsing experience.'}
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5 rounded-2xl bg-white border border-neutral-200/90 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-4">
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-neutral-500">
                {isPt ? 'Modelo de Filtragem por Categoria' : 'Category Browsing Model'}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'all', label: isPt ? 'Todos' : 'All' },
                    { id: 'lessons', label: isPt ? 'Aulas' : 'Lessons' },
                    { id: 'rental', label: isPt ? 'Aluguer' : 'Rental' },
                    { id: 'experiences', label: isPt ? 'Experiências' : 'Experiences' },
                  ] as { id: ServiceCategory; label: string }[]
                ).map((cat) => {
                  const active = selectedServiceCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedServiceCategory(cat.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'kiber-tab-active'
                          : 'bg-[#F4F4F6] text-neutral-600 hover:text-[#0F1115]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredServices.map((service) => (
                <div
                  key={service.id}
                  className="p-5 rounded-xl border border-neutral-200/90 bg-[#FBFBFC] flex flex-col gap-2"
                >
                  <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                    {service.tag}
                  </span>
                  <h4 className="text-base font-bold text-[#0F1115]">{service.title}</h4>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    {service.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* User Journey Flow Diagram */}
        <div className="flex flex-col gap-8 rounded-2xl sm:rounded-3xl bg-[#F4F5F7] border border-neutral-200/90 p-6 sm:p-10">
          <div className="flex flex-col gap-2 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.18em] text-neutral-500">
              <Compass className="w-4 h-4" />
              <span>{isPt ? 'Jornada do Utilizador' : 'User Journey'}</span>
            </div>
            <p className="text-base text-neutral-700 font-light leading-relaxed">
              {isPt
                ? 'A navegação e os botões de ação foram desenhados para apoiar este percurso, reduzindo passos desnecessários entre descobrir uma experiência e avançar para contacto. A estrutura bilingue permite ainda que visitantes portugueses e internacionais acedam ao website no idioma preferido.'
                : 'The navigation and calls to action were designed to support this journey, reducing unnecessary steps between discovering an experience and taking action. The bilingual structure also allows Portuguese and international visitors to access the website in their preferred language.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {journeySteps.map((item, idx) => (
              <div
                key={item.step}
                className="bg-white rounded-xl p-5 border border-neutral-200 flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                  <span>{item.step}</span>
                  {idx < journeySteps.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-neutral-400" />
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-lg font-bold text-[#0F1115]">{item.title}</span>
                  <span className="text-xs text-neutral-600 font-light">{item.note}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          PHASE 03 — VISUAL DESIGN & UI
          ========================================================================= */}
      <section id="visual-design" className="scroll-mt-24 flex flex-col gap-16">
        <div className="flex flex-col gap-4 max-w-4xl">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
            {isPt ? '03 — Design Visual & UI' : '03 — Visual Design & UI'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0F1115]">
            {isPt ? 'Traduzir a energia do surf para o design' : 'Translating the Energy of Surfing into Design'}
          </h2>
          <div className="flex flex-col gap-5 text-base sm:text-lg text-neutral-700 leading-relaxed font-light mt-2">
            <p>
              {isPt
                ? 'A direção visual foi desenvolvida para captar a energia, o movimento e a personalidade acessível do surf.'
                : 'The visual direction was developed to capture the energy, movement and approachable personality of surfing.'}
            </p>
            <p>
              {isPt
                ? 'Tipografia expressiva, cores marcantes, detalhes geométricos e fotografia autêntica trabalham em conjunto para criar uma experiência digital coesa e distintiva.'
                : 'Bold typography, expressive colours, geometric details and authentic photography work together to create a distinctive and cohesive digital experience.'}
            </p>
          </div>
        </div>

        {/* Typography — Fredoka & Manrope */}
        <div className="nipon-type-sheet w-full rounded-2xl sm:rounded-3xl border p-8 sm:p-12 flex flex-col gap-10">
          <div className="nipon-type-divider flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b">
            <div className="flex flex-col gap-1.5">
              <span className="nipon-type-muted font-kiber-body text-xs uppercase tracking-[0.2em] font-semibold">
                {isPt ? 'Tipografia' : 'Typography'}
              </span>
              <h3 className="nipon-type-ink font-kiber-display text-3xl sm:text-4xl font-semibold tracking-tight">
                Fredoka &amp; Manrope
              </h3>
            </div>
            <p className="nipon-type-muted font-kiber-body text-xs sm:text-sm max-w-md font-normal">
              {isPt
                ? 'Geometria arredondada e expressiva combinada com leitura limpa e equilibrada.'
                : 'Expressive rounded display geometry paired with clean, balanced editorial readability.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-6 nipon-type-divider border-b">
            <div className="lg:col-span-6 flex flex-col gap-2">
              <span className="nipon-type-ink font-kiber-display text-2xl sm:text-3xl font-semibold">
                Fredoka
              </span>
              <p className="nipon-type-muted font-kiber-body text-sm leading-relaxed">
                {isPt
                  ? 'Utilizada em títulos, botões e elementos visuais principais para expressar a personalidade energética, leve e próxima da marca.'
                  : "Used for headings, buttons and key visual elements to express the brand's playful, energetic and approachable personality."}
              </p>
            </div>
            <div className="lg:col-span-6 flex flex-col gap-2">
              <span className="nipon-type-ink font-kiber-body text-2xl sm:text-3xl font-bold">
                Manrope
              </span>
              <p className="nipon-type-muted font-kiber-body text-sm leading-relaxed">
                {isPt
                  ? 'Utilizada no corpo de texto, navegação e informação de apoio para assegurar uma leitura limpa e fluida.'
                  : 'Used for body copy, navigation and supporting information to provide a clean and readable experience.'}
              </p>
            </div>
          </div>

          {/* Typographic Composition Examples: Headings, Body Text & Labels */}
          <div className="flex flex-col">
            <div className="nipon-type-divider flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 py-7 border-b">
              <div className="flex flex-col gap-1.5">
                <span className="nipon-type-ink font-kiber-display text-4xl sm:text-6xl font-semibold leading-[1.04]">
                  {isPt ? 'Apanha a tua primeira onda em Matosinhos' : 'Catch your first wave in Matosinhos'}
                </span>
                <span className="nipon-type-muted font-kiber-body text-xs">
                  {isPt ? 'Título Principal · Fredoka' : 'Primary Headline · Fredoka'}
                </span>
              </div>
              <span className="nipon-type-muted font-kiber-body text-xs font-semibold uppercase tracking-[0.14em] shrink-0">
                Heading
              </span>
            </div>

            <div className="nipon-type-divider flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 py-6 border-b">
              <div className="flex flex-col gap-1.5">
                <span className="nipon-type-ink font-kiber-display text-2xl sm:text-3xl font-medium leading-[1.15]">
                  {isPt ? 'Aulas, Packs e Aluguer de Equipamento' : 'Lessons, Lesson Packs & Surf Equipment Rental'}
                </span>
                <span className="nipon-type-muted font-kiber-body text-xs">
                  {isPt ? 'Subtítulo de Secção · Fredoka' : 'Section Heading · Fredoka'}
                </span>
              </div>
              <span className="nipon-type-muted font-kiber-body text-xs font-semibold uppercase tracking-[0.14em] shrink-0">
                {isPt ? 'Subtítulo' : 'Subheading'}
              </span>
            </div>

            <div className="nipon-type-divider flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 py-6 border-b">
              <div className="flex flex-col gap-1.5 max-w-2xl">
                <span className="nipon-type-ink font-kiber-body text-base sm:text-lg font-normal leading-relaxed">
                  {isPt
                    ? 'Experiências de surf estruturadas e acompanhadas por treinadores certificados, adaptadas a cada idade e nível em Matosinhos.'
                    : 'Structured surf experiences guided by certified coaches, adapted to every age and skill level right on the coast.'}
                </span>
                <span className="nipon-type-muted font-kiber-body text-xs">
                  {isPt ? 'Corpo de Texto · Manrope' : 'Body Copy · Manrope'}
                </span>
              </div>
              <span className="nipon-type-muted font-kiber-body text-xs font-semibold uppercase tracking-[0.14em] shrink-0">
                Body Text
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-6">
              <div className="flex flex-col gap-1.5">
                <span className="nipon-type-ink font-kiber-body text-xs font-semibold uppercase tracking-[0.2em]">
                  {isPt ? 'PRAIA DE MATOSINHOS · PT / EN · TODOS OS NÍVEIS' : 'MATOSINHOS BEACH · PT / EN · ALL LEVELS WELCOME'}
                </span>
                <span className="nipon-type-muted font-kiber-body text-xs">
                  {isPt ? 'Etiquetas & Navegação · Manrope' : 'Interface Label & Navigation · Manrope'}
                </span>
              </div>
              <span className="nipon-type-muted font-kiber-body text-xs font-semibold uppercase tracking-[0.14em] shrink-0">
                Labels
              </span>
            </div>
          </div>
        </div>

        {/* Colour Palette (Real website structure with spaces for exact HEX codes) */}
        <div className="flex flex-col gap-6 rounded-2xl sm:rounded-3xl bg-[#F4F5F7] border border-neutral-200/90 p-6 sm:p-10">
          <div className="flex flex-col gap-2 max-w-3xl">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
              {isPt ? 'Paleta de Cores' : 'Colour Palette'}
            </span>
            <p className="text-base text-neutral-700 font-light leading-relaxed">
              {isPt
                ? 'Construída em torno da relação entre o acento laranja energético, tons neutros e cores de apoio do website. Os espaços de código HEX ficam preparados para preenchimento posterior.'
                : 'Designed around the relationship between the energetic orange accent, crisp neutral tones and supporting coastal surfaces. Exact HEX slots remain open to be filled with final website tokens.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {paletteSlots.map((color) => (
              <div
                key={color.name}
                className="bg-white rounded-2xl p-5 border border-neutral-200/90 flex flex-col gap-4"
              >
                <div
                  className="w-full h-24 rounded-xl border border-black/10 flex items-end p-3"
                  style={color.swatchStyle}
                />
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-bold text-[#0F1115]">{color.name}</span>
                  <span className="text-xs font-mono text-neutral-500">{color.hexPlaceholder}</span>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed pt-1">
                    {color.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Button Design & Visual Hierarchy + UI Components */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Button System */}
          <div className="lg:col-span-5 flex flex-col gap-6 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/90 p-6 sm:p-8">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
                {isPt ? 'Botões & Hierarquia Visual' : 'Button Design & Visual Hierarchy'}
              </span>
              <p className="text-sm text-neutral-600 font-light leading-relaxed">
                {isPt
                  ? 'O sistema de botões reflete a identidade dinâmica da Kiber Surf School enquanto estabelece uma hierarquia clara entre ações principais e secundárias.'
                  : 'Designed to reflect the dynamic identity of Kiber Surf School while establishing clear hierarchy between primary conversion actions and supporting exploration.'}
              </p>
            </div>

            <div className="flex flex-col gap-5 pt-2">
              <div className="p-5 rounded-2xl bg-[#F8F8FA] border border-neutral-200/80 flex flex-col gap-3 items-start">
                <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-500">
                  {isPt ? 'Botão Principal (Primary)' : 'Primary Button'}
                </span>
                <button
                  type="button"
                  onClick={() => window.open('https://www.kibersurf.com', '_blank', 'noopener,noreferrer')}
                  className="group kiber-btn-orange font-kiber-display inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold tracking-wide transition-colors cursor-pointer"
                >
                  <span>Ver Packs de Aulas</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
                <p className="text-xs text-neutral-500 font-light">
                  {isPt
                    ? 'Formato direcional com cantos arredondados, fundo laranja vibrante e seta que reforça movimento e progressão.'
                    : 'Distinctive rounded shape, energetic orange background and directional arrow reinforcing movement and progression.'}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#F8F8FA] border border-neutral-200/80 flex flex-col gap-3 items-start">
                <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-500">
                  {isPt ? 'Botão Secundário (Secondary)' : 'Secondary Button'}
                </span>
                <button
                  type="button"
                  onClick={() => scrollToPhase('structure')}
                  className="font-kiber-display inline-flex items-center px-6 py-3 rounded-full border border-neutral-300 bg-white/70 hover:bg-white text-[#0F1115] text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>Saber Mais</span>
                </button>
                <p className="text-xs text-neutral-500 font-light">
                  {isPt
                    ? 'Desenho mais subtil com contorno fino e fundo semitransparente para apoiar ações secundárias sem competir com o botão principal.'
                    : 'Subtle rounded outline and semi-transparent surface supporting secondary paths without competing with the primary CTA.'}
                </p>
              </div>
            </div>
          </div>

          {/* Selection of Interface Components */}
          <div className="lg:col-span-7 flex flex-col gap-6 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/90 p-6 sm:p-8">
            <div className="flex flex-col gap-1 border-b border-neutral-200 pb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
                {isPt ? 'Componentes de Interface' : 'UI Components'}
              </span>
              <span className="text-lg font-bold text-[#0F1115]">
                {isPt ? 'Elementos Base da Interface' : 'Core Interface Building Blocks'}
              </span>
            </div>

            {/* Navigation & Category Filter Specimen */}
            <div className="flex flex-col gap-3 p-4 rounded-xl bg-[#F8F8FA] border border-neutral-200/80">
              <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                {isPt ? 'Navegação & Filtros de Categoria' : 'Navigation & Category Filters'}
              </span>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-4 text-xs font-kiber-body font-semibold text-neutral-700">
                  <span>{isPt ? 'Aulas' : 'Lessons'}</span>
                  <span>{isPt ? 'Aluguer' : 'Rentals'}</span>
                  <span>{isPt ? 'Escola' : 'School'}</span>
                  <span>{isPt ? 'Contacto' : 'Contact'}</span>
                </div>
                <div className="flex items-center gap-1 bg-white p-1 rounded-full border border-neutral-200">
                  {(
                    [
                      { id: 'all', label: isPt ? 'Todos' : 'All' },
                      { id: 'packs', label: 'Packs' },
                      { id: 'rental', label: isPt ? 'Aluguer' : 'Rental' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setComponentFilter(tab.id)}
                      className={`px-3 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                        componentFilter === tab.id
                          ? 'kiber-tab-active'
                          : 'text-neutral-600 hover:text-[#0F1115]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Service Card & Form Elements Specimen */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-neutral-200 bg-[#FBFBFC] flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                    {isPt ? 'Cartão de Serviço & CTA' : 'Service Card & CTA'}
                  </span>
                  <span className="font-kiber-display text-lg font-semibold text-[#0F1115]">
                    {componentFilter === 'rental'
                      ? isPt
                        ? 'Aluguer de Prancha & Fato'
                        : 'Board & Wetsuit Rental'
                      : isPt
                        ? 'Pack de 5 Aulas'
                        : '5-Session Surf Pack'}
                  </span>
                  <span className="font-kiber-body text-xs text-neutral-600 font-light">
                    {componentFilter === 'rental'
                      ? isPt
                        ? 'Equipamento flexível na praia de Matosinhos.'
                        : 'Flexible daily surf gear in Matosinhos.'
                      : isPt
                        ? 'Acompanhamento progressivo com prancha e fato incluídos.'
                        : 'Progressive surf coaching with board & wetsuit included.'}
                  </span>
                </div>
                <span className="font-kiber-display text-xs font-semibold text-orange-600 inline-flex items-center gap-1">
                  <span>Ver Packs de Aulas</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="p-4 rounded-xl border border-neutral-200 bg-[#FBFBFC] flex flex-col gap-2.5"
              >
                <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                  {isPt ? 'Elementos de Formulário' : 'Form Elements'}
                </span>
                <input
                  type="text"
                  aria-label={isPt ? 'Nome completo' : 'Full name'}
                  placeholder={isPt ? 'O teu nome' : 'Your name'}
                  className="w-full px-3 py-2 rounded-lg border border-neutral-200 bg-white text-xs text-[#0F1115] placeholder:text-neutral-400 focus:outline-none focus:border-neutral-400"
                />
                <input
                  type="email"
                  aria-label={isPt ? 'Email ou WhatsApp' : 'Email address'}
                  placeholder="Email / WhatsApp"
                  className="w-full px-3 py-2 rounded-lg border border-neutral-200 bg-white text-xs text-[#0F1115] placeholder:text-neutral-400 focus:outline-none focus:border-neutral-400"
                />
              </form>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono text-neutral-500 pt-1">
              <span>{isPt ? '· Botões principais e secundários' : '· Primary & secondary buttons'}</span>
              <span>{isPt ? '· Cartões de serviço' : '· Service cards'}</span>
              <span>{isPt ? '· Filtros de categoria' : '· Category filters'}</span>
              <span>{isPt ? '· Navegação' : '· Navigation'}</span>
              <span>{isPt ? '· Chamadas à ação' : '· Calls to action'}</span>
              <span>{isPt ? '· Elementos de formulário' : '· Form elements'}</span>
              <span>{isPt ? '· Hierarquia tipográfica' : '· Typography hierarchy'}</span>
            </div>
          </div>
        </div>

        {/* Photography & Visual Direction */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3 max-w-3xl">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
              {isPt ? 'Fotografia & Direção Visual' : 'Photography & Visual Direction'}
            </span>
            <p className="text-base sm:text-lg text-neutral-700 font-light leading-relaxed">
              {isPt
                ? 'A fotografia foi selecionada e integrada para transmitir a atmosfera da escola, a sua comunidade e a experiência de surfar. As imagens apoiam a narrativa visual e criam ligação imediata com as experiências oferecidas.'
                : 'Photography was selected and integrated to communicate the atmosphere of the school, its community and the experience of surfing. The images support the visual narrative while helping visitors connect with the experiences offered.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(isPt
              ? [
                  'Ambiente da Escola · Matosinhos',
                  'Aulas de Surf & Acompanhamento',
                  'Comunidade & Praia',
                ]
              : [
                  'School Atmosphere · Matosinhos',
                  'Surf Lessons & Coaching',
                  'Community & Coastal Moments',
                ]
            ).map((caption) => (
              <div
                key={caption}
                className="aspect-[4/3] rounded-2xl border border-dashed border-neutral-300 bg-[#F4F4F6] flex flex-col items-center justify-center p-6 text-center gap-2.5"
              >
                <ImageIcon className="w-5 h-5 text-neutral-400" />
                <span className="text-xs font-mono uppercase tracking-[0.16em] text-neutral-500">
                  {caption}
                </span>
                <span className="text-xs text-neutral-400 font-light">
                  {isPt ? 'Espaço para fotografia real da escola' : 'Authentic school photo slot'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Responsive Design — Desktop, Tablet & Mobile Side by Side */}
        <div className="flex flex-col gap-8 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/90 p-6 sm:p-10">
          <div className="flex flex-col gap-3 max-w-3xl">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
              {isPt ? 'Design Responsivo' : 'Responsive Design'}
            </span>
            <p className="text-base text-neutral-700 font-light leading-relaxed">
              {isPt
                ? 'A interface foi adaptada para desktop, tablet e mobile, considerando tipografia, espaçamentos, hierarquia de conteúdo, navegação e comportamento dos componentes em cada dimensão de ecrã.'
                : 'The interface was adapted across desktop, tablet and mobile, considering typography, spacing, content hierarchy, navigation and component behaviour at different screen sizes.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            {/* Desktop Slot */}
            <div className="md:col-span-6 flex flex-col gap-2">
              <div className="aspect-[16/10] rounded-2xl border border-dashed border-neutral-300 bg-[#F4F4F6] flex flex-col items-center justify-center p-6 text-center gap-2">
                <Monitor className="w-5 h-5 text-neutral-400" />
                <span className="text-xs font-mono uppercase tracking-[0.16em] text-neutral-500">
                  {isPt ? 'Captura Desktop' : 'Desktop Capture'}
                </span>
              </div>
            </div>

            {/* Tablet Slot */}
            <div className="md:col-span-4 flex flex-col gap-2">
              <div className="aspect-[4/5] rounded-2xl border border-dashed border-neutral-300 bg-[#F4F4F6] flex flex-col items-center justify-center p-6 text-center gap-2">
                <Tablet className="w-5 h-5 text-neutral-400" />
                <span className="text-xs font-mono uppercase tracking-[0.16em] text-neutral-500">
                  {isPt ? 'Captura Tablet' : 'Tablet Capture'}
                </span>
              </div>
            </div>

            {/* Mobile Slot */}
            <div className="md:col-span-2 flex flex-col gap-2">
              <div className="aspect-[9/16] max-w-[200px] mx-auto md:max-w-none rounded-2xl border border-dashed border-neutral-300 bg-[#F4F4F6] flex flex-col items-center justify-center p-4 text-center gap-2">
                <Smartphone className="w-4 h-4 text-neutral-400" />
                <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-neutral-500">
                  {isPt ? 'Captura Mobile' : 'Mobile Capture'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          PHASE 04 — FINAL SOLUTION & IMPLEMENTATION
          ========================================================================= */}
      <section id="solution" className="scroll-mt-24 flex flex-col gap-16">
        <div className="flex flex-col gap-4 max-w-4xl">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
            {isPt ? '04 — Solução Final & Implementação' : '04 — Final Solution & Implementation'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0F1115]">
            {isPt ? 'Do design para um produto digital em produção' : 'From Design to a Live Digital Product'}
          </h2>
          <div className="flex flex-col gap-5 text-base sm:text-lg text-neutral-700 leading-relaxed font-light mt-2">
            <p>
              {isPt
                ? 'A solução final combina uma experiência visual redesenhada, conteúdo reorganizado, interfaces responsivas e um website bilingue totalmente desenvolvido.'
                : 'The final solution combines a redesigned visual experience, reorganised content, responsive interfaces and a fully developed bilingual website.'}
            </p>
            <p>
              {isPt
                ? 'O projeto foi conduzido desde as decisões de design até ao desenvolvimento, publicação e configuração técnica.'
                : 'The project was carried through from design decisions to development, publication and technical configuration.'}
            </p>
          </div>
        </div>

        {/* Before & After Comparison — Prominence on New Solution */}
        <div className="flex flex-col gap-8">
          <h3 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
            {isPt ? 'Comparação Antes & Depois' : 'Before & After Comparison'}
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Before (Muted, smaller visual weight) */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="aspect-[16/10] rounded-2xl border border-dashed border-neutral-300 bg-[#F4F4F6] flex flex-col items-center justify-center p-6 text-center gap-2">
                <ImageIcon className="w-5 h-5 text-neutral-400" />
                <span className="text-xs font-mono uppercase tracking-[0.16em] text-neutral-500">
                  {isPt ? 'Antes · Website Anterior' : 'Before · Previous Website'}
                </span>
                <span className="text-xs text-neutral-400 font-light">
                  {isPt ? 'Espaço para captura anterior' : 'Screenshot slot to be added'}
                </span>
              </div>
              <span className="text-xs font-mono text-neutral-500 px-1">
                {isPt ? 'Estrutura e apresentação visual anteriores' : 'Previous structure and visual presentation'}
              </span>
            </div>

            {/* After (Greater visual prominence) */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="aspect-[16/10] rounded-2xl sm:rounded-3xl border border-dashed border-neutral-400 bg-white flex flex-col items-center justify-center p-8 text-center gap-3 shadow-xs">
                <Monitor className="w-6 h-6 text-neutral-500" />
                <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#0F1115] font-semibold">
                  {isPt ? 'Depois · Nova Experiência kibersurf.com' : 'After · New kibersurf.com Experience'}
                </span>
                <span className="text-xs text-neutral-500 font-light max-w-sm">
                  {isPt
                    ? 'Espaço em destaque para a captura final do website redesenhado.'
                    : 'Prominent final desktop capture slot showcasing the redesigned live website.'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1 text-xs text-neutral-700 font-medium">
                <span>{isPt ? '· Hierarquia visual mais clara.' : '· Clearer visual hierarchy.'}</span>
                <span>{isPt ? '· Linguagem visual consistente.' : '· Consistent visual language.'}</span>
                <span>{isPt ? '· Apresentação de serviços reorganizada.' : '· Reorganised service presentation.'}</span>
                <span>{isPt ? '· Layouts responsivos.' : '· Responsive layouts.'}</span>
                <span>{isPt ? '· Chamadas à ação mais evidentes.' : '· More prominent calls to action.'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Development & Technical Implementation */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2 max-w-3xl">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
              {isPt ? 'Desenvolvimento & Implementação Técnica' : 'Development & Technical Implementation'}
            </span>
            <p className="text-base text-neutral-700 font-light leading-relaxed">
              {isPt
                ? 'Além do design de interface, o projeto incluiu a implementação e configuração da infraestrutura digital do website.'
                : "Beyond the interface design, the project included the implementation and configuration of the website's digital infrastructure."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {technicalCards.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-2xl p-6 border border-neutral-200/90 flex flex-col gap-3"
              >
                <div className="flex items-center gap-2.5 text-[#0F1115]">
                  <span className="text-neutral-500">{card.icon}</span>
                  <h4 className="text-base font-bold">{card.title}</h4>
                </div>
                <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Project Outcome & Learnings */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-neutral-200/80 pt-14">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
              {isPt ? 'Resultado do Projeto' : 'Project Outcome'}
            </span>
            <p className="text-base sm:text-lg text-neutral-700 font-light leading-relaxed">
              {isPt
                ? 'O projeto resultou num novo website em produção com identidade visual coesa, conteúdos reorganizados, layouts responsivos e ferramentas para apoiar o acompanhamento do desempenho digital.'
                : 'The project resulted in a new live website with a cohesive visual identity, reorganised content, responsive layouts and tools to support the monitoring of its digital performance.'}
            </p>
            <p className="text-base text-neutral-600 font-light leading-relaxed">
              {isPt
                ? 'A experiência combina expressão de marca, usabilidade e objetivos de negócio num único produto digital.'
                : 'The experience combines brand expression, usability and business objectives in a single digital product.'}
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
              {isPt ? 'Aprendizagens' : 'Learnings'}
            </span>
            <p className="text-base sm:text-lg text-neutral-700 font-light leading-relaxed">
              {isPt
                ? 'Este projeto reforçou a minha abordagem ao design como um processo completo, equilibrando identidade visual, necessidades dos utilizadores, objetivos de negócio e implementação técnica.'
                : 'This project strengthened my ability to approach design as an end-to-end process, balancing visual identity, user needs, business objectives and technical implementation.'}
            </p>
            <p className="text-base text-neutral-600 font-light leading-relaxed">
              {isPt
                ? 'Reforçou também a importância do design responsivo, de componentes consistentes e da ligação entre decisões de interface e interações mensuráveis.'
                : 'It also reinforced the importance of responsive design, consistent components and connecting design decisions with measurable user interactions.'}
            </p>
          </div>
        </div>

        {/* Final Live Website CTA */}
        <div className="rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/90 p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">
              <MapPin className="w-3.5 h-3.5" />
              <span>{isPt ? 'Matosinhos · Website em Produção' : 'Matosinhos · Live Website'}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1115]">
              {isPt ? 'Kiber Surf School — Website Publicado' : 'Kiber Surf School — Live in Production'}
            </h3>
            <span className="text-sm font-mono text-neutral-500">
              https://www.kibersurf.com
            </span>
          </div>

          <a
            href="https://www.kibersurf.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <span>{isPt ? 'Explorar o Website Real' : 'Explore the Live Website'}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </EditorialProjectLayout>
  );
};
