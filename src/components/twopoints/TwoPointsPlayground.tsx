/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Play,
  Pause,
  Shuffle,
  RotateCcw,
  Maximize2,
  Minimize2,
  Download,
  X,
} from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { Language } from '../../types';
import twoPointsFontUrl from '../../../TWO POINTS Creative Typography/TWOPOINTS-Regular.woff2';

export type PlaygroundMode =
  | 'classic'
  | 'wave'
  | 'circular'
  | 'grid'
  | 'cylinder'
  | 'stretch';

interface PlaygroundConfig {
  mode: PlaygroundMode;
  text: string;
  size: number;
  letterSpacing: number;
  lineHeight: number;
  rotation: number;
  amplitude: number;
  frequency: number;
  speed: number;
  repeats: number;
  textColor: string;
  bgColor: string;
}

interface TwoPointsPlaygroundProps {
  language: Language;
}

const DEFAULT_CONFIG: PlaygroundConfig = {
  mode: 'wave',
  text: 'TWO POINTS',
  size: 92,
  letterSpacing: 6,
  lineHeight: 1.15,
  rotation: 0,
  amplitude: 34,
  frequency: 1.6,
  speed: 1.1,
  repeats: 5,
  textColor: '#FFFFFF',
  bgColor: '#050505',
};

const PRESET_THEMES = [
  { label: 'Noir', bg: '#050505', fg: '#FFFFFF' },
  { label: 'Paper', bg: '#F7F7F5', fg: '#0A0A0B' },
  { label: 'Signal', bg: '#0A0A0B', fg: '#FF431A' },
  { label: 'Poster', bg: '#FF431A', fg: '#0A0A0B' },
  { label: 'Cobalt', bg: '#091540', fg: '#F4F4F0' },
];

const RANDOM_PHRASES = [
  'TWO POINTS',
  'FORM IN MOTION',
  'POINT A TO POINT B',
  'KINETIC TYPE',
  'TWO\nPOINTS',
  'MODULAR GRID',
  'EXPERIMENTAL TYPE',
  'GEOMETRY & RHYTHM',
];

const MODES: { id: PlaygroundMode; label: string; descPt: string; descEn: string }[] = [
  {
    id: 'classic',
    label: 'Classic',
    descPt: 'Composição estática',
    descEn: 'Static composition',
  },
  {
    id: 'wave',
    label: 'Wave',
    descPt: 'Movimento ondulatório',
    descEn: 'Flowing wave motion',
  },
  {
    id: 'circular',
    label: 'Circular',
    descPt: 'Composição orbital',
    descEn: 'Animated orbital rings',
  },
  {
    id: 'grid',
    label: 'Grid',
    descPt: 'Repetição em grelha',
    descEn: 'Modular type matrix',
  },
  {
    id: 'cylinder',
    label: 'Cylinder',
    descPt: 'Projeção cilíndrica 3D',
    descEn: '3D cylindrical projection',
  },
  {
    id: 'stretch',
    label: 'Stretch',
    descPt: 'Distorção e expansão',
    descEn: 'Elastic glyph distortion',
  },
];

function measureLineWidth(
  ctx: CanvasRenderingContext2D,
  line: string,
  letterSpacing: number
): number {
  if (!line.length) return 0;
  let total = 0;
  for (let i = 0; i < line.length; i++) {
    total += ctx.measureText(line[i]).width;
    if (i < line.length - 1) total += letterSpacing;
  }
  return total;
}

function drawSpacedLineCentered(
  ctx: CanvasRenderingContext2D,
  line: string,
  cx: number,
  cy: number,
  letterSpacing: number
) {
  const totalWidth = measureLineWidth(ctx, line, letterSpacing);
  let cursorX = cx - totalWidth / 2;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    const w = ctx.measureText(ch).width;
    ctx.fillText(ch, cursorX + w / 2, cy);
    cursorX += w + letterSpacing;
  }
}

export const TwoPointsPlayground: React.FC<TwoPointsPlaygroundProps> = ({ language }) => {
  const isPt = language === 'pt';
  const prefersReducedMotion = useReducedMotion();

  const [config, setConfig] = useState<PlaygroundConfig>(() => ({
    ...DEFAULT_CONFIG,
    mode: prefersReducedMotion ? 'classic' : 'wave',
  }));
  const [isPlaying, setIsPlaying] = useState<boolean>(() => !prefersReducedMotion);
  const [fontReady, setFontReady] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isExpandedModal, setIsExpandedModal] = useState<boolean>(false);

  const stageWrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const configRef = useRef<PlaygroundConfig>(config);
  const isPlayingRef = useRef<boolean>(isPlaying);
  const timeRef = useRef<number>(0);
  const lastFrameRef = useRef<number>(0);

  useEffect(() => {
    configRef.current = config;
  }, [config]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Load TWOPOINTS-Regular.woff2 explicitly for Canvas rendering fidelity
  useEffect(() => {
    let cancelled = false;
    const ensureFont = async () => {
      try {
        const existing = Array.from(document.fonts).some(
          (f) => f.family.replace(/['"]/g, '') === 'TwoPoints' && f.status === 'loaded'
        );
        if (!existing && typeof FontFace !== 'undefined') {
          const face = new FontFace('TwoPoints', `url("${twoPointsFontUrl}") format("woff2")`);
          const loaded = await face.load();
          document.fonts.add(loaded);
        }
        await document.fonts.ready;
      } catch {
        // CSS @font-face acts as backup
      } finally {
        if (!cancelled) setFontReady(true);
      }
    };
    ensureFont();
    return () => {
      cancelled = true;
    };
  }, []);

  // Browser Fullscreen listener + ESC fallback listener
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsExpandedModal(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const renderScene = useCallback((elapsed: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(300, Math.round(rect.width));
    const height = Math.max(260, Math.round(rect.height));

    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    const cfg = configRef.current;
    const rawLines = (cfg.text.length > 0 ? cfg.text : 'TWO POINTS').split('\n');
    const singleLine = rawLines.join(' ').trim() || 'TWO POINTS';

    // Responsive gentle fit so mobile preview stays proportional without clipping sliders
    const viewportFactor = width < 520 ? Math.max(0.56, width / 640) : 1;
    const fontSize = Math.max(14, cfg.size * viewportFactor);
    const letterSpacing = cfg.letterSpacing * viewportFactor;
    const amplitude = cfg.amplitude * viewportFactor;

    // Paint background
    ctx.fillStyle = cfg.bgColor;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = cfg.textColor;
    ctx.font = `400 ${fontSize}px 'TwoPoints', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const cx = width / 2;
    const cy = height / 2;
    const radRot = (cfg.rotation * Math.PI) / 180;
    const stepY = fontSize * cfg.lineHeight;
    const phase = elapsed * cfg.speed;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(radRot);

    if (cfg.mode === 'classic') {
      const totalRows = cfg.repeats * rawLines.length;
      const startY = -((totalRows - 1) * stepY) / 2;
      let rowIdx = 0;
      for (let rep = 0; rep < cfg.repeats; rep++) {
        for (let l = 0; l < rawLines.length; l++) {
          const y = startY + rowIdx * stepY;
          drawSpacedLineCentered(ctx, rawLines[l], 0, y, letterSpacing);
          rowIdx++;
        }
      }
    } else if (cfg.mode === 'wave') {
      const totalRows = cfg.repeats * rawLines.length;
      const startY = -((totalRows - 1) * stepY) / 2;
      let rowIdx = 0;

      for (let rep = 0; rep < cfg.repeats; rep++) {
        for (let l = 0; l < rawLines.length; l++) {
          const line = rawLines[l];
          const baseY = startY + rowIdx * stepY;
          const totalW = measureLineWidth(ctx, line, letterSpacing);
          let cursorX = -totalW / 2;

          for (let i = 0; i < line.length; i++) {
            const ch = line[i];
            const charW = ctx.measureText(ch).width;
            const charX = cursorX + charW / 2;
            const wavePhase = i * cfg.frequency * 0.48 + rowIdx * 0.65 - phase * 2.1;
            const dy = Math.sin(wavePhase) * amplitude;
            const tilt = Math.cos(wavePhase) * Math.min(0.45, amplitude * 0.0045);

            ctx.save();
            ctx.translate(charX, baseY + dy);
            ctx.rotate(tilt);
            ctx.fillText(ch, 0, 0);
            ctx.restore();

            cursorX += charW + letterSpacing;
          }
          rowIdx++;
        }
      }
    } else if (cfg.mode === 'circular') {
      const rings = Math.max(1, cfg.repeats);
      const baseRadius = Math.min(width, height) * 0.14;
      const ringGap = Math.max(fontSize * 0.72, stepY * 0.75);
      const glyphs = singleLine.split('');

      for (let r = 0; r < rings; r++) {
        const ringRadius = baseRadius + r * ringGap * 0.72;
        const unitAngle = (fontSize * 0.62 + letterSpacing) / Math.max(40, ringRadius);
        const wordsAround = Math.max(1, Math.floor((Math.PI * 2) / (glyphs.length * unitAngle + unitAngle * 1.4)));
        const loopChars: string[] = [];
        for (let w = 0; w < wordsAround; w++) {
          loopChars.push(...glyphs);
          if (w < wordsAround - 1) loopChars.push(' ');
        }
        const totalChars = Math.max(1, loopChars.length);
        const dir = r % 2 === 0 ? 1 : -1;
        const spin = phase * 0.55 * dir;

        for (let i = 0; i < totalChars; i++) {
          const ch = loopChars[i];
          if (ch === ' ') continue;
          const theta = (i / totalChars) * Math.PI * 2 + spin;
          const radialPulse =
            Math.sin(theta * Math.max(1, Math.round(cfg.frequency)) * 2 - phase * 2.2 + r) *
            (amplitude * 0.35);
          const rad = ringRadius + radialPulse;

          ctx.save();
          ctx.translate(Math.cos(theta) * rad, Math.sin(theta) * rad);
          ctx.rotate(theta + Math.PI / 2);
          ctx.fillText(ch, 0, 0);
          ctx.restore();
        }
      }
    } else if (cfg.mode === 'grid') {
      const cols = Math.max(1, Math.min(8, Math.ceil(cfg.repeats * 0.9)));
      const rows = Math.max(1, cfg.repeats);
      const lineW = Math.max(fontSize, measureLineWidth(ctx, singleLine, letterSpacing));
      const cellW = lineW + Math.max(24, fontSize * 0.45 + letterSpacing * 1.5);
      const cellH = Math.max(fontSize * 0.9, stepY);

      const startX = -((cols - 1) * cellW) / 2;
      const startY = -((rows - 1) * cellH) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const wave = Math.sin((c * 0.7 + r * 0.55) * cfg.frequency - phase * 2.0);
          const dx = wave * (amplitude * 0.45);
          const dy = Math.cos((r * 0.75 - c * 0.45) * cfg.frequency + phase * 1.6) * (amplitude * 0.32);
          const cellRot = wave * Math.min(0.3, amplitude * 0.0025);

          ctx.save();
          ctx.translate(startX + c * cellW + dx, startY + r * cellH + dy);
          ctx.rotate(cellRot);
          drawSpacedLineCentered(ctx, singleLine, 0, 0, letterSpacing);
          ctx.restore();
        }
      }
    } else if (cfg.mode === 'cylinder') {
      const rings = Math.max(1, cfg.repeats);
      const glyphs = `${singleLine} · `.split('');
      const ringCount = Math.max(glyphs.length, Math.ceil(22 / Math.max(1, letterSpacing * 0.04 + 0.9)));
      const cylinderRadius = Math.min(width, height) * 0.3 + amplitude * 0.45;
      const startY = -((rings - 1) * stepY * 0.85) / 2;

      interface CylinderGlyph {
        ch: string;
        x: number;
        y: number;
        z: number;
        scaleX: number;
        alpha: number;
      }

      const drawList: CylinderGlyph[] = [];

      for (let r = 0; r < rings; r++) {
        const ringY = startY + r * stepY * 0.85;
        const twistOffset = r * cfg.frequency * 0.28;
        const spin = phase * 1.25 * (r % 2 === 0 ? 1 : 0.85);

        const count = Math.max(glyphs.length, Math.min(48, Math.round(ringCount)));
        for (let i = 0; i < count; i++) {
          const ch = glyphs[i % glyphs.length];
          if (ch === ' ') continue;
          const theta = (i / count) * Math.PI * 2 + twistOffset + spin;
          const radialRipple =
            Math.sin(theta * 2 + r - phase * 1.5) * (amplitude * 0.18);
          const rad = cylinderRadius + radialRipple;
          const x = Math.sin(theta) * rad;
          const z = Math.cos(theta) * rad;
          const depth = (z + rad) / (2 * rad);
          const cosTheta = Math.cos(theta);

          drawList.push({
            ch,
            x,
            y: ringY + Math.sin(theta * cfg.frequency + phase) * (amplitude * 0.08),
            z,
            scaleX: Math.max(0.12, Math.abs(cosTheta)) * (0.72 + depth * 0.36),
            alpha: 0.14 + depth * 0.86,
          });
        }
      }

      drawList.sort((a, b) => a.z - b.z);
      for (const item of drawList) {
        ctx.save();
        ctx.globalAlpha = item.alpha;
        ctx.translate(item.x, item.y);
        ctx.scale(item.scaleX, 0.86 + ((item.z / Math.max(1, cylinderRadius) + 1) * 0.12));
        ctx.fillText(item.ch, 0, 0);
        ctx.restore();
      }
    } else if (cfg.mode === 'stretch') {
      const totalRows = cfg.repeats * rawLines.length;
      const startY = -((totalRows - 1) * stepY) / 2;
      let rowIdx = 0;

      for (let rep = 0; rep < cfg.repeats; rep++) {
        for (let l = 0; l < rawLines.length; l++) {
          const line = rawLines[l];
          const baseY = startY + rowIdx * stepY;

          const glyphMetrics = line.split('').map((ch, i) => {
            const baseW = ctx.measureText(ch).width;
            const wavePhase = i * cfg.frequency * 0.55 + rowIdx * 0.6 - phase * 2.2;
            const stretchFactor = Math.max(
              0.42,
              1 + Math.sin(wavePhase) * (amplitude / 85)
            );
            const verticalFactor = Math.max(
              0.55,
              1 + Math.cos(wavePhase * 0.85) * (amplitude / 130)
            );
            return {
              ch,
              baseW,
              scaledW: baseW * stretchFactor,
              sx: stretchFactor,
              sy: verticalFactor,
            };
          });

          const totalW = glyphMetrics.reduce(
            (sum, g, i) => sum + g.scaledW + (i < glyphMetrics.length - 1 ? letterSpacing : 0),
            0
          );

          let cursorX = -totalW / 2;
          for (const g of glyphMetrics) {
            ctx.save();
            ctx.translate(cursorX + g.scaledW / 2, baseY);
            ctx.scale(g.sx, g.sy);
            ctx.fillText(g.ch, 0, 0);
            ctx.restore();
            cursorX += g.scaledW + letterSpacing;
          }
          rowIdx++;
        }
      }
    }

    ctx.restore();
    ctx.restore();
  }, []);

  // Main animation loop
  useEffect(() => {
    let rafId = 0;

    const tick = (now: number) => {
      if (!lastFrameRef.current) lastFrameRef.current = now;
      const dt = Math.min(0.05, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;

      if (isPlayingRef.current && configRef.current.mode !== 'classic') {
        timeRef.current += dt;
      }

      renderScene(timeRef.current);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [renderScene, fontReady]);

  // Redraw immediately when config changes (especially in paused/classic states)
  useEffect(() => {
    renderScene(timeRef.current);
  }, [config, fontReady, isFullscreen, isExpandedModal, renderScene]);

  const handleRandomize = () => {
    const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    const theme = pick(PRESET_THEMES);
    const animatedModes: PlaygroundMode[] = ['wave', 'circular', 'grid', 'cylinder', 'stretch'];
    const nextMode = pick(animatedModes);
    setConfig({
      mode: nextMode,
      text: pick(RANDOM_PHRASES),
      size: Math.round((56 + Math.random() * 68) / 2) * 2,
      letterSpacing: Math.round(-2 + Math.random() * 20),
      lineHeight: Number((0.9 + Math.random() * 0.65).toFixed(2)),
      rotation: Math.round(-18 + Math.random() * 36),
      amplitude: Math.round((16 + Math.random() * 54) / 2) * 2,
      frequency: Number((0.8 + Math.random() * 2.6).toFixed(1)),
      speed: Number((0.6 + Math.random() * 1.8).toFixed(1)),
      repeats: 2 + Math.floor(Math.random() * 6),
      textColor: theme.fg,
      bgColor: theme.bg,
    });
    if (!prefersReducedMotion) {
      setIsPlaying(true);
    }
  };

  const handleReset = () => {
    timeRef.current = 0;
    setConfig({
      ...DEFAULT_CONFIG,
      mode: prefersReducedMotion ? 'classic' : 'wave',
    });
    setIsPlaying(!prefersReducedMotion);
  };

  const handleToggleFullscreen = async () => {
    if (isFullscreen) {
      try {
        await document.exitFullscreen();
      } catch {
        setIsExpandedModal(false);
      }
      return;
    }
    if (isExpandedModal) {
      setIsExpandedModal(false);
      return;
    }

    const el = stageWrapperRef.current;
    if (el && el.requestFullscreen) {
      try {
        await el.requestFullscreen();
        return;
      } catch {
        // AI Studio iframe policies can block native fullscreen; fallback cleanly
      }
    }
    setIsExpandedModal(true);
  };

  const handleExportPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    renderScene(timeRef.current);
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `two-points-${config.mode}.png`;
    link.href = dataUrl;
    link.click();
  };

  const updateField = <K extends keyof PlaygroundConfig>(key: K, value: PlaygroundConfig[K]) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const activeModeObj = MODES.find((m) => m.id === config.mode) || MODES[0];

  const sliderItems: {
    key: keyof Pick<
      PlaygroundConfig,
      'size' | 'letterSpacing' | 'lineHeight' | 'rotation' | 'amplitude' | 'frequency' | 'speed' | 'repeats'
    >;
    labelPt: string;
    labelEn: string;
    min: number;
    max: number;
    step: number;
    unit?: string;
  }[] = [
    { key: 'size', labelPt: 'Tamanho', labelEn: 'Size', min: 24, max: 200, step: 2, unit: 'px' },
    { key: 'letterSpacing', labelPt: 'Espaçamento entre letras', labelEn: 'Letter Spacing', min: -12, max: 60, step: 1, unit: 'px' },
    { key: 'lineHeight', labelPt: 'Espaçamento entre linhas', labelEn: 'Line Height', min: 0.7, max: 2.4, step: 0.05 },
    { key: 'rotation', labelPt: 'Rotação', labelEn: 'Rotation', min: -180, max: 180, step: 1, unit: '°' },
    { key: 'amplitude', labelPt: 'Amplitude', labelEn: 'Amplitude', min: 0, max: 140, step: 2 },
    { key: 'frequency', labelPt: 'Frequência', labelEn: 'Frequency', min: 0.2, max: 6.0, step: 0.1 },
    { key: 'speed', labelPt: 'Velocidade', labelEn: 'Animation Speed', min: 0.1, max: 4.0, step: 0.1, unit: '×' },
    { key: 'repeats', labelPt: 'Repetições', labelEn: 'Repeats', min: 1, max: 14, step: 1 },
  ];

  return (
    <section
      id="two-points-playground"
      className="scroll-mt-24 flex flex-col gap-8"
    >
      {/* Playground Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
            {isPt ? 'Experiência Interativa' : 'Interactive Type Lab'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0F1115]">
            TWO POINTS — Type Playground
          </h2>
        </div>

        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRandomize}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-neutral-300 hover:border-neutral-900 text-[#0F1115] text-xs font-mono uppercase tracking-wider transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Randomize</span>
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-neutral-300 hover:border-neutral-900 text-[#0F1115] text-xs font-mono uppercase tracking-wider transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-neutral-300 hover:border-neutral-900 text-[#0F1115] text-xs font-mono uppercase tracking-wider transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handleToggleFullscreen}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-neutral-300 hover:border-neutral-900 text-[#0F1115] text-xs font-mono uppercase tracking-wider transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            {isFullscreen || isExpandedModal ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
            <span>Fullscreen</span>
          </button>

          <button
            type="button"
            onClick={handleExportPng}
            className="twopoints-cta-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export PNG</span>
          </button>
        </div>
      </div>

      {/* Main Split Workspace: Wide Canvas Stage (Left 8 cols) + Controls Sidebar (Right 4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Canvas Stage */}
        <div
          ref={stageWrapperRef}
          className={
            isExpandedModal
              ? 'fixed inset-0 z-50 bg-[#050505] flex flex-col p-4 sm:p-6'
              : 'lg:col-span-8 flex flex-col gap-3'
          }
        >
          {isExpandedModal && (
            <div className="flex items-center justify-between gap-4 pb-3 text-white">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em]">
                  TWO POINTS — {activeModeObj.label}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="px-3 py-1.5 rounded-full border border-white/25 text-xs font-mono uppercase text-white cursor-pointer"
                >
                  {isPlaying ? 'Pause' : 'Play'}
                </button>
                <button
                  type="button"
                  onClick={handleExportPng}
                  className="px-3 py-1.5 rounded-full border border-white/25 text-xs font-mono uppercase text-white cursor-pointer"
                >
                  Export PNG
                </button>
                <button
                  type="button"
                  onClick={() => setIsExpandedModal(false)}
                  aria-label="Exit fullscreen"
                  className="p-2 rounded-full border border-white/25 text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          <div
            className={`relative w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-neutral-300/80 ${
              isExpandedModal
                ? 'flex-1 min-h-0'
                : isFullscreen
                  ? 'h-full min-h-screen rounded-none border-none'
                  : 'h-[400px] sm:h-[520px] lg:h-[680px]'
            }`}
          >
            <canvas
              ref={canvasRef}
              aria-label="TWO POINTS Interactive Typography Canvas"
              className="w-full h-full block"
            />

            {isFullscreen && (
              <div className="absolute bottom-5 right-5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="px-3.5 py-1.5 rounded-full bg-black/80 text-white border border-white/20 text-xs font-mono uppercase cursor-pointer"
                >
                  {isPlaying ? 'Pause' : 'Play'}
                </button>
                <button
                  type="button"
                  onClick={handleExportPng}
                  className="px-3.5 py-1.5 rounded-full bg-black/80 text-white border border-white/20 text-xs font-mono uppercase cursor-pointer"
                >
                  Export PNG
                </button>
                <button
                  type="button"
                  onClick={handleToggleFullscreen}
                  className="px-3.5 py-1.5 rounded-full bg-black/80 text-white border border-white/20 text-xs font-mono uppercase cursor-pointer"
                >
                  {isPt ? 'Sair' : 'Exit'}
                </button>
              </div>
            )}
          </div>

          {!isExpandedModal && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-mono text-neutral-500">
              <span>
                {activeModeObj.label} · {isPt ? activeModeObj.descPt : activeModeObj.descEn}
              </span>
              <span className="tabular-nums">
                TWOPOINTS-Regular.woff2 · {config.size}px
              </span>
            </div>
          )}
        </div>

        {/* Control Panel Sidebar (Right on Desktop, Below on Mobile) */}
        <aside className="lg:col-span-4 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/90 p-5 sm:p-6 flex flex-col gap-6">
          {/* 1. Six Visualization Modes */}
          <div className="flex flex-col gap-2.5">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-neutral-500">
              {isPt ? 'Modo de Visualização' : 'Visualization Mode'}
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {MODES.map((m) => {
                const active = config.mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => updateField('mode', m.id)}
                    className={`px-2.5 py-2 rounded-xl text-xs font-mono font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap text-center ${
                      active
                        ? 'kiber-tab-active'
                        : 'bg-[#F4F4F6] text-neutral-700 hover:text-[#0F1115]'
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Text Input */}
          <div className="flex flex-col gap-2 border-t border-neutral-200 pt-5">
            <label
              htmlFor="twopoints-text-input"
              className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-neutral-500"
            >
              {isPt ? 'Texto' : 'Text'}
            </label>
            <textarea
              id="twopoints-text-input"
              rows={2}
              value={config.text}
              onChange={(e) => updateField('text', e.target.value)}
              placeholder="TWO POINTS"
              className="w-full rounded-xl border border-neutral-200 bg-[#FBFBFC] px-3.5 py-2.5 text-sm font-mono text-[#0F1115] placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 resize-y"
            />
          </div>

          {/* 3. Numeric Sliders */}
          <div className="flex flex-col gap-4 border-t border-neutral-200 pt-5">
            {sliderItems.map((item) => {
              const val = config[item.key];
              return (
                <div key={item.key} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor={`tp-slider-${item.key}`}
                      className="font-medium text-[#0F1115]"
                    >
                      {isPt ? item.labelPt : item.labelEn}
                    </label>
                    <span className="font-mono text-neutral-500 tabular-nums">
                      {val}
                      {item.unit ?? ''}
                    </span>
                  </div>
                  <input
                    id={`tp-slider-${item.key}`}
                    type="range"
                    min={item.min}
                    max={item.max}
                    step={item.step}
                    value={val}
                    onChange={(e) => updateField(item.key, Number(e.target.value))}
                    className="w-full accent-[#111118] cursor-pointer h-1.5 bg-neutral-200 rounded-lg"
                  />
                </div>
              );
            })}
          </div>

          {/* 4. Colour Controls (Typography & Background) */}
          <div className="flex flex-col gap-4 border-t border-neutral-200 pt-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="tp-text-color"
                  className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500"
                >
                  {isPt ? 'Cor da Tipografia' : 'Text Color'}
                </label>
                <div className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-[#FBFBFC] px-2.5 py-1.5">
                  <input
                    id="tp-text-color"
                    type="color"
                    value={config.textColor}
                    onChange={(e) => updateField('textColor', e.target.value.toUpperCase())}
                    className="w-7 h-7 rounded-md border border-neutral-300 cursor-pointer p-0 bg-transparent shrink-0"
                  />
                  <span className="text-xs font-mono text-[#0F1115] tabular-nums truncate">
                    {config.textColor}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="tp-bg-color"
                  className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500"
                >
                  {isPt ? 'Cor de Fundo' : 'Background'}
                </label>
                <div className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-[#FBFBFC] px-2.5 py-1.5">
                  <input
                    id="tp-bg-color"
                    type="color"
                    value={config.bgColor}
                    onChange={(e) => updateField('bgColor', e.target.value.toUpperCase())}
                    className="w-7 h-7 rounded-md border border-neutral-300 cursor-pointer p-0 bg-transparent shrink-0"
                  />
                  <span className="text-xs font-mono text-[#0F1115] tabular-nums truncate">
                    {config.bgColor}
                  </span>
                </div>
              </div>
            </div>

            {/* Curated Quick Colour Pairings */}
            <div className="flex flex-wrap items-center gap-1.5">
              {PRESET_THEMES.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() =>
                    setConfig((prev) => ({
                      ...prev,
                      bgColor: preset.bg,
                      textColor: preset.fg,
                    }))
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-neutral-200 bg-[#FBFBFC] hover:border-neutral-900 text-[11px] font-mono text-neutral-700 cursor-pointer transition-colors duration-150"
                >
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full border border-black/15"
                    style={{ backgroundColor: preset.bg }}
                  />
                  <span>{preset.label}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
