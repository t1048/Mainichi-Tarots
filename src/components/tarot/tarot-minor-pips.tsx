import type { Suit, TarotCard } from '../../data/tarot-meta';
import { PIP_LAYOUTS } from './tarot-pip-layouts';
import {
  TAROT_CRIMSON_SOFT,
  TAROT_GOLD,
  TAROT_GOLD_BRIGHT,
  TAROT_GOLD_DEEP,
  TAROT_INDIGO,
  TAROT_INDIGO_SOFT,
  TAROT_INK,
  TAROT_INK_SOFT,
  TAROT_OCHRE,
  TAROT_PARCHMENT_LIGHT,
  TAROT_SAGE,
  TAROT_SERIF,
} from './tarot-palette';
import { SuitIcon } from './tarot-suit-icons';

const ACCENT = 'var(--accent, var(--color-gold))';

const COURT_RANK_TITLE: Record<NonNullable<TarotCard['courtRank']>, string> = {
  page: 'PAGE',
  knight: 'KNIGHT',
  queen: 'QUEEN',
  king: 'KING',
};

/** スート固有の淡い背景モチーフ（数札・コート札共通） */
function SuitBackdrop({ suit }: { suit: Suit }) {
  if (suit === 'wands') {
    return (
      <g opacity="0.22" fill="none" stroke={TAROT_OCHRE} stroke-width="0.55">
        <path d="M-24 28 Q-12 18 0 26 Q12 18 24 28" />
        <path d="M-20 -26 Q0 -34 20 -26" />
        <circle cx="0" cy="-24" r="14" stroke-dasharray="1.5 2.5" />
      </g>
    );
  }
  if (suit === 'cups') {
    return (
      <g opacity="0.24" fill="none" stroke={TAROT_INDIGO_SOFT} stroke-width="0.55">
        <path d="M-26 24 Q-13 19 0 24 T26 24" />
        <path d="M-24 29 Q-12 24 0 29 T24 29" />
        <path d="M-18 -24 Q0 -16 18 -24" />
      </g>
    );
  }
  if (suit === 'swords') {
    return (
      <g opacity="0.24" fill="none" stroke={TAROT_INDIGO} stroke-width="0.55">
        <path d="M-26 -20 L0 -32 L26 -20" />
        <path d="M-24 22 L0 32 L24 22" />
        <line x1="-22" y1="0" x2="22" y2="0" stroke-dasharray="2 3" />
      </g>
    );
  }
  return (
    <g opacity="0.24" fill="none" stroke={TAROT_SAGE} stroke-width="0.55">
      <circle cx="0" cy="0" r="24" stroke-dasharray="2 2.5" />
      <path d="M-24 26 Q0 16 24 26" />
      <path d="M-22 -24 Q0 -16 22 -24" />
    </g>
  );
}

/** エース札 (1): 特別なアールヌーボー放射メダリオン＆スート別装飾 */
function MinorAceArt({ suit }: { suit: Suit }) {
  return (
    <g transform="translate(50 77)">
      {/* 放射光輪 */}
      <circle cx="0" cy="0" r="27" fill={TAROT_GOLD_BRIGHT} fill-opacity="0.16" stroke={TAROT_GOLD} stroke-width="0.65" />
      <circle cx="0" cy="0" r="22" fill="none" stroke={ACCENT} stroke-width="0.45" stroke-dasharray="1.8 2.2" opacity="0.7" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI) / 6;
        return (
          <line
            key={i}
            x1={(Math.cos(a) * 23).toFixed(1)}
            y1={(Math.sin(a) * 23).toFixed(1)}
            x2={(Math.cos(a) * 30).toFixed(1)}
            y2={(Math.sin(a) * 30).toFixed(1)}
            stroke={TAROT_GOLD}
            stroke-width={i % 2 === 0 ? 0.7 : 0.4}
            opacity="0.7"
          />
        );
      })}

      {/* スート固有の特別意匠 */}
      {suit === 'wands' && (
        <g opacity="0.75">
          <path d="M-20 18 Q-12 8 -6 14 M20 18 Q12 8 6 14" fill="none" stroke={TAROT_SAGE} stroke-width="0.9" />
          <circle cx="-18" cy="-16" r="1.4" fill={TAROT_CRIMSON_SOFT} />
          <circle cx="18" cy="-16" r="1.4" fill={TAROT_CRIMSON_SOFT} />
        </g>
      )}
      {suit === 'cups' && (
        <g opacity="0.75">
          <path d="M-24 22 Q-12 18 0 22 T24 22" fill="none" stroke={TAROT_INDIGO_SOFT} stroke-width="0.8" />
          <path d="M-16 26 Q0 22 16 26" fill="none" stroke={TAROT_INDIGO_SOFT} stroke-width="0.6" />
        </g>
      )}
      {suit === 'swords' && (
        <g>
          {/* 勝利の冠と月桂樹 */}
          <path d="M-9 -25 L-6 -32 L0 -28 L6 -32 L9 -25 Z" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_INK} stroke-width="0.55" />
          <path d="M-18 -20 Q-10 -24 -7 -16 M18 -20 Q10 -24 7 -16" fill="none" stroke={TAROT_SAGE} stroke-width="0.85" />
        </g>
      )}
      {suit === 'pentacles' && (
        <g opacity="0.8">
          <path d="M-24 20 Q-16 0 -8 -24 M24 20 Q16 0 8 -24" fill="none" stroke={TAROT_SAGE} stroke-width="0.8" />
          <circle cx="-18" cy="14" r="2" fill={TAROT_CRIMSON_SOFT} />
          <circle cx="18" cy="14" r="2" fill={TAROT_CRIMSON_SOFT} />
        </g>
      )}

      {/* 中央の大きなスート紋章 */}
      <g transform="scale(1.38)">
        <SuitIcon suit={suit} variant="full" />
      </g>
    </g>
  );
}

/** 数字札 1〜10: エースは特別装飾、2〜10 は淡い意匠背景＋ピップ配置 */
export function MinorPipsAbsolute({ card }: { card: TarotCard }) {
  const suit = card.suit;
  if (!suit || card.number > 10) return null;

  if (card.number === 1) {
    return <MinorAceArt suit={suit} />;
  }

  const positions = PIP_LAYOUTS[card.number];
  if (!positions) return null;

  return (
    <g>
      <g transform="translate(50 77)">
        <SuitBackdrop suit={suit} />
      </g>
      {positions.map((pos, i) => (
        <g key={i} transform={`translate(${pos.x} ${pos.y})`}>
          <SuitIcon suit={suit} variant="pip" scale={pos.scale ?? 0.44} />
        </g>
      ))}
    </g>
  );
}

/** コート札 11〜14: 階級 (Page/Knight/Queen/King) とスートの両方で差別化 */
export function MinorCourtGlyph({ card }: { card: TarotCard }) {
  const suit = card.suit;
  const rank = card.courtRank;
  if (!suit || !rank) return null;

  const rankTitle = COURT_RANK_TITLE[rank];

  return (
    <g>
      <SuitBackdrop suit={suit} />
      {/* 共通の光輪メダリオン */}
      <circle cx="0" cy="-14" r="16" fill={TAROT_GOLD_BRIGHT} fill-opacity="0.18" stroke={TAROT_GOLD} stroke-width="0.55" />

      {rank === 'page' && <PageFigure suit={suit} />}
      {rank === 'knight' && <KnightFigure suit={suit} />}
      {rank === 'queen' && <QueenFigure suit={suit} />}
      {rank === 'king' && <KingFigure suit={suit} />}

      {/* 下部の階級リボン */}
      <g transform="translate(0 32)">
        <path d="M-20 -4 H20" stroke={TAROT_GOLD} stroke-width="0.45" opacity="0.7" />
        <text
          y="2.5"
          text-anchor="middle"
          font-family={TAROT_SERIF}
          font-size="5.8"
          fill={TAROT_INK}
          font-weight="bold"
          letter-spacing="1.8"
        >
          {rankTitle}
        </text>
      </g>
    </g>
  );
}

/** ペイジ（従者）: 羽根付きベレー帽、軽やかな立ち姿、スートを掲げて見つめる */
function PageFigure({ suit }: { suit: Suit }) {
  return (
    <g>
      {/* 羽根付きベレー帽 */}
      <path d="M-7 -19 Q0 -26 8 -19 Q3 -17 -7 -19 Z" fill={ACCENT} stroke={TAROT_INK} stroke-width="0.65" />
      <path d="M5 -22 Q13 -28 15 -22" fill="none" stroke={TAROT_GOLD_DEEP} stroke-width="0.9" stroke-linecap="round" />
      {/* 頭部 */}
      <circle cx="0" cy="-14" r="4.5" fill={TAROT_PARCHMENT_LIGHT} stroke={TAROT_INK} stroke-width="0.7" />
      {/* チュニック */}
      <path
        d="M-11 22 C-10 4 -7 -7 0 -8 C7 -7 10 4 11 22 Z"
        fill={ACCENT}
        fill-opacity="0.32"
        stroke={TAROT_INK}
        stroke-width="0.75"
      />
      {/* 差し出す腕とスート紋章 */}
      <path d="M-8 0 L-14 6 M8 0 L14 -2" fill="none" stroke={TAROT_INK} stroke-width="0.8" stroke-linecap="round" />
      <g transform="translate(15 -4)">
        <SuitIcon suit={suit} variant="pip" scale={0.55} />
      </g>
      {/* 足元の芽吹きライン */}
      <path d="M-22 22 Q0 18 22 22" fill="none" stroke={TAROT_SAGE} stroke-width="0.75" />
    </g>
  );
}

/** ナイト（騎士）: 羽根飾り兜、疾走する旗印と躍動的な斜線、掲げるスート */
function KnightFigure({ suit }: { suit: Suit }) {
  return (
    <g>
      {/* 躍動の風線 */}
      <path d="M-26 -8 Q-12 -12 -4 -6 M-26 6 Q-14 2 -6 8" fill="none" stroke={TAROT_GOLD} stroke-width="0.6" opacity="0.75" />
      {/* 兜とたなびく羽根飾り */}
      <path d="M-2 -24 C-10 -30 -20 -25 -22 -16 C-15 -19 -9 -18 -2 -19 Z" fill={TAROT_CRIMSON_SOFT} stroke={TAROT_INK} stroke-width="0.6" />
      <path d="M-5 -11 V-18 C-5 -23 5 -23 5 -18 V-11 Z" fill={TAROT_INDIGO_SOFT} stroke={TAROT_INK} stroke-width="0.7" />
      <line x1="-3.5" y1="-15" x2="3.5" y2="-15" stroke={TAROT_GOLD_BRIGHT} stroke-width="0.9" />
      {/* 鎧とマント */}
      <path d="M-14 20 L-8 -9 L8 -9 L14 20 Z" fill={ACCENT} fill-opacity="0.38" stroke={TAROT_INK} stroke-width="0.75" />
      <path d="M-10 -6 L10 8" stroke={TAROT_GOLD_BRIGHT} stroke-width="1.2" />
      {/* 盾紋章としての中央スート */}
      <path d="M-9 0 H9 L7 13 Q0 19 -7 13 Z" fill={TAROT_PARCHMENT_LIGHT} stroke={TAROT_GOLD_DEEP} stroke-width="0.75" />
      <g transform="translate(0 7)">
        <SuitIcon suit={suit} variant="pip" scale={0.52} />
      </g>
    </g>
  );
}

/** クイーン（女王）: 優雅なティアラ冠、アーチ玉座、流れるドレスと抱くスート */
function QueenFigure({ suit }: { suit: Suit }) {
  return (
    <g>
      {/* 優雅なアーチ玉座 */}
      <path d="M-20 22 V-10 A20 18 0 0 1 20 -10 V22" fill={ACCENT} fill-opacity="0.1" stroke={TAROT_GOLD_DEEP} stroke-width="0.75" />
      {/* ティアラ（曲線冠） */}
      <path d="M-8 -19 Q-4 -27 0 -29 Q4 -27 8 -19 Q0 -21 -8 -19 Z" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_INK} stroke-width="0.65" />
      <circle cx="0" cy="-25" r="1.4" fill={ACCENT} />
      {/* 頭部と流れる髪 */}
      <path d="M-7 -14 C-9 -6 -11 2 -13 10 M7 -14 C9 -6 11 2 13 10" fill="none" stroke={TAROT_INK_SOFT} stroke-width="0.9" />
      <circle cx="0" cy="-14" r="4.4" fill={TAROT_PARCHMENT_LIGHT} stroke={TAROT_INK} stroke-width="0.7" />
      {/* 流れるガウン */}
      <path
        d="M-15 22 C-12 4 -8 -7 0 -8 C8 -7 12 4 15 22 Z"
        fill={ACCENT}
        fill-opacity="0.34"
        stroke={TAROT_INK}
        stroke-width="0.75"
      />
      {/* 胸元に抱くスート */}
      <circle cx="0" cy="7" r="9.5" fill={TAROT_PARCHMENT_LIGHT} fill-opacity="0.85" stroke={TAROT_GOLD} stroke-width="0.65" />
      <g transform="translate(0 7)">
        <SuitIcon suit={suit} variant="pip" scale={0.62} />
      </g>
    </g>
  );
}

/** キング（王）: 威厳ある石の玉座、五尖の王冠、広いマントと玉座の紋章 */
function KingFigure({ suit }: { suit: Suit }) {
  return (
    <g>
      {/* 威厳ある高い背もたれ玉座 */}
      <rect x="-22" y="-22" width="44" height="44" rx="1.5" fill={TAROT_INK} fill-opacity="0.1" stroke={TAROT_GOLD_DEEP} stroke-width="0.8" />
      <path d="M-22 -22 L-25 -26 M22 -22 L25 -26" stroke={TAROT_GOLD_DEEP} stroke-width="1" stroke-linecap="round" />
      {/* 五尖の王冠 */}
      <path
        d="M-10 -19 L-9 -28 L-4 -23 L0 -30 L4 -23 L9 -28 L10 -19 Z"
        fill={TAROT_GOLD_BRIGHT}
        stroke={TAROT_INK}
        stroke-width="0.7"
      />
      {/* 頭部 */}
      <circle cx="0" cy="-14" r="4.5" fill={TAROT_PARCHMENT_LIGHT} stroke={TAROT_INK} stroke-width="0.75" />
      {/* 広い王のマントと肩当て */}
      <path
        d="M-18 22 L-13 -7 Q0 -10 13 -7 L18 22 Z"
        fill={ACCENT}
        fill-opacity="0.45"
        stroke={TAROT_INK}
        stroke-width="0.8"
      />
      <path d="M-13 -7 Q0 -2 13 -7" fill="none" stroke={TAROT_GOLD_BRIGHT} stroke-width="1.3" />
      {/* 中央の王権メダリオンとスート */}
      <circle cx="0" cy="8" r="10" fill={TAROT_PARCHMENT_LIGHT} fill-opacity="0.9" stroke={TAROT_GOLD_DEEP} stroke-width="0.8" />
      <g transform="translate(0 8)">
        <SuitIcon suit={suit} variant="pip" scale={0.65} />
      </g>
      {/* 王の足元の段差 */}
      <path d="M-24 22 H24" stroke={TAROT_INK} stroke-width="0.9" />
    </g>
  );
}
