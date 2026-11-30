import type { Suit } from '../../data/tarot-meta';
import {
  TAROT_CRIMSON,
  TAROT_GOLD,
  TAROT_GOLD_BRIGHT,
  TAROT_GOLD_DEEP,
  TAROT_INDIGO,
  TAROT_INDIGO_SOFT,
  TAROT_INK,
  TAROT_OCHRE,
  TAROT_PARCHMENT_LIGHT,
  TAROT_SAGE,
  TAROT_SAGE_SOFT,
} from './tarot-palette';

const ACCENT = 'var(--accent, var(--color-gold))';

export interface SuitIconProps {
  suit: Suit;
  variant?: 'full' | 'pip';
  scale?: number;
}

const PIP_SCALE = 0.42;
const FULL_SCALE = 1;

export function SuitIcon({ suit, variant = 'full', scale }: SuitIconProps) {
  const s = scale ?? (variant === 'pip' ? PIP_SCALE : FULL_SCALE);
  return (
    <g transform={`scale(${s})`}>
      {suit === 'wands' && <WandIcon />}
      {suit === 'cups' && <CupIcon />}
      {suit === 'swords' && <SwordIcon />}
      {suit === 'pentacles' && <PentacleIcon />}
    </g>
  );
}

/** ワンド（杖）: 芽吹く若葉と炎の冠を宿す彫刻の杖 */
function WandIcon() {
  return (
    <g stroke-linecap="round" stroke-linejoin="round">
      {/* 杖本体 */}
      <path
        d="M-2 -5 L2 -5 L1.4 17 L-1.4 17 Z"
        fill={TAROT_OCHRE}
        stroke={TAROT_INK}
        stroke-width={0.65}
      />
      <line x1="-0.4" y1="-4" x2="-0.4" y2="16" stroke={TAROT_GOLD_BRIGHT} stroke-width={0.45} opacity="0.7" />
      {/* 節の装飾リング */}
      <path d="M-2.4 2 H2.4 M-2.1 9 H2.1" stroke={TAROT_GOLD_DEEP} stroke-width={0.8} />
      {/* 芽吹く若葉 */}
      <path
        d="M-1.8 4 Q-7 2 -6.5 -2 Q-2.8 -1 -1.8 3 Z"
        fill={TAROT_SAGE_SOFT}
        stroke={TAROT_SAGE}
        stroke-width={0.55}
      />
      <path
        d="M1.8 7 Q7 5 6.5 1 Q2.8 2 1.8 6 Z"
        fill={TAROT_SAGE_SOFT}
        stroke={TAROT_SAGE}
        stroke-width={0.55}
      />
      <path
        d="M-1.5 12 Q-5.5 11 -5 8 Q-2.2 8.8 -1.5 11.5 Z"
        fill={TAROT_SAGE}
        stroke={TAROT_INK}
        stroke-width={0.4}
      />
      {/* 炎の穂先 */}
      <path
        d="M0 -18 C4.5 -13 6 -8 0 -4.5 C-6 -8 -4.5 -13 0 -18 Z"
        fill={ACCENT}
        stroke={TAROT_CRIMSON}
        stroke-width={0.65}
      />
      <path
        d="M0 -14 C2.2 -10.5 2.6 -7.8 0 -5.6 C-2.6 -7.8 -2.2 -10.5 0 -14 Z"
        fill={TAROT_GOLD_BRIGHT}
      />
      {/* 石突 */}
      <ellipse cx="0" cy="17.5" rx="3.4" ry="1.2" fill={TAROT_GOLD} stroke={TAROT_INK} stroke-width={0.5} />
    </g>
  );
}

/** カップ（聖杯）: 蓮華紋と満ちる水を湛えた装飾聖杯 */
function CupIcon() {
  return (
    <g stroke-linecap="round" stroke-linejoin="round">
      {/* 水の煌めき */}
      <ellipse cx="0" cy="-10" rx="8.8" ry="2.2" fill={TAROT_INDIGO_SOFT} stroke={TAROT_GOLD_DEEP} stroke-width={0.55} />
      <path d="M-4 -10 Q0 -11.5 4 -10" fill="none" stroke={TAROT_PARCHMENT_LIGHT} stroke-width={0.5} opacity="0.8" />
      {/* 杯の胴 */}
      <path
        d="M-9 -10 C-9 -1 -5.5 4.5 0 5.5 C5.5 4.5 9 -1 9 -10 C4 -8.2 -4 -8.2 -9 -10 Z"
        fill={ACCENT}
        fill-opacity="0.82"
        stroke={TAROT_INK}
        stroke-width={0.65}
      />
      {/* 蓮華のレリーフ */}
      <path
        d="M-5.5 -6.5 Q0 -1 5.5 -6.5 M0 -7.5 V3.5"
        fill="none"
        stroke={TAROT_GOLD_BRIGHT}
        stroke-width={0.55}
        opacity="0.85"
      />
      <circle cx="0" cy="-3" r="1.4" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_GOLD_DEEP} stroke-width={0.35} />
      {/* ステムと節 */}
      <path d="M-1.7 5.2 L1.7 5.2 L2.4 12 L-2.4 12 Z" fill={TAROT_GOLD} stroke={TAROT_INK} stroke-width={0.6} />
      <ellipse cx="0" cy="8.2" rx="3.2" ry="1.3" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_INK} stroke-width={0.5} />
      {/* 台座 */}
      <path
        d="M-7.5 14.2 Q0 10.5 7.5 14.2 Q0 16 -7.5 14.2 Z"
        fill={TAROT_GOLD}
        stroke={TAROT_INK}
        stroke-width={0.6}
      />
      {/* 雫のアクセント */}
      <path d="M0 -15.5 C1.3 -13.5 1.3 -12.3 0 -12.3 C-1.3 -12.3 -1.3 -13.5 0 -15.5 Z" fill={TAROT_INDIGO_SOFT} opacity="0.85" />
    </g>
  );
}

/** ソード（剣）: 樋入り両刃とアールヌーボー風の曲線鍔を持つ儀礼剣 */
function SwordIcon() {
  return (
    <g stroke-linecap="round" stroke-linejoin="round">
      {/* 刀身 */}
      <path
        d="M0 -19 L2.6 -14 L1.8 4.5 L-1.8 4.5 L-2.6 -14 Z"
        fill={TAROT_PARCHMENT_LIGHT}
        stroke={TAROT_INDIGO}
        stroke-width={0.7}
      />
      {/* 片面の陰影 */}
      <path d="M0 -19 L2.6 -14 L1.8 4.5 L0 4.5 Z" fill={ACCENT} fill-opacity="0.45" />
      {/* 樋（中央線） */}
      <line x1="0" y1="-16" x2="0" y2="3.5" stroke={TAROT_INDIGO} stroke-width={0.55} />
      {/* 装飾鍔（クロスガード） */}
      <path
        d="M-9.5 3 C-6.5 6.8 -3 5.5 0 6.8 C3 5.5 6.5 6.8 9.5 3 C7.2 3.8 4 4.2 0 4.2 C-4 4.2 -7.2 3.8 -9.5 3 Z"
        fill={TAROT_GOLD}
        stroke={TAROT_INK}
        stroke-width={0.6}
      />
      <circle cx="0" cy="5.4" r="1.4" fill={ACCENT} stroke={TAROT_INK} stroke-width={0.45} />
      {/* 柄（グリップ） */}
      <rect x="-1.6" y="6.8" width="3.2" height="7.4" rx="0.7" fill={TAROT_INDIGO} stroke={TAROT_INK} stroke-width={0.55} />
      <path d="M-1.5 8.8 L1.5 9.8 M-1.5 11.2 L1.5 12.2" stroke={TAROT_GOLD_BRIGHT} stroke-width={0.5} />
      {/* ポンメル */}
      <path d="M0 14.2 L2.8 16.6 L0 19 L-2.8 16.6 Z" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_INK} stroke-width={0.55} />
    </g>
  );
}

/** ペンタクル（金貨）: 粒金縁取りと五芒星を刻んだアンティーク金貨 */
function PentacleIcon() {
  const r = 9.5;
  const innerR = 7.8;
  const points = Array.from({ length: 5 }, (_, i) => {
    const outer = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    const inner = outer + Math.PI / 5;
    return {
      ox: Math.cos(outer) * 7.2,
      oy: Math.sin(outer) * 7.2,
      ix: Math.cos(inner) * 2.9,
      iy: Math.sin(inner) * 2.9,
    };
  });
  const starPath =
    points
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.ox.toFixed(1)} ${p.oy.toFixed(1)} L${p.ix.toFixed(1)} ${p.iy.toFixed(1)}`)
      .join(' ') + ' Z';

  return (
    <g stroke-linecap="round" stroke-linejoin="round">
      {/* 金貨地 */}
      <circle cx="0" cy="0" r={r} fill={TAROT_GOLD_BRIGHT} stroke={TAROT_INK} stroke-width={0.7} />
      <circle cx="0" cy="0" r={innerR} fill={TAROT_PARCHMENT_LIGHT} fill-opacity="0.45" stroke={TAROT_GOLD_DEEP} stroke-width={0.55} />
      {/* 五芒星 */}
      <path d={starPath} fill={ACCENT} fill-opacity="0.72" stroke={TAROT_INK} stroke-width={0.6} />
      {/* 中央花芯 */}
      <circle cx="0" cy="0" r="1.7" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_INK} stroke-width={0.45} />
      {/* 外周の5点装飾 */}
      {points.map((p, i) => (
        <circle
          key={i}
          cx={(p.ox * 1.16).toFixed(1)}
          cy={(p.oy * 1.16).toFixed(1)}
          r="0.55"
          fill={TAROT_SAGE}
        />
      ))}
    </g>
  );
}
