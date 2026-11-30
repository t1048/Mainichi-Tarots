import type { TarotCard, Suit } from '../../data/tarot-meta';
import { romanize } from '../../lib/format';
import { MajorGlyph } from './tarot-major-glyphs';
import { MinorCourtGlyph, MinorPipsAbsolute } from './tarot-minor-pips';
import {
  TAROT_GOLD,
  TAROT_GOLD_BRIGHT,
  TAROT_GOLD_DEEP,
  TAROT_INK,
  TAROT_INK_SOFT,
  TAROT_PARCHMENT_LIGHT,
  TAROT_SERIF,
} from './tarot-palette';
import { SuitIcon } from './tarot-suit-icons';

const COURT_LABEL: Record<NonNullable<TarotCard['courtRank']>, string> = {
  page: 'P',
  knight: 'N',
  queen: 'Q',
  king: 'K',
};

function cornerLabel(card: TarotCard): string {
  if (card.arcana === 'major') return romanize(card.number);
  if (card.number === 1) return 'A';
  if (card.number <= 10) return String(card.number);
  return card.courtRank ? COURT_LABEL[card.courtRank] : String(card.number);
}

/** アールヌーボー風コーナー唐草オーナメント（四隅対称） */
function ArtNouveauCorners({ color, opacity = 0.78 }: { color: string; opacity?: number }) {
  const transforms = [
    'translate(7 7)',
    'translate(93 7) scale(-1 1)',
    'translate(7 153) scale(1 -1)',
    'translate(93 153) scale(-1 -1)',
  ];
  return (
    <g fill="none" stroke={color} stroke-linecap="round" opacity={opacity} pointer-events="none">
      {transforms.map((tf, i) => (
        <g key={i} transform={tf}>
          <path d="M0 11 C0 4 4 0 11 0" stroke-width="0.65" />
          <path d="M2.5 9 C2.5 4.8 4.8 2.5 9 2.5" stroke-width="0.4" opacity="0.7" />
          <circle cx="2.6" cy="2.6" r="0.9" fill={color} stroke="none" />
          <path d="M11 0 C13.5 0 14.5 1.8 13 3" stroke-width="0.4" opacity="0.7" />
          <path d="M0 11 C0 13.5 1.8 14.5 3 13" stroke-width="0.4" opacity="0.7" />
        </g>
      ))}
    </g>
  );
}

/** 四隅の控えめなインデックス（数字・スート小紋章） */
function CornerIndex({ card, accent, inverted }: { card: TarotCard; accent: string; inverted?: boolean }) {
  const label = cornerLabel(card);
  const x = inverted ? 89 : 11;
  const y = inverted ? 148 : 17;
  const suit = card.suit;

  return (
    <g transform={inverted ? `rotate(180 ${x} ${y})` : undefined}>
      <text
        x={x}
        y={y}
        text-anchor={inverted ? 'end' : 'start'}
        font-family={TAROT_SERIF}
        font-size="6.4"
        fill={accent}
        font-weight="bold"
      >
        {label}
      </text>
      {suit && (
        <g transform={`translate(${inverted ? x - 3 : x + 3}, ${y + 5.5}) scale(0.18)`}>
          <SuitIcon suit={suit} variant="pip" />
        </g>
      )}
    </g>
  );
}

/** タロットカード裏面: 星辰とアールヌーボー双アーチの繊細な金箔装飾 */
export function CardBackSvg({ cardId }: { cardId: string }) {
  return (
    <svg viewBox="0 0 100 160" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`bg-${cardId}`} cx="0.5" cy="0.45" r="0.72">
          <stop offset="0%" stop-color="#2e1d5e" />
          <stop offset="52%" stop-color="#190e38" />
          <stop offset="100%" stop-color="#070317" />
        </radialGradient>
        <pattern id={`stars-${cardId}`} x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="3" r="0.45" fill="#e8c766" opacity="0.55" />
          <circle cx="11" cy="7" r="0.3" fill="#d4af37" opacity="0.4" />
          <circle cx="6" cy="12" r="0.4" fill="#e8c766" opacity="0.5" />
          <circle cx="14" cy="2" r="0.25" fill="#d4af37" opacity="0.35" />
        </pattern>
        <radialGradient id={`glow-${cardId}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stop-color="#e8c766" stop-opacity="0.2" />
          <stop offset="100%" stop-color="#d4af37" stop-opacity="0" />
        </radialGradient>
      </defs>

      <rect width="100" height="160" fill={`url(#bg-${cardId})`} />
      <rect width="100" height="160" fill={`url(#stars-${cardId})`} />
      <ellipse cx="50" cy="80" rx="40" ry="58" fill={`url(#glow-${cardId})`} />

      {/* 外枠と二重罫線 */}
      <rect x="3" y="3" width="94" height="154" fill="none" stroke="#d4af37" stroke-width={0.75} rx="5" />
      <rect x="6" y="6" width="88" height="148" fill="none" stroke="#d4af37" stroke-width={0.35} rx="3.5" opacity="0.65" />
      <ArtNouveauCorners color="#e8c766" opacity={0.8} />

      {/* 上下対称のゴシック・ヌーボー尖頭アーチ */}
      <path
        d="M14 52 C14 26 32 16 50 12 C68 16 86 26 86 52 L86 108 C86 134 68 144 50 148 C32 144 14 134 14 108 Z"
        fill="none"
        stroke="#d4af37"
        stroke-width="0.55"
        opacity="0.7"
      />
      <path
        d="M19 54 C19 32 34 22 50 18 C66 22 81 32 81 54 L81 106 C81 128 66 138 50 142 C34 138 19 128 19 106 Z"
        fill="none"
        stroke="#e8c766"
        stroke-width="0.3"
        stroke-dasharray="1.5 2"
        opacity="0.55"
      />

      {/* 上下の対向三日月 */}
      <g fill="#e8c766" opacity="0.85">
        <path d="M44 28 A6.5 6.5 0 0 0 56 28 A5.2 5.2 0 0 1 44 28 Z" />
        <path d="M44 132 A6.5 6.5 0 0 1 56 132 A5.2 5.2 0 0 0 44 132 Z" />
      </g>
      <circle cx="50" cy="24" r="1.2" fill="#e8c766" opacity="0.85" />
      <circle cx="50" cy="136" r="1.2" fill="#e8c766" opacity="0.85" />

      {/* 中央のアストロラーベ星紋 */}
      <g transform="translate(50 80)">
        {Array.from({ length: 16 }).map((_, i) => {
          const a = (i * Math.PI) / 8;
          const r1 = i % 2 === 0 ? 15 : 19;
          const r2 = i % 2 === 0 ? 29 : 25;
          return (
            <line
              key={i}
              x1={(Math.cos(a) * r1).toFixed(1)}
              y1={(Math.sin(a) * r1).toFixed(1)}
              x2={(Math.cos(a) * r2).toFixed(1)}
              y2={(Math.sin(a) * r2).toFixed(1)}
              stroke="#d4af37"
              stroke-width={i % 2 === 0 ? 0.55 : 0.35}
              opacity="0.65"
            />
          );
        })}
        <circle r="27" fill="none" stroke="#d4af37" stroke-width={0.65} opacity="0.75" />
        <circle r="21" fill="none" stroke="#e8c766" stroke-width={0.35} stroke-dasharray="1.5 1.8" opacity="0.6" />
        <circle r="14" fill="none" stroke="#d4af37" stroke-width={0.45} opacity="0.6" />
        {/* 八芒星 */}
        <path
          d="M0 -18 L2.6 -4.2 L18 0 L2.6 4.2 L0 18 L-2.6 4.2 L-18 0 L-2.6 -4.2 Z"
          fill="#e8c766"
          fill-opacity="0.88"
          stroke="#d4af37"
          stroke-width="0.45"
        />
        <path
          d="M0 -11 L2 -2 L11 0 L2 2 L0 11 L-2 2 L-11 0 L-2 -2 Z"
          transform="rotate(45)"
          fill="#d4af37"
          fill-opacity="0.65"
        />
        <circle r="2.2" fill="#190e38" stroke="#e8c766" stroke-width="0.6" />
      </g>
    </svg>
  );
}

function CardSymbol({ card, clipId }: { card: TarotCard; clipId: string }) {
  if (card.arcana === 'major') {
    return (
      <g clip-path={`url(#${clipId})`}>
        <g transform="translate(50 77)">
          <MajorGlyph card={card} />
        </g>
      </g>
    );
  }
  if (card.number >= 11) {
    return (
      <g clip-path={`url(#${clipId})`}>
        <g transform="translate(50 77)">
          <MinorCourtGlyph card={card} />
        </g>
      </g>
    );
  }
  return (
    <g clip-path={`url(#${clipId})`}>
      <MinorPipsAbsolute card={card} />
    </g>
  );
}

/** アールヌーボー風アーチイラスト窓枠 */
function ArtNouveauArchFrame({ accent, major }: { accent: string; major: boolean }) {
  const archPath = 'M14 119 V44 C14 33 28 29 50 29 C72 29 86 33 86 44 V119 Z';
  return (
    <g fill="none" pointer-events="none">
      {/* 窓内のほのかな明るみ */}
      <path d={archPath} fill={TAROT_PARCHMENT_LIGHT} fill-opacity="0.34" stroke="none" />
      {/* アーチ二重枠 */}
      <path d={archPath} stroke={accent} stroke-width="0.7" opacity="0.82" />
      <path
        d="M16 117.2 V45 C16 35.5 29 31.5 50 31.5 C71 31.5 84 35.5 84 45 V117.2 Z"
        stroke={TAROT_GOLD}
        stroke-width="0.35"
        opacity="0.65"
      />
      {/* アーチ肩の装飾星点 */}
      {major && (
        <g fill={TAROT_GOLD_DEEP} opacity="0.75">
          <circle cx="19" cy="37" r="0.9" />
          <circle cx="81" cy="37" r="0.9" />
          <circle cx="18" cy="115" r="0.8" />
          <circle cx="82" cy="115" r="0.8" />
        </g>
      )}
    </g>
  );
}

/** 下部の装飾タイトルカルトゥーシュ（日本語名＋英語名） */
function TitleCartouche({ card, accent }: { card: TarotCard; accent: string }) {
  const en = card.nameEn ? card.nameEn.toUpperCase() : '';
  return (
    <g transform="translate(50 135)">
      {/* 装飾リボン枠 */}
      <path
        d="M-34 -10 Q0 -13 34 -10 L36 0 L34 10 Q0 13 -34 10 L-36 0 Z"
        fill={TAROT_PARCHMENT_LIGHT}
        fill-opacity="0.72"
        stroke={accent}
        stroke-width="0.55"
      />
      <path
        d="M-31 -8 Q0 -10.5 31 -8 M-31 8 Q0 10.5 31 8"
        fill="none"
        stroke={TAROT_GOLD}
        stroke-width="0.3"
        opacity="0.7"
      />
      <circle cx="-33.5" cy="0" r="0.85" fill={accent} />
      <circle cx="33.5" cy="0" r="0.85" fill={accent} />

      {/* 日本語カード名 */}
      <text
        y={en ? '-0.6' : '2.2'}
        text-anchor="middle"
        font-family={TAROT_SERIF}
        font-size={card.nameJp.length > 7 ? '5.4' : '6.4'}
        fill={TAROT_INK}
        font-weight="bold"
        letter-spacing="0.4"
      >
        {card.nameJp}
      </text>

      {/* 英語サブタイトル */}
      {en && (
        <text
          y="6.4"
          text-anchor="middle"
          font-family={TAROT_SERIF}
          font-size={en.length > 18 ? '3.3' : '3.8'}
          fill={TAROT_INK_SOFT}
          letter-spacing="0.6"
        >
          {en}
        </text>
      )}
    </g>
  );
}

export function CardFrontSvg({
  card,
  accent,
  uid,
}: {
  card: TarotCard;
  accent: string;
  uid?: string;
}) {
  const scope = uid ? `${card.id}-${uid}` : card.id;
  const clipId = `arch-clip-${scope}`;
  const headerLabel =
    card.arcana === 'major'
      ? romanize(card.number)
      : card.number === 1
        ? 'A'
        : card.number <= 10
          ? String(card.number)
          : card.courtRank
            ? COURT_LABEL[card.courtRank]
            : String(card.number);

  return (
    <svg viewBox="0 0 100 160" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`face-${scope}`} x1="0" y1="0" x2="0.15" y2="1">
          <stop offset="0%" stop-color="#fbf5e6" />
          <stop offset="50%" stop-color="#f0e2c3" />
          <stop offset="100%" stop-color="#dac393" />
        </linearGradient>
        <radialGradient id={`vignette-${scope}`} cx="0.5" cy="0.48" r="0.65">
          <stop offset="65%" stop-color="#b89858" stop-opacity="0" />
          <stop offset="100%" stop-color="#7a5e2a" stop-opacity="0.18" />
        </radialGradient>
        <pattern id={`grain-${scope}`} x="0" y="0" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="1.2" cy="1.4" r="0.28" fill="#8a7248" opacity="0.07" />
          <circle cx="3.8" cy="3.6" r="0.22" fill="#6a5430" opacity="0.05" />
        </pattern>
        <clipPath id={clipId}>
          <path d="M14.5 118.5 V44.5 C14.5 34 28.5 29.8 50 29.8 C71.5 29.8 85.5 34 85.5 44.5 V118.5 Z" />
        </clipPath>
      </defs>

      {/* 羊皮紙ベース */}
      <rect width="100" height="160" fill={`url(#face-${scope})`} />
      <rect width="100" height="160" fill={`url(#vignette-${scope})`} />
      <rect width="100" height="160" fill={`url(#grain-${scope})`} />

      {/* 外枠・金線ボーダー */}
      <rect x="3" y="3" width="94" height="154" fill="none" stroke={TAROT_GOLD_DEEP} stroke-width={0.75} rx="4" />
      <rect x="5.5" y="5.5" width="89" height="149" fill="none" stroke={accent} stroke-width={0.45} rx="2.5" opacity="0.78" />
      <ArtNouveauCorners color={TAROT_GOLD_DEEP} opacity={0.75} />

      {/* 上部ナンバリングメダリオン */}
      <g transform="translate(50 18)">
        <path
          d="M-15 0 Q-11 -6.5 0 -6.5 Q11 -6.5 15 0 Q11 6.5 0 6.5 Q-11 6.5 -15 0 Z"
          fill={TAROT_PARCHMENT_LIGHT}
          fill-opacity="0.78"
          stroke={TAROT_GOLD}
          stroke-width="0.55"
        />
        <text
          y="2.7"
          text-anchor="middle"
          font-family={TAROT_SERIF}
          font-size="7.4"
          fill={TAROT_INK}
          letter-spacing="1.2"
          font-weight="bold"
        >
          {headerLabel}
        </text>
      </g>

      {/* 四隅インデックス */}
      <CornerIndex card={card} accent={accent} />
      <CornerIndex card={card} accent={accent} inverted />

      {/* 中央アーチイラスト */}
      <ArtNouveauArchFrame accent={accent} major={card.arcana === 'major'} />
      <CardSymbol card={card} clipId={clipId} />

      {/* 下部タイトルカルトゥーシュ */}
      <TitleCartouche card={card} accent={accent} />
    </svg>
  );
}

export function suitAccentColor(suit: Suit | undefined): string {
  if (!suit) return TAROT_GOLD_BRIGHT;
  const map: Record<Suit, string> = {
    wands: 'var(--suit-wands)',
    cups: 'var(--suit-cups)',
    swords: 'var(--suit-swords)',
    pentacles: 'var(--suit-pentacles)',
  };
  return map[suit];
}
