/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Type } from 'lucide-react';
import { Language } from '../types';
import { EditorialProjectLayout } from './editorial/EditorialProjectLayout';
import { TwoPointsPlayground } from './twopoints/TwoPointsPlayground';

interface TwoPointsProjectProps {
  language: Language;
  onToggleLanguage?: (lang: Language) => void;
  onBack: () => void;
  onNextProject?: () => void;
  onPrevProject?: () => void;
}

const SAMPLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export const TwoPointsProject: React.FC<TwoPointsProjectProps> = ({
  language,
  onToggleLanguage,
  onBack,
  onNextProject,
  onPrevProject,
}) => {
  const isPt = language === 'pt';
  const [focusedGlyph, setFocusedGlyph] = useState<string>('A');

  const scrollToPlayground = () => {
    const el = document.getElementById('two-points-playground');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <EditorialProjectLayout
      title="TWO POINTS"
      subtitle={
        isPt
          ? 'Tipografia Experimental & Type Playground'
          : 'Creative Typography & Interactive Type Playground'
      }
      categories={
        isPt
          ? ['Tipografia Experimental', 'Type Design', 'Design Generativo', 'Canvas Interativo']
          : ['Creative Typography', 'Type Design', 'Kinetic Systems', 'Interactive Canvas']
      }
      heroIntro={
        isPt
          ? 'Exploração tipográfica modular construída a partir da tensão geométrica entre dois pontos estruturais e transformações cinéticas em tempo real.'
          : 'Experimental modular typography constructed from the geometric tension between two structural anchor points and real-time kinetic transformations.'
      }
      overview={{
        projectLabel: isPt ? 'Sobre a Tipografia' : 'Typeface Concept',
        headline: isPt
          ? 'Do desenho modular da letra à experimentação cinética.'
          : 'From modular letterform construction to kinetic experimentation.',
        description: isPt
          ? 'TWO POINTS nasce como um estudo de tipografia criativa baseado em grelhas geométricas, eixos modulares e conexões entre pontos fixos. Cada caractere preserva um desenho minimalista e expressivo pensado para funcionar tanto em composições editoriais estáticas como em movimento.'
          : 'TWO POINTS began as a creative typography exploration anchored in geometric grids, modular proportions and relationships between fixed reference points. Every glyph preserves a crisp, expressive construction built for both static editorial layouts and kinetic space.',
        secondaryDescription: isPt
          ? 'Nesta página, o ficheiro original TWOPOINTS-Regular.woff2 ganha vida num laboratório interativo onde é possível testar texto, escala, distorção elástica, projeção cilíndrica 3D e exportar composições diretamente em PNG.'
          : 'On this page, the original TWOPOINTS-Regular.woff2 typeface comes alive inside an interactive playground where visitors can test copy, spacing, 3D cylindrical projection, elastic stretch and export high-resolution PNG compositions.',
        rolesLabel: isPt ? 'Disciplinas' : 'Disciplines',
        roles: isPt
          ? ['Type Design', 'Tipografia Cinética', 'Canvas & Código Criativo', 'Direção Editorial']
          : ['Type Design', 'Kinetic Typography', 'Canvas & Creative Coding', 'Editorial Direction'],
        technologies: ['TWOPOINTS-Regular.woff2', 'HTML5 Canvas 2D', 'React', 'TypeScript'],
        methodology: isPt
          ? ['Grelha Modular', 'Âncoras Vetoriais', 'Experimentação em Tempo Real']
          : ['Modular Grid', 'Vector Anchors', 'Real-Time Experimentation'],
        usersLabel: isPt ? 'Referência Original' : 'Original Showcase',
        users: ['Behance Gallery', 'TWO POINTS (2022–2026)'],
      }}
      language={language}
      onToggleLanguage={onToggleLanguage}
      onBack={onBack}
      onNextProject={onNextProject}
      onPrevProject={onPrevProject}
      prevProjectName={isPt ? 'Kiber Surf School' : 'Kiber Surf School'}
      nextProjectName="SEEDS Iceland"
    >
      {/* =========================================================================
          01 — HERO SPECIMEN & "TRY THE TYPEFACE" HIGHLIGHT CTA
          ========================================================================= */}
      <section className="flex flex-col gap-6">
        <div className="twopoints-specimen-dark w-full rounded-2xl sm:rounded-3xl border p-8 sm:p-14 flex flex-col gap-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
            <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] twopoints-ink-muted">
              <Type className="w-4 h-4" />
              <span>TWOPOINTS-Regular.woff2</span>
            </div>
            <a
              href="https://www.behance.net/gallery/191084927/TWO-POINTS-Creative-Typography"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.16em] twopoints-ink-muted hover:text-white transition-colors"
            >
              <span>Behance Gallery</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="flex flex-col gap-4 py-4">
            <h2 className="font-twopoints twopoints-ink-white text-5xl sm:text-7xl lg:text-8xl leading-[0.95] tracking-wide uppercase break-words">
              TWO POINTS
            </h2>
            <p className="font-twopoints twopoints-ink-muted text-xl sm:text-3xl leading-snug tracking-wider">
              CREATIVE TYPOGRAPHY
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-5 pt-4 border-t border-white/15">
            <p className="twopoints-ink-muted text-sm max-w-xl font-light leading-relaxed">
              {isPt
                ? 'Experimenta a tipografia original em seis modos interativos de animação, ajusta todos os parâmetros em tempo real e exporta as tuas composições.'
                : 'Experiment with the original typeface across six kinetic visualization modes, customize every spatial parameter in real time and export your compositions.'}
            </p>

            <button
              type="button"
              onClick={scrollToPlayground}
              className="twopoints-btn-light inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-xs font-mono font-bold uppercase tracking-[0.18em] transition-all duration-150 cursor-pointer shrink-0 whitespace-nowrap"
            >
              <span>Try the Typeface</span>
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          02 — TYPEFACE CONCEPT & AUTHENTIC GLYPH SET SPECIMEN
          ========================================================================= */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 flex flex-col gap-5">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
            {isPt ? '01 — Conceito Tipográfico' : '01 — Typeface Concept'}
          </span>
          <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0F1115]">
            {isPt ? 'Entre a geometria e o movimento.' : 'Between geometric structure and motion.'}
          </h3>
          <p className="text-base text-neutral-700 font-light leading-relaxed">
            {isPt
              ? 'O princípio estrutural da fonte TWO POINTS parte da ligação direta entre pontos opostos dentro de uma grelha modular rigorosa. Esse equilíbrio entre tensão geométrica e simplicidade gráfica confere à letra uma presença marcante em cartazes, títulos e sistemas dinâmicos.'
              : 'The structural principle behind TWO POINTS starts from connecting opposing anchor points inside a modular grid. That balance between geometric tension and graphic clarity gives each glyph strong presence across posters, headlines and kinetic compositions.'}
          </p>
          <p className="text-sm text-neutral-600 font-light leading-relaxed">
            {isPt
              ? 'Seleciona qualquer caractere ao lado para observar o desenho original sem alterações, importado diretamente de TWOPOINTS-Regular.woff2.'
              : 'Select any character to inspect the unaltered original letterform drawn directly from TWOPOINTS-Regular.woff2.'}
          </p>
        </div>

        <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/90 p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 pb-5">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
                {isPt ? 'Inspeção de Glifo' : 'Glyph Specimen'}
              </span>
              <span className="text-sm font-mono text-neutral-700">
                {isPt ? 'Caractere selecionado:' : 'Selected glyph:'} <strong>{focusedGlyph}</strong>
              </span>
            </div>
            <div className="w-24 h-24 rounded-2xl bg-[#F4F4F6] border border-neutral-200 flex items-center justify-center">
              <span className="font-twopoints text-6xl text-[#0F1115] leading-none select-none">
                {focusedGlyph}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-6 sm:grid-cols-9 gap-2">
            {SAMPLE_GLYPHS.split('').map((glyph) => {
              const active = focusedGlyph === glyph;
              return (
                <button
                  key={glyph}
                  type="button"
                  onClick={() => setFocusedGlyph(glyph)}
                  className={`aspect-square rounded-xl font-twopoints text-xl sm:text-2xl flex items-center justify-center transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'kiber-tab-active'
                      : 'bg-[#F8F8FA] text-[#0F1115] border border-neutral-200/80 hover:border-neutral-900'
                  }`}
                >
                  {glyph}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          03 — INTERACTIVE TYPE PLAYGROUND
          ========================================================================= */}
      <TwoPointsPlayground language={language} />
    </EditorialProjectLayout>
  );
};
