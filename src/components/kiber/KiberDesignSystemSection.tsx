/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import surfboardsPhoto from '../../../kiber/storebord.png';

type ButtonVisualState = 'default' | 'hover' | 'pressed';

interface DirectionalButtonProps {
  label: string;
  uppercase?: boolean;
  size?: 'showcase' | 'preview';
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

const DirectionalNoseSvg: React.FC<{ fill: string; preview?: boolean }> = ({
  fill,
  preview,
}) => (
  <svg
    viewBox="0 0 18 48"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={`self-stretch block shrink-0 -ml-[1px] ${
      preview ? 'w-[12px]' : 'w-[15px] sm:w-[17px]'
    }`}
    style={{ transition: 'fill 150ms cubic-bezier(0.16, 1, 0.3, 1)' }}
  >
    <path
      d="M 0 0 L 4.5 0 Q 7.4 0 9.6 2.8 L 16.7 21.3 Q 18 24 16.7 26.7 L 9.6 45.2 Q 7.4 48 4.5 48 L 0 48 Z"
      fill={fill}
    />
  </svg>
);

const ExternalChevronSvg: React.FC<{
  fill: string;
  preview?: boolean;
  hovered?: boolean;
}> = ({ fill, preview, hovered }) => (
  <svg
    viewBox="0 0 20 48"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={`self-stretch block shrink-0 transition-transform duration-150 ${
      preview ? 'w-[13px]' : 'w-[17px] sm:w-[19px]'
    } ${hovered ? 'translate-x-1' : ''}`}
    style={{ transition: 'transform 150ms cubic-bezier(0.16, 1, 0.3, 1)' }}
  >
    <path
      d="M 0.5 0 L 6.2 0 Q 8.6 0 10.4 2.8 L 18.6 21.3 Q 19.8 24 18.6 26.7 L 10.4 45.2 Q 8.6 48 6.2 48 L 0.5 48 L 10.2 26.7 Q 11.4 24 10.2 21.3 Z"
      fill={fill}
    />
  </svg>
);

const KiberDirectionalButton: React.FC<DirectionalButtonProps> = ({
  label,
  uppercase = false,
  size = 'showcase',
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
  const isPreview = size === 'preview';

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
      className={`group inline-flex items-stretch shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F07C15] ${
        isPreview ? 'gap-1.5' : 'gap-2.5'
      } cursor-pointer select-none ${
        effectiveState === 'pressed' ? 'scale-[0.98]' : ''
      }`}
      style={{
        backgroundColor: 'transparent',
        transition: 'transform 150ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <span className="inline-flex items-stretch shrink-0">
        <span
          className={`font-kiber-display kiber-ds-white-ink inline-flex items-center whitespace-nowrap shrink-0 ${
            uppercase ? 'uppercase tracking-[0.03em]' : 'tracking-[0.01em]'
          } ${
            isPreview
              ? 'rounded-l-[10px] pl-3.5 pr-1.5 py-2 text-[12px] font-semibold gap-1.5'
              : 'rounded-l-[13px] pl-6 pr-2.5 py-3 text-[15px] font-semibold gap-2.5'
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
                isPreview ? 'w-3.5 h-3.5' : 'w-4 h-4'
              } ${hovered || effectiveState === 'hover' ? 'translate-x-0.5' : ''}`}
            />
          )}
        </span>
        <DirectionalNoseSvg fill={fill} preview={isPreview} />
      </span>

      {withExternalChevron && (
        <ExternalChevronSvg
          fill={fill}
          preview={isPreview}
          hovered={hovered || effectiveState === 'hover'}
        />
      )}
    </button>
  );
};

interface OverlayButtonProps {
  label: string;
  size?: 'showcase' | 'preview';
  visualState?: ButtonVisualState;
  interactive?: boolean;
  onClick?: () => void;
}

const KiberOverlayButton: React.FC<OverlayButtonProps> = ({
  label,
  size = 'showcase',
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

  const isPreview = size === 'preview';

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
      className={`font-kiber-display kiber-ds-white-ink backdrop-blur-[4px] inline-flex items-center justify-center whitespace-nowrap shrink-0 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${stateClass} ${
        isPreview
          ? 'rounded-[10px] px-4 py-2 text-[12px] font-semibold'
          : 'rounded-xl px-7 py-3 text-[15px] font-semibold'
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
      hex: '#F07C15',
      description: 'Primary actions, highlights and brand personality.',
      swatchBg: '#F07C15',
      hasInnerBorder: false,
    },
    {
      name: 'Light Neutral',
      hex: '#F7F8FB',
      description: 'Backgrounds, content areas and negative space.',
      swatchBg: '#F7F8FB',
      hasInnerBorder: true,
    },
    {
      name: 'Dark Primary',
      hex: '#18181B',
      description: 'Headings, body text and key information.',
      swatchBg: '#18181B',
      hasInnerBorder: false,
    },
    {
      name: 'Supporting Neutral',
      hex: '#FFFFFF',
      secondaryHex: '#E5E7EB',
      description: 'Card surfaces, secondary information and subtle dividers.',
      swatchBg: '#E5E7EB',
      hasInnerBorder: true,
    },
  ];

  const states: ButtonVisualState[] = ['default', 'hover', 'pressed'];

  return (
    <div className="kiber-ds-canvas w-full rounded-2xl sm:rounded-3xl border p-6 sm:p-9 flex flex-col gap-7">
      {/* 1. Design System & UI Components — Title and short introduction */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center">
        <div className="lg:col-span-6 flex items-center gap-3.5">
          <span
            aria-hidden="true"
            className="w-1.5 h-8 rounded-full shrink-0"
            style={{ backgroundColor: '#F07C15' }}
          />
          <h3 className="kiber-ds-ink text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
            Design System &amp; UI Components
          </h3>
        </div>
        <p className="lg:col-span-6 kiber-ds-muted text-sm sm:text-[15px] leading-relaxed font-normal">
          The visual system that gives consistency to the Kiber website, including colours,
          typography and reusable interface components.
        </p>
      </div>

      {/* 2. Button System — Four component cards in a 2 × 2 grid */}
      <div className="kiber-ds-card rounded-2xl border p-5 sm:p-7 flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="kiber-ds-ink text-xl sm:text-2xl font-bold tracking-tight">
            Button System
          </h4>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Card 1: Primary CTA Button */}
          <div className="kiber-ds-card rounded-2xl border p-5 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-1">
              <h5 className="kiber-ds-ink text-base font-bold tracking-tight">
                Primary CTA Button
              </h5>
              <p className="kiber-ds-muted text-xs sm:text-[13px] leading-relaxed">
                Main actions for content exploration and booking (e.g. View Lesson Packs).
              </p>
            </div>

            <div className="kiber-ds-subcard rounded-xl border py-6 px-4 flex items-center justify-center min-h-[96px]">
              <KiberDirectionalButton
                label="View Lesson Packs"
                visualState={primaryPreviewState}
                interactive
                withInternalArrow
              />
            </div>

            <div className="flex flex-wrap items-start justify-center sm:justify-between gap-x-3 gap-y-4">
              {states.map((st) => (
                <div key={st} className="flex flex-col items-center gap-1.5 shrink-0">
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
                    label="View Lesson Packs"
                    size="preview"
                    visualState={st}
                    withInternalArrow
                    onClick={() => setPrimaryPreviewState(st)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Secondary Overlay Button */}
          <div className="kiber-ds-card rounded-2xl border p-5 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-1">
              <h5 className="kiber-ds-ink text-base font-bold tracking-tight">
                Secondary Overlay Button
              </h5>
              <p className="kiber-ds-muted text-xs sm:text-[13px] leading-relaxed">
                Complementary actions placed over photography (e.g. View Lessons).
              </p>
            </div>

            <div
              className="relative rounded-xl overflow-hidden min-h-[96px] flex items-center justify-center p-4"
              style={{ backgroundColor: '#18181B' }}
            >
              <img
                src={surfboardsPhoto}
                alt="Surfboards lined up inside Kiber Surf School behind the Secondary Overlay button"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-[center_78%]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{ backgroundColor: 'rgba(0, 0, 0, 0.28)' }}
              />
              <div className="relative z-10">
                <KiberOverlayButton
                  label="View Lessons"
                  visualState={overlayPreviewState}
                  interactive
                />
              </div>
            </div>

            <div className="flex flex-wrap items-start justify-center sm:justify-between gap-3">
              {states.map((st) => (
                <div
                  key={st}
                  className="flex flex-col items-center gap-1.5 flex-1 min-w-[120px]"
                >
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
                  <div
                    className="relative w-full rounded-xl overflow-hidden py-2 px-2 flex items-center justify-center"
                    style={{ backgroundColor: '#18181B' }}
                  >
                    <img
                      src={surfboardsPhoto}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover object-[center_78%]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{ backgroundColor: 'rgba(0, 0, 0, 0.34)' }}
                    />
                    <div className="relative z-10">
                      <KiberOverlayButton
                        label="View Lessons"
                        size="preview"
                        visualState={st}
                        onClick={() => setOverlayPreviewState(st)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3: Chevron CTA Button */}
          <div className="kiber-ds-card rounded-2xl border p-5 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-1">
              <h5 className="kiber-ds-ink text-base font-bold tracking-tight">
                Chevron CTA Button
              </h5>
              <p className="kiber-ds-muted text-xs sm:text-[13px] leading-relaxed">
                Section highlights and institutional actions (e.g. MEET OUR STAFF).
              </p>
            </div>

            <div className="kiber-ds-subcard rounded-xl border py-6 px-4 flex items-center justify-center min-h-[96px]">
              <KiberDirectionalButton
                label="MEET OUR STAFF"
                uppercase
                visualState={chevronPreviewState}
                interactive
                withExternalChevron
              />
            </div>

            <div className="flex flex-wrap items-start justify-center sm:justify-between gap-x-3 gap-y-4">
              {states.map((st) => (
                <div key={st} className="flex flex-col items-center gap-1.5 shrink-0">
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
                    label="MEET OUR STAFF"
                    uppercase
                    size="preview"
                    visualState={st}
                    withExternalChevron
                    onClick={() => setChevronPreviewState(st)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Card 4: Navigation CTA Button */}
          <div className="kiber-ds-card rounded-2xl border p-5 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-1">
              <h5 className="kiber-ds-ink text-base font-bold tracking-tight">
                Navigation CTA Button
              </h5>
              <p className="kiber-ds-muted text-xs sm:text-[13px] leading-relaxed">
                Key action in the main navigation bar (e.g. BOOK NOW).
              </p>
            </div>

            <div className="kiber-ds-subcard rounded-xl border py-6 px-4 flex items-center justify-center min-h-[96px]">
              <KiberDirectionalButton
                label="BOOK NOW"
                uppercase
                visualState={navPreviewState}
                interactive
                withInternalArrow
              />
            </div>

            <div className="flex flex-wrap items-start justify-center sm:justify-between gap-x-3 gap-y-4">
              {states.map((st) => (
                <div key={st} className="flex flex-col items-center gap-1.5 shrink-0">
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
                    size="preview"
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

      {/* 3. Colour Palette — Four equally sized swatches in a horizontal row */}
      <div className="kiber-ds-card rounded-2xl border p-5 sm:p-7 flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="kiber-ds-ink text-xl font-bold tracking-tight">Colour Palette</h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {colourPalette.map((item) => {
            const isCopied = copiedHex === item.hex;
            return (
              <div key={item.name} className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => handleCopyHex(item.hex)}
                  title={`Copy ${item.hex}`}
                  aria-label={`Copy ${item.name} colour ${item.hex}`}
                  className={`w-full h-14 rounded-xl cursor-pointer transition-transform duration-150 hover:scale-[1.015] active:scale-[0.985] ${
                    item.hasInnerBorder ? 'border border-neutral-300/90' : ''
                  }`}
                  style={{ backgroundColor: item.swatchBg }}
                />

                <div className="flex flex-col gap-1">
                  <span className="kiber-ds-ink text-sm font-bold leading-snug">
                    {item.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyHex(item.hex)}
                    className="kiber-ds-subtle inline-flex items-center gap-1.5 text-xs font-mono tabular-nums cursor-pointer hover:opacity-80 self-start"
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
                  <p className="kiber-ds-muted text-xs leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Typography — Fredoka and Manrope side by side */}
      <div className="kiber-ds-card rounded-2xl border p-5 sm:p-7 flex flex-col gap-5">
        <h4 className="kiber-ds-ink text-xl font-bold tracking-tight">Typography</h4>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Fredoka Card */}
          <div className="kiber-ds-subcard rounded-2xl border p-5 flex flex-col justify-between gap-4">
            <div className="flex items-start gap-5">
              <span className="kiber-ds-ink font-kiber-display text-5xl sm:text-6xl font-bold leading-none shrink-0">
                Aa
              </span>
              <div className="flex flex-col gap-1 min-w-0">
                <span className="kiber-ds-ink font-kiber-display text-xl font-bold leading-tight">
                  Fredoka
                </span>
                <p className="kiber-ds-muted font-kiber-body text-xs sm:text-[13px] leading-relaxed">
                  Headings, buttons, promotional messages and price highlights.
                </p>
              </div>
            </div>

            <div className="kiber-ds-divider border-t pt-3.5 flex flex-col gap-2">
              <p className="kiber-ds-ink font-kiber-display text-xs sm:text-[13px] font-medium tracking-wide break-words leading-relaxed">
                ABCDEFGHIJKLMNOPQRSTUVWXYZ
                <br />
                abcdefghijklmnopqrstuvwxyz · 0123456789 €
              </p>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-kiber-display kiber-ds-muted">
                <span className="font-normal">400</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium">500</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold">600</span>
                <span aria-hidden="true">·</span>
                <span className="font-bold">700</span>
              </div>
            </div>
          </div>

          {/* Manrope Card */}
          <div className="kiber-ds-subcard rounded-2xl border p-5 flex flex-col justify-between gap-4">
            <div className="flex items-start gap-5">
              <span className="kiber-ds-ink font-kiber-body text-5xl sm:text-6xl font-bold leading-none shrink-0">
                Aa
              </span>
              <div className="flex flex-col gap-1 min-w-0">
                <span className="kiber-ds-ink font-kiber-body text-xl font-bold leading-tight">
                  Manrope
                </span>
                <p className="kiber-ds-muted font-kiber-body text-xs sm:text-[13px] leading-relaxed">
                  Body text, navigation, descriptions and supporting information.
                </p>
              </div>
            </div>

            <div className="kiber-ds-divider border-t pt-3.5 flex flex-col gap-2">
              <p className="kiber-ds-ink font-kiber-body text-xs sm:text-[13px] font-normal tracking-wide break-words leading-relaxed">
                ABCDEFGHIJKLMNOPQRSTUVWXYZ
                <br />
                abcdefghijklmnopqrstuvwxyz · 0123456789
              </p>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-kiber-body kiber-ds-muted">
                <span className="font-light">300</span>
                <span aria-hidden="true">·</span>
                <span className="font-normal">400</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium">500</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold">600</span>
                <span aria-hidden="true">·</span>
                <span className="font-bold">700</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
