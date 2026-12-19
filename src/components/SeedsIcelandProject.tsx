/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  X,
} from 'lucide-react';
import { Language } from '../types';
import { EditorialProjectLayout } from './editorial/EditorialProjectLayout';
import seedsMoodboardImg from '../../SEEDS/moodboard.png';
import seedsPrototypeVideo from '../../SEEDS/Website-prototipo.mp4';
import seedsSlide1 from '../../SEEDS/1.png';
import seedsSlide2 from '../../SEEDS/2.png';
import seedsSlide3 from '../../SEEDS/3.png';
import seedsSlide4 from '../../SEEDS/4.png';
import seedsSlide5 from '../../SEEDS/5.png';
import seedsSlide6 from '../../SEEDS/6.png';
import seedsSlide7 from '../../SEEDS/7.png';
import seedsSlide8 from '../../SEEDS/8.png';
import seedsSlide9 from '../../SEEDS/9.png';
import seedsSlide10 from '../../SEEDS/10.png';

interface SeedsIcelandProjectProps {
  language: Language;
  onToggleLanguage?: (lang: Language) => void;
  onBack: () => void;
  onNextProject?: () => void;
  onPrevProject?: () => void;
}

interface SeedsMediaAsset {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

/**
 * =========================================================================
 * UPLOADED ASSET PLACEHOLDERS — SEEDS Iceland Website Redesign
 * Import your original visual assets and assign them below.
 * Empty slots intentionally render nothing to visitors (no placeholder boxes).
 * =========================================================================
 */

// 01. Discovery & Research — Original moodboard image
const MOODBOARD_ASSET: SeedsMediaAsset | null = {
  id: 'moodboard',
  src: seedsMoodboardImg,
  alt: 'SEEDS Iceland original moodboard featuring visual benchmarking references across environmental, volunteering and travel platforms',
  caption: 'Original moodboard — environmental, volunteering and travel references',
};

// 06. Design System — Original Figma design system overview
const DESIGN_SYSTEM_OVERVIEW_ASSET: SeedsMediaAsset = {
  id: 'design-system-overview',
  src: '/assets/aistudio/SEEDS_Design_System_e3620b32.png',
  alt: 'SEEDS Iceland Design System showcasing colour foundations, Hind and Montserrat text styles, navigation, content cards, buttons and form fields',
  caption: 'SEEDS Iceland — Design System overview',
};

// Optional individual Figma design system asset slots (remain hidden when null)
const DESIGN_SYSTEM_ASSETS: {
  colourPalette: SeedsMediaAsset | null;
  typography: SeedsMediaAsset | null;
  buttonsAndVariants: SeedsMediaAsset | null;
  workcampCards: SeedsMediaAsset | null;
  navigationAndFilters: SeedsMediaAsset | null;
} = {
  colourPalette: null,
  typography: null,
  buttonsAndVariants: null,
  workcampCards: null,
  navigationAndFilters: null,
};

// 07. Final Design & Project Summary — Original presentation slides (order 1–10)
const FINAL_DESIGN_SLIDES: SeedsMediaAsset[] = [
  { id: 'slide-1', src: seedsSlide1, alt: 'SEEDS Iceland presentation slide 1' },
  { id: 'slide-2', src: seedsSlide2, alt: 'SEEDS Iceland presentation slide 2' },
  { id: 'slide-3', src: seedsSlide3, alt: 'SEEDS Iceland presentation slide 3' },
  { id: 'slide-4', src: seedsSlide4, alt: 'SEEDS Iceland presentation slide 4' },
  { id: 'slide-5', src: seedsSlide5, alt: 'SEEDS Iceland presentation slide 5' },
  { id: 'slide-6', src: seedsSlide6, alt: 'SEEDS Iceland presentation slide 6' },
  { id: 'slide-7', src: seedsSlide7, alt: 'SEEDS Iceland presentation slide 7' },
  { id: 'slide-8', src: seedsSlide8, alt: 'SEEDS Iceland presentation slide 8' },
  { id: 'slide-9', src: seedsSlide9, alt: 'SEEDS Iceland presentation slide 9' },
  { id: 'slide-10', src: seedsSlide10, alt: 'SEEDS Iceland presentation slide 10' },
];

const USER_GROUPS = [
  'International volunteers',
  'European youth',
  'Local communities and partner organisations',
  'Students and young adults seeking international experiences',
  'Photography and art enthusiasts',
];

const PROBLEMS_AND_SOLUTIONS = [
  {
    problem: 'Limited search and filtering',
    solution: 'Structured project cards and filters',
  },
  {
    problem: 'Complex application process',
    solution: 'Clearer forms and application feedback',
  },
  {
    problem: 'Dense and fragmented content',
    solution: 'Improved content hierarchy',
  },
  {
    problem: 'Limited visibility of volunteer experiences',
    solution: 'Stories, testimonials and galleries',
  },
  {
    problem: 'Complex navigation and accessibility barriers',
    solution: 'Simplified, responsive and inclusive interfaces',
  },
];

const INFORMATION_REQUIREMENTS = [
  'Project descriptions',
  'News',
  'Events',
  'FAQs',
  'Volunteer requirements',
  'Organisational impact',
  'Photo galleries',
];

const INTERACTION_REQUIREMENTS = [
  'Project search and filtering',
  'Volunteer applications',
  'Contact forms',
  'User accounts',
  'Newsletter subscription',
  'Social sharing',
];

const DESIGN_SYSTEM_SCOPE = [
  { key: 'colourPalette' as const, title: 'Colour Palette' },
  { key: 'typography' as const, title: 'Typography' },
  { key: 'buttonsAndVariants' as const, title: 'Buttons & Component Variants' },
  { key: 'workcampCards' as const, title: 'Workcamp Cards' },
  { key: 'navigationAndFilters' as const, title: 'Navigation & Filters' },
];

export const SeedsIcelandProject: React.FC<SeedsIcelandProjectProps> = ({
  language,
  onToggleLanguage,
  onBack,
  onNextProject,
  onPrevProject,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [isCarouselFullscreen, setIsCarouselFullscreen] = useState(false);
  const [isNativeFullscreen, setIsNativeFullscreen] = useState(false);
  const [isPrototypePlaying, setIsPrototypePlaying] = useState(
    !prefersReducedMotion
  );
  const [isPrototypeFullscreen, setIsPrototypeFullscreen] = useState(false);
  const [carouselZoom, setCarouselZoom] = useState(1);
  const [expandedAsset, setExpandedAsset] = useState<SeedsMediaAsset | null>(
    null
  );
  const fullscreenRef = useRef<HTMLDivElement | null>(null);
  const prototypeContainerRef = useRef<HTMLDivElement | null>(null);
  const prototypeVideoRef = useRef<HTMLVideoElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const designSystemMedia = DESIGN_SYSTEM_SCOPE.map((item) => ({
    ...item,
    asset: DESIGN_SYSTEM_ASSETS[item.key],
  })).filter(
    (
      item
    ): item is {
      key: keyof typeof DESIGN_SYSTEM_ASSETS;
      title: string;
      asset: SeedsMediaAsset;
    } => item.asset !== null
  );

  const totalSlides = FINAL_DESIGN_SLIDES.length;

  const handlePrevSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setSlideDirection(-1);
    setCarouselZoom(1);
    setActiveSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const handleNextSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setSlideDirection(1);
    setCarouselZoom(1);
    setActiveSlideIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const handleZoomIn = useCallback(() => {
    setCarouselZoom((prev) => Math.min(2.5, Number((prev + 0.5).toFixed(2))));
  }, []);

  const handleZoomOut = useCallback(() => {
    setCarouselZoom((prev) => Math.max(1, Number((prev - 0.5).toFixed(2))));
  }, []);

  const handleResetZoom = useCallback(() => {
    setCarouselZoom(1);
  }, []);

  const handleCloseCarouselFullscreen = useCallback(() => {
    setIsCarouselFullscreen(false);
    setCarouselZoom(1);
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  const handleToggleNativeFullscreen = useCallback(() => {
    const el = fullscreenRef.current;
    if (!el) return;
    if (!document.fullscreenElement && el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  const handleTogglePrototypePlay = useCallback(() => {
    const video = prototypeVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, []);

  const handleTogglePrototypeFullscreen = useCallback(() => {
    const container = prototypeContainerRef.current;
    const video = prototypeVideoRef.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null;
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
      return;
    }
    if (container?.requestFullscreen) {
      container.requestFullscreen().catch(() => {
        if (video?.requestFullscreen) {
          video.requestFullscreen().catch(() => {});
        } else if (video?.webkitEnterFullscreen) {
          video.webkitEnterFullscreen();
        }
      });
    } else if (video?.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
    } else if (video?.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    }
  }, []);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) return;
    touchStartXRef.current = event.touches[0].clientX;
    touchStartYRef.current = event.touches[0].clientY;
  };

  const handleTouchEnd = (
    event: React.TouchEvent<HTMLDivElement>,
    allowSwipe: boolean
  ) => {
    if (!allowSwipe || touchStartXRef.current === null || touchStartYRef.current === null) {
      touchStartXRef.current = null;
      touchStartYRef.current = null;
      return;
    }
    const endX = event.changedTouches[0].clientX;
    const endY = event.changedTouches[0].clientY;
    const deltaX = endX - touchStartXRef.current;
    const deltaY = endY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (Math.abs(deltaX) >= 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) {
        handleNextSlide();
      } else {
        handlePrevSlide();
      }
    }
  };

  // Preload adjacent slides for fast, seamless transitions
  useEffect(() => {
    if (totalSlides <= 1) return;
    const nextIdx = (activeSlideIndex + 1) % totalSlides;
    const prevIdx = (activeSlideIndex - 1 + totalSlides) % totalSlides;
    [prevIdx, nextIdx].forEach((idx) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = FINAL_DESIGN_SLIDES[idx].src;
    });
  }, [activeSlideIndex, totalSlides]);

  useEffect(() => {
    const video = prototypeVideoRef.current;
    if (!video) return;
    video.muted = true;
    if (!prefersReducedMotion) {
      video.play().catch(() => {
        setIsPrototypePlaying(false);
      });
    } else {
      video.pause();
      setIsPrototypePlaying(false);
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    const onFullscreenChange = () => {
      const activeEl = document.fullscreenElement;
      setIsNativeFullscreen(Boolean(activeEl && activeEl === fullscreenRef.current));
      setIsPrototypeFullscreen(
        Boolean(
          activeEl &&
            (activeEl === prototypeContainerRef.current ||
              activeEl === prototypeVideoRef.current)
        )
      );
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () =>
      document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    if (!expandedAsset) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpandedAsset(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [expandedAsset]);

  useEffect(() => {
    if (!isCarouselFullscreen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isCarouselFullscreen]);

  useEffect(() => {
    if (totalSlides <= 1) return;
    const handleCarouselKeys = (event: KeyboardEvent) => {
      if (expandedAsset) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrevSlide();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNextSlide();
      } else if (isCarouselFullscreen && event.key === 'Escape') {
        handleCloseCarouselFullscreen();
      } else if (
        isCarouselFullscreen &&
        (event.key === '+' || event.key === '=')
      ) {
        event.preventDefault();
        handleZoomIn();
      } else if (isCarouselFullscreen && event.key === '-') {
        event.preventDefault();
        handleZoomOut();
      } else if (isCarouselFullscreen && event.key === '0') {
        event.preventDefault();
        handleResetZoom();
      }
    };
    window.addEventListener('keydown', handleCarouselKeys);
    return () => window.removeEventListener('keydown', handleCarouselKeys);
  }, [
    expandedAsset,
    isCarouselFullscreen,
    handleNextSlide,
    handlePrevSlide,
    handleCloseCarouselFullscreen,
    handleZoomIn,
    handleZoomOut,
    handleResetZoom,
    totalSlides,
  ]);

  const currentSlide =
    totalSlides > 0 ? FINAL_DESIGN_SLIDES[activeSlideIndex] : null;

  return (
    <EditorialProjectLayout
      title="SEEDS Iceland"
      subtitle="Website Redesign"
      overview={{
        projectLabel: 'Project Overview',
        headline:
          'Improving access to volunteering opportunities and information in Iceland.',
        description:
          'SEEDS is a non-profit organisation in Iceland that connects people through volunteering, sustainability, cultural exchange and community development. Drawing on my personal experience as a volunteer, I developed a website redesign concept focused on improving access to information and volunteering opportunities.',
        rolesLabel: 'Category',
        roles: ['UX/UI Design', 'User Research', 'Design System'],
        technologies: ['Figma'],
        methodology: ['Visual Benchmarking', 'Survey Feedback (12 respondents)'],
        usersLabel: 'Year & Duration',
        users: ['2025', '5 months'],
      }}
      language={language}
      onToggleLanguage={onToggleLanguage}
      onBack={onBack}
      onNextProject={onNextProject}
      onPrevProject={onPrevProject}
      prevProjectName="Two Points"
      nextProjectName="Nipon Spa"
    >
      {/* Compact Metadata Bar */}
      <section aria-label="Project details" className="-mt-6 sm:-mt-10">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pb-10 border-b border-neutral-200/80">
          <div className="flex flex-col gap-1">
            <dt className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
              Year
            </dt>
            <dd className="text-base sm:text-lg font-semibold text-[#0F1115] tabular-nums">
              2025
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
              Category
            </dt>
            <dd className="text-base sm:text-lg font-semibold text-[#0F1115] leading-snug">
              UX/UI Design, User Research, Design System
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
              Tool
            </dt>
            <dd className="text-base sm:text-lg font-semibold text-[#0F1115]">
              Figma
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
              Duration
            </dt>
            <dd className="text-base sm:text-lg font-semibold text-[#0F1115] tabular-nums">
              5 months
            </dd>
          </div>
        </dl>
      </section>

      {/* =========================================================================
          01. DISCOVERY & RESEARCH
          ========================================================================= */}
      <section id="discovery" className="scroll-mt-24 flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">
              01
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1115] text-balance">
              Discovery &amp; Research
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-6">
            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-light max-w-[68ch]">
              The research began with an exploration of SEEDS&apos; mission,
              values and target audience. Visual benchmarking of environmental,
              volunteering and travel platforms informed the visual direction
              and website structure. Feedback from 12 survey respondents helped
              guide design decisions.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 border-t border-neutral-200/80 text-xs font-mono text-neutral-500">
              <span>Mission &amp; values exploration</span>
              <span aria-hidden="true">·</span>
              <span>Visual benchmarking</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">12 survey respondents</span>
            </div>
          </div>
        </div>

        {/* Visual Research & Benchmarking Subsection */}
        <div className="flex flex-col gap-6 pt-8 border-t border-neutral-200/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-baseline">
            <h3 className="lg:col-span-5 text-xl sm:text-2xl font-bold tracking-tight text-[#0F1115]">
              Visual Research &amp; Benchmarking
            </h3>
            <p className="lg:col-span-7 text-sm sm:text-base text-neutral-600 leading-relaxed font-light max-w-[68ch]">
              Environmental, volunteering and travel platforms were analysed to
              understand common patterns, visual tone and navigation structures,
              informing the redesign direction.
            </p>
          </div>

          {MOODBOARD_ASSET && (
            <figure className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setExpandedAsset(MOODBOARD_ASSET)}
                className="group relative w-full rounded-2xl overflow-hidden border border-neutral-200/90 bg-white cursor-pointer text-left"
                aria-label={`Expand ${MOODBOARD_ASSET.alt}`}
              >
                <img
                  src={MOODBOARD_ASSET.src}
                  alt={MOODBOARD_ASSET.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.01]"
                />
                <span
                  className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-mono opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
                  style={{
                    backgroundColor: 'rgba(15, 17, 21, 0.78)',
                    color: '#FFFFFF',
                  }}
                >
                  <Maximize2 className="w-3 h-3" aria-hidden="true" />
                  <span>Expand</span>
                </span>
              </button>
              {MOODBOARD_ASSET.caption && (
                <figcaption className="text-xs font-mono text-neutral-500 px-1">
                  {MOODBOARD_ASSET.caption}
                </figcaption>
              )}
            </figure>
          )}
        </div>
      </section>

      {/* =========================================================================
          02. UNDERSTANDING THE USERS
          ========================================================================= */}
      <section
        id="users"
        className="scroll-mt-24 flex flex-col gap-10 pt-12 border-t border-neutral-200/80"
      >
        <div className="flex flex-col gap-3 max-w-3xl">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">
            02
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1115] text-balance">
            Understanding the Users
          </h2>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {USER_GROUPS.map((group, idx) => (
            <li
              key={group}
              className="flex flex-col justify-between gap-6 p-5 sm:p-6 rounded-2xl bg-white border border-neutral-200/90"
            >
              <span className="text-xs font-mono text-neutral-400 tabular-nums">
                0{idx + 1}
              </span>
              <p className="text-sm sm:text-base font-medium text-[#0F1115] leading-snug">
                {group}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* =========================================================================
          03. PROBLEMS & PROPOSED SOLUTIONS
          ========================================================================= */}
      <section
        id="problems-solutions"
        className="scroll-mt-24 flex flex-col gap-10 pt-12 border-t border-neutral-200/80"
      >
        <div className="flex flex-col gap-3 max-w-3xl">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">
            03
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1115] text-balance">
            Problems &amp; Proposed Solutions
          </h2>
        </div>

        <div className="flex flex-col border-t border-neutral-200/80">
          <div className="hidden md:grid md:grid-cols-12 gap-6 py-3 text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500 border-b border-neutral-200/80">
            <span className="md:col-span-5">Problem</span>
            <span className="md:col-span-1" aria-hidden="true" />
            <span className="md:col-span-6">Proposed Solution</span>
          </div>

          {PROBLEMS_AND_SOLUTIONS.map((item, idx) => (
            <div
              key={item.problem}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-6 border-b border-neutral-200/80 items-baseline"
            >
              <div className="md:col-span-5 flex items-baseline gap-3">
                <span className="text-xs font-mono text-neutral-400 tabular-nums shrink-0">
                  0{idx + 1}
                </span>
                <p className="text-base sm:text-lg text-neutral-700 font-light leading-snug">
                  {item.problem}
                </p>
              </div>

              <div className="hidden md:flex md:col-span-1 justify-center text-neutral-400">
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </div>

              <div className="md:col-span-6 flex items-baseline gap-2.5 pl-7 md:pl-0">
                <ArrowRight
                  className="w-3.5 h-3.5 text-neutral-400 shrink-0 md:hidden translate-y-0.5"
                  aria-hidden="true"
                />
                <p className="text-base sm:text-lg font-medium text-[#0F1115] leading-snug">
                  {item.solution}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          04. FUNCTIONAL REQUIREMENTS
          ========================================================================= */}
      <section
        id="requirements"
        className="scroll-mt-24 flex flex-col gap-10 pt-12 border-t border-neutral-200/80"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-6 flex flex-col gap-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">
              04
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1115] text-balance">
              Functional Requirements
            </h2>
          </div>
          <p className="lg:col-span-6 text-sm sm:text-base text-neutral-600 font-light leading-relaxed max-w-[60ch]">
            Proposed requirements defined during the redesign concept — not
            necessarily implemented features.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="rounded-2xl bg-white border border-neutral-200/90 p-6 sm:p-8 flex flex-col gap-5">
            <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-neutral-200/80">
              <h3 className="text-xl font-bold tracking-tight text-[#0F1115]">
                Information
              </h3>
              <span className="text-xs font-mono text-neutral-400">
                Proposed
              </span>
            </div>
            <ul className="flex flex-col gap-2.5 text-sm sm:text-base text-neutral-700 font-light leading-relaxed">
              {INFORMATION_REQUIREMENTS.map((req) => (
                <li key={req} className="flex items-baseline gap-2.5">
                  <span className="text-neutral-400" aria-hidden="true">
                    ·
                  </span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white border border-neutral-200/90 p-6 sm:p-8 flex flex-col gap-5">
            <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-neutral-200/80">
              <h3 className="text-xl font-bold tracking-tight text-[#0F1115]">
                Interaction
              </h3>
              <span className="text-xs font-mono text-neutral-400">
                Proposed
              </span>
            </div>
            <ul className="flex flex-col gap-2.5 text-sm sm:text-base text-neutral-700 font-light leading-relaxed">
              {INTERACTION_REQUIREMENTS.map((req) => (
                <li key={req} className="flex items-baseline gap-2.5">
                  <span className="text-neutral-400" aria-hidden="true">
                    ·
                  </span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =========================================================================
          05. INFORMATION ARCHITECTURE
          ========================================================================= */}
      <section
        id="information-architecture"
        className="scroll-mt-24 flex flex-col gap-10 pt-12 border-t border-neutral-200/80"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">
              05
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1115] text-balance">
              Information Architecture
            </h2>
          </div>
          <p className="lg:col-span-7 text-base sm:text-lg text-neutral-700 leading-relaxed font-light max-w-[68ch]">
            The website structure was reorganised to make volunteering
            opportunities easier to discover, reduce redundant content and
            create clearer navigation paths.
          </p>
        </div>

        <div
          ref={prototypeContainerRef}
          className={`group relative w-full overflow-hidden ${
            isPrototypeFullscreen
              ? 'bg-black flex items-center justify-center'
              : 'rounded-2xl border border-neutral-200/90'
          }`}
        >
          <video
            ref={prototypeVideoRef}
            src={seedsPrototypeVideo}
            muted
            autoPlay={!prefersReducedMotion}
            loop
            playsInline
            preload="metadata"
            onPlay={() => setIsPrototypePlaying(true)}
            onPause={() => setIsPrototypePlaying(false)}
            onClick={handleTogglePrototypePlay}
            aria-label="SEEDS Iceland website prototype walkthrough video"
            className={
              isPrototypeFullscreen
                ? 'max-w-full max-h-full w-auto h-auto block cursor-pointer'
                : 'w-full h-auto block cursor-pointer'
            }
          />

          <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 flex items-center gap-2 z-10">
            <button
              type="button"
              onClick={handleTogglePrototypePlay}
              aria-label={
                isPrototypePlaying
                  ? 'Pause prototype video'
                  : 'Play prototype video'
              }
              title={isPrototypePlaying ? 'Pause' : 'Play'}
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border backdrop-blur-md transition-opacity duration-200 hover:opacity-100 opacity-90 cursor-pointer"
              style={{
                backgroundColor: 'rgba(15, 17, 21, 0.78)',
                color: '#FFFFFF',
                borderColor: 'rgba(255, 255, 255, 0.22)',
              }}
            >
              {isPrototypePlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 translate-x-[1px]" />
              )}
            </button>

            <button
              type="button"
              onClick={handleTogglePrototypeFullscreen}
              aria-label={
                isPrototypeFullscreen
                  ? 'Exit fullscreen'
                  : 'View video in fullscreen'
              }
              title={isPrototypeFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border backdrop-blur-md transition-opacity duration-200 hover:opacity-100 opacity-90 cursor-pointer"
              style={{
                backgroundColor: 'rgba(15, 17, 21, 0.78)',
                color: '#FFFFFF',
                borderColor: 'rgba(255, 255, 255, 0.22)',
              }}
            >
              {isPrototypeFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          06. DESIGN SYSTEM
          ========================================================================= */}
      <section
        id="design-system"
        className="scroll-mt-24 flex flex-col gap-10 pt-12 border-t border-neutral-200/80"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">
              06
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1115] text-balance">
              Design System
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-4 text-base sm:text-lg text-neutral-700 leading-relaxed font-light max-w-[68ch]">
            <p>
              I developed a reusable component library in Figma to maintain
              visual consistency across the website. Inspired by Iceland&apos;s
              natural landscapes, the colour palette combines deep greens, earthy
              browns and blue-green tones.
            </p>
            <p>
              The system brings together Hind and Montserrat typography,
              navigation components, language selection, workcamp cards, photo
              carousels, buttons and form fields, creating a consistent visual
              language throughout the experience.
            </p>
          </div>
        </div>

        {/* Original Design System overview image */}
        <figure className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => setExpandedAsset(DESIGN_SYSTEM_OVERVIEW_ASSET)}
            className="group relative w-full rounded-2xl overflow-hidden border border-neutral-200/90 bg-white cursor-pointer text-left"
            aria-label="Enlarge SEEDS Iceland Design System image"
          >
            <img
              src={DESIGN_SYSTEM_OVERVIEW_ASSET.src}
              alt={DESIGN_SYSTEM_OVERVIEW_ASSET.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-auto block"
            />
            <span
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-mono opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
              style={{
                backgroundColor: 'rgba(15, 17, 21, 0.78)',
                color: '#FFFFFF',
              }}
            >
              <Maximize2 className="w-3 h-3" aria-hidden="true" />
              <span>Expand</span>
            </span>
          </button>
        </figure>

        {/* Optional individual design system asset slots (render only once assigned) */}
        {designSystemMedia.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {designSystemMedia.map(({ key, title, asset }) => (
              <figure key={key} className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setExpandedAsset(asset)}
                  className="group relative w-full rounded-2xl overflow-hidden border border-neutral-200/90 bg-white cursor-pointer text-left"
                  aria-label={`Expand ${title}`}
                >
                  <img
                    src={asset.src}
                    alt={asset.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block"
                  />
                </button>
                <figcaption className="flex items-center justify-between gap-2 text-xs font-mono text-neutral-500 px-1">
                  <span>{title}</span>
                  {asset.caption && <span>{asset.caption}</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      {/* =========================================================================
          07. FINAL DESIGN & PROJECT SUMMARY
          ========================================================================= */}
      <section
        id="final-design"
        className="scroll-mt-24 flex flex-col gap-10 pt-12 border-t border-neutral-200/80"
      >
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">
            07
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1115] text-balance">
            Final Design &amp; Project Summary
          </h2>
          <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-light">
            Explore the complete redesign presentation, visual system and
            interface layouts below.
          </p>
        </div>

        {/* Interactive 16:9 presentation carousel (manual only, no overlays on images) */}
        {currentSlide && (
          <div
            className="flex flex-col gap-4"
            role="region"
            aria-roledescription="carousel"
            aria-label="SEEDS Iceland Final Design presentation"
          >
            <div
              className="relative w-full aspect-video overflow-hidden rounded-2xl border border-neutral-200/90 touch-pan-y select-none"
              style={{ backgroundColor: '#F3EFE9' }}
              onTouchStart={handleTouchStart}
              onTouchEnd={(e) => handleTouchEnd(e, true)}
            >
              <AnimatePresence initial={false} mode="wait" custom={slideDirection}>
                <motion.button
                  key={currentSlide.id}
                  type="button"
                  onClick={() => {
                    setCarouselZoom(1);
                    setIsCarouselFullscreen(true);
                  }}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: slideDirection * 18 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: slideDirection * -18 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.28,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="block w-full h-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                  aria-label={`Open ${currentSlide.alt} in fullscreen`}
                >
                  <img
                    src={currentSlide.src}
                    alt={currentSlide.alt}
                    loading={activeSlideIndex === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain block"
                  />
                </motion.button>
              </AnimatePresence>
            </div>

            {/* Minimal external control bar — zero overlays over the slide image */}
            <div className="flex items-center justify-between gap-4 px-1">
              <span
                className="text-xs font-mono text-neutral-500 tabular-nums"
                aria-live="polite"
              >
                {String(activeSlideIndex + 1).padStart(2, '0')} /{' '}
                {String(totalSlides).padStart(2, '0')}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCarouselZoom(1);
                    setIsCarouselFullscreen(true);
                  }}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-neutral-200 bg-white text-[#0F1115] hover:border-neutral-400 transition-colors cursor-pointer"
                  aria-label="View fullscreen and zoom"
                >
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-neutral-200 bg-white text-[#0F1115] hover:border-neutral-400 transition-colors cursor-pointer"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-neutral-200 bg-white text-[#0F1115] hover:border-neutral-400 transition-colors cursor-pointer"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Fullscreen & Zoom Viewer for Final Design Carousel */}
      {isCarouselFullscreen && currentSlide && (
        <div
          ref={fullscreenRef}
          className="fixed inset-0 z-[130] flex flex-col"
          style={{ backgroundColor: '#0B0D10', color: '#FFFFFF' }}
          role="dialog"
          aria-modal="true"
          aria-label="SEEDS Iceland presentation fullscreen viewer"
        >
          {/* Top toolbar */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-white/10 shrink-0"
            style={{ backgroundColor: '#121418' }}
          >
            <span className="text-xs font-mono tabular-nums text-neutral-300">
              {String(activeSlideIndex + 1).padStart(2, '0')} /{' '}
              {String(totalSlides).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={carouselZoom <= 1}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#1C1F26', color: '#FFFFFF' }}
                aria-label="Zoom out"
              >
                <ZoomOut className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="text-xs font-mono tabular-nums text-neutral-300 min-w-[46px] text-center">
                {Math.round(carouselZoom * 100)}%
              </span>
              <button
                type="button"
                onClick={handleZoomIn}
                disabled={carouselZoom >= 2.5}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#1C1F26', color: '#FFFFFF' }}
                aria-label="Zoom in"
              >
                <ZoomIn className="w-4 h-4" aria-hidden="true" />
              </button>
              {carouselZoom > 1 && (
                <button
                  type="button"
                  onClick={handleResetZoom}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 cursor-pointer transition-opacity hover:opacity-90"
                  style={{ backgroundColor: '#1C1F26', color: '#FFFFFF' }}
                  aria-label="Reset zoom"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={handleToggleNativeFullscreen}
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 cursor-pointer transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#1C1F26', color: '#FFFFFF' }}
                aria-label={
                  isNativeFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'
                }
              >
                {isNativeFullscreen ? (
                  <Minimize2 className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={handleCloseCarouselFullscreen}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 h-9 text-xs font-mono uppercase tracking-[0.12em] cursor-pointer transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#FFFFFF', color: '#0F1115' }}
                aria-label="Close fullscreen viewer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>
          </div>

          {/* Slide viewport */}
          <div
            className={`relative flex-1 overflow-auto flex ${
              carouselZoom > 1
                ? 'items-start justify-start p-4 sm:p-6'
                : 'items-center justify-center p-4 sm:p-8'
            }`}
            onTouchStart={handleTouchStart}
            onTouchEnd={(e) => handleTouchEnd(e, carouselZoom === 1)}
          >
            <img
              src={currentSlide.src}
              alt={currentSlide.alt}
              decoding="async"
              draggable={false}
              referrerPolicy="no-referrer"
              onClick={() =>
                setCarouselZoom((prev) => (prev === 1 ? 1.75 : 1))
              }
              className={`block rounded-md transition-[width] duration-200 ease-out ${
                carouselZoom > 1
                  ? 'max-w-none cursor-zoom-out'
                  : 'w-full max-w-[1440px] max-h-full aspect-video object-contain cursor-zoom-in'
              }`}
              style={
                carouselZoom > 1
                  ? { width: `${Math.round(carouselZoom * 100)}%`, height: 'auto' }
                  : undefined
              }
            />
          </div>

          {/* Bottom prev/next controls */}
          <div
            className="flex items-center justify-center gap-3 px-4 py-3 border-t border-white/10 shrink-0"
            style={{ backgroundColor: '#121418' }}
          >
            <button
              type="button"
              onClick={handlePrevSlide}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 cursor-pointer transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#1C1F26', color: '#FFFFFF' }}
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNextSlide}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 cursor-pointer transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#1C1F26', color: '#FFFFFF' }}
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Lightbox Viewer for Uploaded Visual Assets */}
      {expandedAsset && (
        <div
          className="fixed inset-0 z-[120] backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.88)' }}
          onClick={() => setExpandedAsset(null)}
          role="dialog"
          aria-modal="true"
          aria-label={expandedAsset.alt}
        >
          <div
            className="w-full max-w-6xl max-h-[90vh] rounded-2xl border border-white/15 overflow-hidden flex flex-col shadow-2xl"
            style={{ backgroundColor: '#121418' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 gap-4"
              style={{ backgroundColor: '#121418', color: '#FFFFFF' }}
            >
              <span className="text-xs font-mono text-neutral-300 truncate">
                {expandedAsset.caption || expandedAsset.alt}
              </span>
              <button
                type="button"
                onClick={() => setExpandedAsset(null)}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-mono uppercase tracking-[0.12em] cursor-pointer transition-opacity hover:opacity-90 shrink-0"
                style={{ backgroundColor: '#FFFFFF', color: '#0F1115' }}
                aria-label="Close expanded view"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>
            <div
              className="overflow-y-auto p-3 sm:p-6"
              style={{ backgroundColor: '#0B0D10' }}
            >
              <img
                src={expandedAsset.src}
                alt={expandedAsset.alt}
                referrerPolicy="no-referrer"
                className="w-full h-auto block rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </EditorialProjectLayout>
  );
};
