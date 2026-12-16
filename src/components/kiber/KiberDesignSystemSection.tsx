/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import surfboardsBackdropImg from '../../assets/images/kiber_surfboards_backdrop_1797444240120.jpg';

type ButtonVisualState = 'default' | 'hover' | 'pressed';
type TypographyViewport = 'desktop' | 'mobile';

interface DirectionalButtonProps {
  label: string;
  uppercase?: boolean;
  size?: 'hero' | 'compact';
  visualState?: ButtonVisualState;
  interactive?: boolean;
  withInternalArrow?: boolean;
  withExternalChevron?: boolean;
  onClick?: () => void;
}

const ORANGE_FILL: Record<ButtonVisualState, string> = {
  default: '#F07C15',
  hover: '#D9680B',
  pressed: '#B85305',
};

const DirectionalNoseSvg: React.FC<{ fill: string; compact?: boolean }> = ({ fill, compact }) => (
  <svg
    viewBox="0 0 18 48"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={`self-stretch block shrink-0 -ml-[1.5px] ${
      compact ? 'w-[11px]' : 'w-[15px] sm:w-[17px]'
    }`}
    style={{ transition: 'fill 150ms cubic-bezier(0.16, 1, 0.3, 1)' }}
  >
    <path
      d="M 0 0 L 4.5 0 Q 7.4 0 9.6 2.8 L 16.7 21.3 Q 18 24 16.7 26.7 L 9.6 45.2 Q 7.4 48 4.5 48 L 0 48 Z"
      fill={fill}
    />
  </svg>
);

const ExternalChevronSvg: React.FC<{ color: string; compact?: boolean; hovered?: boolean }> = ({
  color,
  compact,
  hovered,
}) => (
  <svg
    viewBox="0 0 14 24"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 transition-transform duration-150 ${
      compact ? 'w-2.5 h-4' : 'w-3.5 h-6'
    } ${hovered ? 'translate-x-1' : ''}`}
  >
    <path
      d="M 3 3.5 L 10.5 12 L 3 20.5"
      stroke={color}
      strokeWidth={3.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const KiberDirectionalButton: React.FC<DirectionalButtonProps> = ({
  label,
  uppercase = false,
  size = 'hero',
  visualState = 'default' as ButtonVisualState,
  interactive = false,
  withInternalArrow = false,
  withExternalChevron = false,
  onClick,
}) => {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  let effectiveState: ButtonVisualState = visualState;
  if (interactive) {
    if (pressed) {
      effectiveState = 'pressed';
    } else if (hovered) {
      effectiveState = 'hover';
    }
  }

  const fill = ORANGE_FILL[effectiveState];
  const isCompact = size === 'compact';

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => interactive && setHovered(true)}
      onMouseLeave={() => {
        if (interactive) {
          setHovered(false);
          setPressed(false);
        }
      }}
      onMouseDown={() => interactive && setPressed(true)}
      onMouseUp={() => interactive && setPressed(false)}
      className={`group inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F07C15] ${
        isCompact ? 'gap-2' : 'gap-2.5'
      } cursor-pointer select-none ${
        effectiveState === 'pressed' ? 'scale-[0.98]' : ''
      }`}
      style={{
        backgroundColor: 'transparent',
        transition: 'transform 150ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <span className="inline-flex items-stretch">
        <span
          className={`font-kiber-display kiber-ds-white-ink inline-flex items-center whitespace-nowrap ${
            uppercase ? 'uppercase tracking-wide' : 'tracking-[0.01em]'
          } ${
            isCompact
              ? 'rounded-l-[10px] pl-3.5 pr-1.5 py-2 text-[11px] font-semibold gap-1.5'
              : 'rounded-l-[14px] pl-6 pr-2.5 py-3 text-sm sm:text-[15px] font-semibold gap-2.5'
          }`}
          style={{
            backgroundColor: fill,
            transition: 'background-color 150ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <span>{label}</span>
          {withInternalArrow && (
            <ArrowRight
              className={`shrink-0 transition-transform duration-150 ${
                isCompact ? 'w-3 h-3' : 'w-4 h-4'
              } ${
                hovered || effectiveState === 'hover' ? 'translate-x-0.5' : ''
              }`}
            />
          )}
        </span>
        <DirectionalNoseSvg fill={fill} compact={isCompact} />
      </span>

      {withExternalChevron && (
        <ExternalChevronSvg
          color={fill}
          compact={isCompact}
          hovered={hovered || effectiveState === 'hover'}
        />
      )}
    </button>
  );
};

interface OverlayButtonProps {
  label: string;
  size?: 'hero' | 'compact';
  visualState?: ButtonVisualState;
  interactive?: boolean;
  onClick?: () => void;
}

const KiberOverlayButton: React.FC<OverlayButtonProps> = ({
  label,
  size = 'hero',
  visualState = 'default' as ButtonVisualState,
  interactive = false,
  onClick,
}) => {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  let effectiveState: ButtonVisualState = visualState;
  if (interactive) {
    if (pressed) {
      effectiveState = 'pressed';
    } else if (hovered) {
      effectiveState = 'hover';
    }
  }

  const stateClass =
    effectiveState === 'pressed'
      ? 'kiber-ds-overlay-pressed scale-[0.98]'
      : effectiveState === 'hover'
        ? 'kiber-ds-overlay-hover'
        : 'kiber-ds-overlay-default';

  const isCompact = size === 'compact';

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => interactive && setHovered(true)}
      onMouseLeave={() => {
        if (interactive) {
          setHovered(false);
          setPressed(false);
        }
      }}
      onMouseDown={() => interactive && setPressed(true)}
      onMouseUp={() => interactive && setPressed(false)}
      className={`font-kiber-display kiber-ds-white-ink backdrop-blur-[4px] inline-flex items-center justify-center whitespace-nowrap cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${stateClass} ${
        isCompact
          ? 'rounded-[10px] px-3.5 py-2 text-[11px] font-semibold'
          : 'rounded-xl px-6 py-3 text-sm sm:text-[15px] font-semibold'
      }`}
      style={{
        transition:
          'background-color 150ms cubic-bezier(0.16, 1, 0.3, 1), border-color 150ms cubic-bezier(0.16, 1, 0.3, 1), transform 150ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <span>{label}</span>
    </button>
  );
};

export const KiberDesignSystemSection: React.FC = () => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [typographyViewport, setTypographyViewport] = useState<TypographyViewport>('desktop');

  const [primaryPreviewState, setPrimaryPreviewState] = useState<ButtonVisualState>('default');
  const [overlayPreviewState, setOverlayPreviewState] = useState<ButtonVisualState>('default');
  const [chevronPreviewState, setChevronPreviewState] = useState<ButtonVisualState>('default');
  const [navPreviewState, setNavPreviewState] = useState<ButtonVisualState>('default');

  const handleCopyHex = (hex: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    window.setTimeout(() => {
      setCopiedHex((curr) => (curr === hex ? null : curr));
    }, 1400);
  };

  const colourPalette = [
    {
      name: 'Energetic Orange',
      tag: 'Accent',
      hex: '#F07C15',
      description: 'Primary actions, highlights and brand personality.',
      swatchBg: '#F07C15',
      hasInnerBorder: false,
    },
    {
      name: 'Light Neutral',
      tag: 'Base',
      hex: '#F7F8FB',
      description: 'Backgrounds, content areas and negative space.',
      swatchBg: '#F7F8FB',
      hasInnerBorder: true,
    },
    {
      name: 'Dark Primary',
      tag: 'Ink',
      hex: '#18181B',
      description: 'Headings, body text and key information.',
      swatchBg: '#18181B',
      hasInnerBorder: false,
    },
    {
      name: 'Supporting Neutral',
      tag: 'Surface',
      hex: '#FFFFFF',
      secondaryHex: '#E5E7EB',
      description: 'Card surfaces, secondary information and subtle dividers.',
      swatchBg: '#E5E7EB',
      hasInnerBorder: true,
    },
  ];

  const componentSpecs = [
    { label: 'Typeface', value: 'Fredoka (buttons & display) · Manrope (UI & body)' },
    { label: 'Font Weight', value: 'SemiBold (600) – Bold (700) on CTA labels' },
    {
      label: 'Shape & Geometry',
      value: 'Rounded left corners with directional pointed right edge (rounded rectangle on Secondary Overlay)',
    },
    {
      label: 'Padding & Spacing',
      value: 'Horizontal ~2× vertical proportion; preserved spacing separating Chevron CTA from external chevron',
    },
    {
      label: 'Border Radius',
      value: 'Rounded top-left and bottom-left corners on directional CTAs; uniform rounded corners on Overlay CTA',
    },
    {
      label: 'Icon Positioning',
      value: 'Independent white arrow inside Primary & Navigation CTAs; separate orange chevron outside Chevron CTA; none on Overlay',
    },
    {
      label: 'Colour Usage',
      value: 'Energetic Orange (#F07C15) with white ink; translucent dark fill with thin white border over photography',
    },
    {
      label: 'Interaction States',
      value: 'Default, Hover and Pressed with immediate colour and directional feedback',
    },
    {
      label: 'Component Variants',
      value: 'Primary CTA, Secondary Overlay, Chevron CTA and Navigation CTA',
    },
  ];

  const keyDesignDecisions = [
    'Consistent visual hierarchy across the website.',
    'Distinctive custom geometry inspired by movement and surf culture.',
    'Reusable components adapted to different contexts and levels of emphasis.',
    'Interaction feedback that supports clear and intuitive navigation.',
  ];

  return (
    <div className="kiber-ds-canvas w-full rounded-2xl sm:rounded-3xl border p-6 sm:p-10 flex flex-col gap-10">
      {/* Main Desktop 2-Column Split: Foundations Left (4) + Button System Right (8) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN — Editorial Intro, Colour Palette & Typography System */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Section Header */}
          <div className="flex flex-col gap-2.5 px-1">
            <span className="kiber-ds-subtle text-[11px] font-mono font-semibold uppercase tracking-[0.2em]">
              Design System
            </span>
            <h3 className="kiber-ds-ink text-2xl sm:text-3xl font-bold tracking-tight leading-[1.15]">
              Design System &amp; UI Components
            </h3>
            <p className="kiber-ds-muted text-sm leading-relaxed font-normal">
              The visual system that gives consistency to the Kiber website, including colours,
              typography and reusable interface components.
            </p>
          </div>

          {/* 02. Colour Palette */}
          <div className="kiber-ds-card rounded-2xl border p-6 flex flex-col gap-5">
            <div className="kiber-ds-divider flex items-baseline justify-between gap-2 pb-3 border-b">
              <h4 className="kiber-ds-ink text-lg font-bold tracking-tight">Colour Palette</h4>
              <span className="kiber-ds-subtle text-[11px] font-mono uppercase tracking-[0.16em]">
                4 Tokens
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {colourPalette.map((item) => {
                const isCopied = copiedHex === item.hex;
                return (
                  <div key={item.name} className="flex items-start gap-3.5">
                    <button
                      type="button"
                      onClick={() => handleCopyHex(item.hex)}
                      title={`Copy ${item.hex}`}
                      aria-label={`Copy ${item.name} colour ${item.hex}`}
                      className={`w-12 h-12 rounded-xl shrink-0 cursor-pointer transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97] ${
                        item.hasInnerBorder ? 'border border-neutral-300/90' : ''
                      }`}
                      style={{ backgroundColor: item.swatchBg }}
                    />
                    <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="kiber-ds-ink text-sm font-bold leading-snug">
                          {item.name}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyHex(item.hex)}
                          className="kiber-ds-subtle inline-flex items-center gap-1 text-[11px] font-mono tabular-nums cursor-pointer hover:opacity-80"
                          style={{ backgroundColor: 'transparent' }}
                        >
                          <span>
                            {item.hex}
                            {item.secondaryHex ? ` / ${item.secondaryHex}` : ''}
                          </span>
                          {isCopied ? (
                            <Check className="w-3 h-3 kiber-ds-accent" />
                          ) : (
                            <Copy className="w-3 h-3 opacity-60" />
                          )}
                        </button>
                      </div>
                      <p className="kiber-ds-muted text-xs leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 03. Typography System */}
          <div className="kiber-ds-card rounded-2xl border p-6 flex flex-col gap-6">
            <div className="kiber-ds-divider flex flex-wrap items-center justify-between gap-2 pb-3 border-b">
              <h4 className="kiber-ds-ink text-lg font-bold tracking-tight">Typography</h4>
              <div className="kiber-ds-subcard inline-flex items-center p-0.5 rounded-lg border">
                {(['desktop', 'mobile'] as const).map((mode) => {
                  const active = typographyViewport === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setTypographyViewport(mode)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium capitalize transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        active ? 'kiber-tab-active' : 'kiber-ds-muted'
                      }`}
                    >
                      {mode}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fredoka Specimen */}
            <div className="kiber-ds-divider flex flex-col gap-3 pb-5 border-b">
              <div className="flex items-baseline gap-4">
                <span className="kiber-ds-ink font-kiber-display text-5xl font-bold leading-none shrink-0">
                  Aa
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="kiber-ds-ink font-kiber-display text-lg font-bold leading-tight">
                    Fredoka
                  </span>
                  <span className="kiber-ds-muted font-kiber-body text-xs leading-relaxed">
                    Used for headings, buttons, promotional messages and price highlights.
                  </span>
                </div>
              </div>
              <div className="kiber-ds-subcard rounded-xl border p-3.5 flex flex-col gap-2">
                <p className="kiber-ds-ink font-kiber-display text-xs sm:text-[13px] font-medium tracking-wide break-words leading-relaxed">
                  ABCDEFGHIJKLMNOPQRSTUVWXYZ
                  <br />
                  abcdefghijklmnopqrstuvwxyz · 0123456789 €
                </p>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-kiber-display kiber-ds-muted">
                  <span className="font-medium">Medium 500</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold">SemiBold 600</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-bold">Bold 700</span>
                </div>
              </div>
            </div>

            {/* Manrope Specimen */}
            <div className="kiber-ds-divider flex flex-col gap-3 pb-5 border-b">
              <div className="flex items-baseline gap-4">
                <span className="kiber-ds-ink font-kiber-body text-5xl font-bold leading-none shrink-0">
                  Aa
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="kiber-ds-ink font-kiber-body text-lg font-bold leading-tight">
                    Manrope
                  </span>
                  <span className="kiber-ds-muted font-kiber-body text-xs leading-relaxed">
                    Used for body text, navigation, descriptions and supporting information.
                  </span>
                </div>
              </div>
              <div className="kiber-ds-subcard rounded-xl border p-3.5 flex flex-col gap-2">
                <p className="kiber-ds-ink font-kiber-body text-xs font-normal tracking-wide break-words leading-relaxed">
                  ABCDEFGHIJKLMNOPQRSTUVWXYZ
                  <br />
                  abcdefghijklmnopqrstuvwxyz · 0123456789
                </p>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-kiber-body kiber-ds-muted">
                  <span className="font-normal">Regular 400</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium">Medium 500</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold">SemiBold 600</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-bold">Bold 700</span>
                </div>
              </div>
            </div>

            {/* Responsive Hierarchy Scale */}
            <div className="flex flex-col gap-3">
              <span className="kiber-ds-subtle text-[11px] font-mono uppercase tracking-[0.16em]">
                {typographyViewport === 'desktop'
                  ? 'Hierarchy · Desktop Scale'
                  : 'Hierarchy · Mobile Scale'}
              </span>

              <div className="flex flex-col gap-3">
                <div className="kiber-ds-divider flex items-baseline justify-between gap-2 pb-2.5 border-b">
                  <span
                    className={`kiber-ds-ink font-kiber-display font-bold leading-tight ${
                      typographyViewport === 'desktop' ? 'text-2xl' : 'text-xl'
                    }`}
                  >
                    Catch your first wave
                  </span>
                  <span className="kiber-ds-subtle text-[11px] font-mono shrink-0">
                    Heading
                  </span>
                </div>

                <div className="kiber-ds-divider flex items-baseline justify-between gap-2 pb-2.5 border-b">
                  <span
                    className={`kiber-ds-accent font-kiber-display font-bold tabular-nums leading-tight ${
                      typographyViewport === 'desktop' ? 'text-lg' : 'text-base'
                    }`}
                  >
                    From 30€ / session
                  </span>
                  <span className="kiber-ds-subtle text-[11px] font-mono shrink-0">
                    Price Highlight
                  </span>
                </div>

                <div className="kiber-ds-divider flex items-baseline justify-between gap-2 pb-2.5 border-b">
                  <span
                    className={`kiber-ds-ink font-kiber-display font-medium leading-snug ${
                      typographyViewport === 'desktop' ? 'text-sm' : 'text-xs'
                    }`}
                  >
                    Surf lessons for every level in Matosinhos
                  </span>
                  <span className="kiber-ds-subtle text-[11px] font-mono shrink-0">
                    Promo
                  </span>
                </div>

                <div className="kiber-ds-divider flex items-baseline justify-between gap-2 pb-2.5 border-b">
                  <span
                    className={`kiber-ds-muted font-kiber-body font-normal leading-relaxed ${
                      typographyViewport === 'desktop' ? 'text-sm' : 'text-xs'
                    }`}
                  >
                    Guided by certified coastal coaches with equipment included.
                  </span>
                  <span className="kiber-ds-subtle text-[11px] font-mono shrink-0">
                    Body
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-2">
                  <span className="kiber-ds-ink font-kiber-body text-xs font-semibold">
                    About Us · Services · Contact
                  </span>
                  <span className="kiber-ds-subtle text-[11px] font-mono shrink-0">
                    Navigation
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN — Button System Header, Design Rationale & 2x2 Interactive Button Grid */}
        <div className="lg:col-span-8 kiber-ds-card rounded-2xl border p-6 sm:p-8 flex flex-col gap-7">
          {/* Button System Header + 07. Design Rationale */}
          <div className="kiber-ds-divider grid grid-cols-1 xl:grid-cols-12 gap-5 pb-6 border-b items-start">
            <div className="xl:col-span-4 flex flex-col gap-1">
              <span className="kiber-ds-subtle text-[11px] font-mono font-semibold uppercase tracking-[0.2em]">
                Button System
              </span>
              <h4 className="kiber-ds-ink text-2xl sm:text-3xl font-bold tracking-tight">
                Buttons
              </h4>
            </div>
            <p className="xl:col-span-8 kiber-ds-muted text-sm leading-relaxed font-normal">
              The button system translates Kiber&apos;s dynamic visual identity into a consistent
              family of directional components. Custom geometric shapes reinforce movement and create
              a recognisable visual language, while different button variants establish a clear
              hierarchy between primary, secondary and navigation actions.
            </p>
          </div>

          {/* 2 x 2 Grid of Four Custom Button Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* 1. Primary CTA Button */}
            <div className="kiber-ds-card rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-1">
                <h5 className="kiber-ds-ink text-base font-bold tracking-tight">
                  Primary CTA Button
                </h5>
                <p className="kiber-ds-muted text-xs leading-relaxed">
                  Main actions for content exploration and booking pathways (e.g. View Lesson Packs).
                </p>
              </div>

              <div className="kiber-ds-subcard rounded-xl border py-7 px-4 flex items-center justify-center min-h-[112px]">
                <KiberDirectionalButton
                  label="View Lesson Packs"
                  visualState={primaryPreviewState}
                  interactive
                  withInternalArrow
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="grid grid-cols-3 gap-2 text-center">
                  {(['default', 'hover', 'pressed'] as const).map((st) => (
                    <div key={st} className="flex flex-col items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPrimaryPreviewState(st)}
                        className={`text-[11px] font-mono capitalize cursor-pointer ${
                          primaryPreviewState === st
                            ? 'kiber-ds-ink font-semibold underline underline-offset-4'
                            : 'kiber-ds-subtle'
                        }`}
                        style={{ backgroundColor: 'transparent' }}
                      >
                        {st}
                      </button>
                      <KiberDirectionalButton
                        label="Lesson Packs"
                        size="compact"
                        visualState={st}
                        withInternalArrow
                        onClick={() => setPrimaryPreviewState(st)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 2. Secondary Overlay Button (Over Real Surfboard Photography) */}
            <div className="kiber-ds-card rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-1">
                <h5 className="kiber-ds-ink text-base font-bold tracking-tight">
                  Secondary Overlay Button
                </h5>
                <p className="kiber-ds-muted text-xs leading-relaxed">
                  Complementary actions placed over photography with a translucent dark fill and
                  thin white border (e.g. View Lessons).
                </p>
              </div>

              {/* Surfboard Photography Hero Context */}
              <div className="relative rounded-xl overflow-hidden min-h-[112px] flex items-center justify-center p-4 bg-neutral-900">
                <img
                  src={surfboardsBackdropImg}
                  alt="Surfboards lined up in daylight supporting the Secondary Overlay button contrast"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/25"
                />
                <div className="relative z-10">
                  <KiberOverlayButton
                    label="View Lessons"
                    visualState={overlayPreviewState}
                    interactive
                  />
                </div>
              </div>

              {/* Default / Hover / Pressed on Surfboard Detail Strip (keeps white border crisp) */}
              <div className="grid grid-cols-3 gap-2 text-center">
                {(['default', 'hover', 'pressed'] as const).map((st) => (
                  <div key={st} className="flex flex-col items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setOverlayPreviewState(st)}
                      className={`text-[11px] font-mono capitalize cursor-pointer ${
                        overlayPreviewState === st
                          ? 'kiber-ds-ink font-semibold underline underline-offset-4'
                          : 'kiber-ds-subtle'
                      }`}
                      style={{ backgroundColor: 'transparent' }}
                    >
                      {st}
                    </button>
                    <div className="relative w-full rounded-xl overflow-hidden py-2 px-1 flex items-center justify-center bg-neutral-800">
                      <img
                        src={surfboardsBackdropImg}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover opacity-70"
                      />
                      <div className="relative z-10">
                        <KiberOverlayButton
                          label="View Lessons"
                          size="compact"
                          visualState={st}
                          onClick={() => setOverlayPreviewState(st)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Chevron CTA Button */}
            <div className="kiber-ds-card rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-1">
                <h5 className="kiber-ds-ink text-base font-bold tracking-tight">
                  Chevron CTA Button
                </h5>
                <p className="kiber-ds-muted text-xs leading-relaxed">
                  Section highlights and institutional links featuring a separated external orange
                  chevron (e.g. MEET OUR STAFF).
                </p>
              </div>

              <div className="kiber-ds-subcard rounded-xl border py-7 px-4 flex items-center justify-center min-h-[112px]">
                <KiberDirectionalButton
                  label="MEET OUR STAFF"
                  uppercase
                  visualState={chevronPreviewState}
                  interactive
                  withExternalChevron
                />
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                {(['default', 'hover', 'pressed'] as const).map((st) => (
                  <div key={st} className="flex flex-col items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setChevronPreviewState(st)}
                      className={`text-[11px] font-mono capitalize cursor-pointer ${
                        chevronPreviewState === st
                          ? 'kiber-ds-ink font-semibold underline underline-offset-4'
                          : 'kiber-ds-subtle'
                      }`}
                      style={{ backgroundColor: 'transparent' }}
                    >
                      {st}
                    </button>
                    <KiberDirectionalButton
                      label="OUR STAFF"
                      uppercase
                      size="compact"
                      visualState={st}
                      withExternalChevron
                      onClick={() => setChevronPreviewState(st)}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Navigation CTA Button */}
            <div className="kiber-ds-card rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-1">
                <h5 className="kiber-ds-ink text-base font-bold tracking-tight">
                  Navigation CTA Button
                </h5>
                <p className="kiber-ds-muted text-xs leading-relaxed">
                  Compact directional action anchored in the main navigation bar (e.g. BOOK NOW).
                </p>
              </div>

              <div className="kiber-ds-subcard rounded-xl border py-7 px-4 flex items-center justify-center min-h-[112px]">
                <KiberDirectionalButton
                  label="BOOK NOW"
                  uppercase
                  visualState={navPreviewState}
                  interactive
                  withInternalArrow
                />
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                {(['default', 'hover', 'pressed'] as const).map((st) => (
                  <div key={st} className="flex flex-col items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setNavPreviewState(st)}
                      className={`text-[11px] font-mono capitalize cursor-pointer ${
                        navPreviewState === st
                          ? 'kiber-ds-ink font-semibold underline underline-offset-4'
                          : 'kiber-ds-subtle'
                      }`}
                      style={{ backgroundColor: 'transparent' }}
                    >
                      {st}
                    </button>
                    <KiberDirectionalButton
                      label="BOOK NOW"
                      uppercase
                      size="compact"
                      visualState={st}
                      withInternalArrow
                      onClick={() => setNavPreviewState(st)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM ROW — Component Specifications (Left) & Key Design Decisions (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* 06. Component Specifications */}
        <div className="lg:col-span-7 kiber-ds-card rounded-2xl border p-6 sm:p-8 flex flex-col gap-5">
          <div className="kiber-ds-divider flex items-baseline justify-between gap-2 pb-3 border-b">
            <h4 className="kiber-ds-ink text-lg sm:text-xl font-bold tracking-tight">
              Component Specifications
            </h4>
            <span className="kiber-ds-subtle text-[11px] font-mono uppercase tracking-[0.16em]">
              Button Family
            </span>
          </div>

          <dl className="flex flex-col">
            {componentSpecs.map((spec, index) => (
              <div
                key={spec.label}
                className={`grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-2.5 ${
                  index < componentSpecs.length - 1 ? 'kiber-ds-divider border-b' : ''
                }`}
              >
                <dt className="sm:col-span-4 kiber-ds-ink text-xs sm:text-sm font-semibold">
                  {spec.label}
                </dt>
                <dd className="sm:col-span-8 kiber-ds-muted text-xs sm:text-sm leading-relaxed">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* 08. Key Design Decisions */}
        <div className="lg:col-span-5 kiber-ds-card rounded-2xl border p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-5">
            <div className="kiber-ds-divider flex items-baseline justify-between gap-2 pb-3 border-b">
              <h4 className="kiber-ds-ink text-lg sm:text-xl font-bold tracking-tight">
                Key Design Decisions
              </h4>
              <span className="kiber-ds-subtle text-[11px] font-mono uppercase tracking-[0.16em]">
                4 Principles
              </span>
            </div>

            <ul className="flex flex-col gap-4">
              {keyDesignDecisions.map((point, idx) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="kiber-ds-accent font-mono text-xs font-bold tabular-nums pt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="kiber-ds-muted text-sm leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="kiber-ds-subcard rounded-xl border p-4 flex flex-col gap-1">
            <span className="kiber-ds-subtle text-[11px] font-mono uppercase tracking-[0.16em]">
              Interactive Preview Tip
            </span>
            <p className="kiber-ds-muted text-xs leading-relaxed">
              Hover or press any large button component above, or select Default, Hover or Pressed
              to inspect its visual contrast and directional feedback.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
