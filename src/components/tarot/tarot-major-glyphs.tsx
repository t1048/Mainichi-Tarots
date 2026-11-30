import type { TarotCard } from '../../data/tarot-meta';
import {
  TAROT_CRIMSON,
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
  TAROT_PLUM,
  TAROT_PLUM_SOFT,
  TAROT_SAGE,
  TAROT_SAGE_SOFT,
} from './tarot-palette';

function ink(width = 0.75) {
  return {
    stroke: TAROT_INK,
    strokeWidth: width,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
}

function goldLine(width = 0.65) {
  return {
    stroke: TAROT_GOLD,
    strokeWidth: width,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
}

/**
 * 大アルカナ 22 枚の個別アールヌーボー象徴アート。
 * 原点 (0, 0) はカード中央アーチ内 (有効領域 x: -32..32, y: -42..42)。
 */
export function MajorGlyph({ card }: { card: TarotCard }) {
  switch (card.number) {
    case 0:
      return <FoolArt />;
    case 1:
      return <MagicianArt />;
    case 2:
      return <HighPriestessArt />;
    case 3:
      return <EmpressArt />;
    case 4:
      return <EmperorArt />;
    case 5:
      return <HierophantArt />;
    case 6:
      return <LoversArt />;
    case 7:
      return <ChariotArt />;
    case 8:
      return <StrengthArt />;
    case 9:
      return <HermitArt />;
    case 10:
      return <WheelArt />;
    case 11:
      return <JusticeArt />;
    case 12:
      return <HangedManArt />;
    case 13:
      return <DeathArt />;
    case 14:
      return <TemperanceArt />;
    case 15:
      return <DevilArt />;
    case 16:
      return <TowerArt />;
    case 17:
      return <StarArt />;
    case 18:
      return <MoonArt />;
    case 19:
      return <SunArt />;
    case 20:
      return <JudgmentArt />;
    default:
      return <WorldArt />;
  }
}

/** 0 愚者 — 崖の端、朝日の光輪、白い薔薇と旅の杖、寄り添う小犬 */
function FoolArt() {
  return (
    <g>
      {/* 朝の光輪 */}
      <circle cx="17" cy="-27" r="7" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_GOLD_DEEP} stroke-width="0.6" />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i * Math.PI) / 4;
        return (
          <line
            key={i}
            x1={(17 + Math.cos(a) * 9).toFixed(1)}
            y1={(-27 + Math.sin(a) * 9).toFixed(1)}
            x2={(17 + Math.cos(a) * 13).toFixed(1)}
            y2={(-27 + Math.sin(a) * 13).toFixed(1)}
            {...goldLine(0.6)}
          />
        );
      })}
      {/* 遠景の山並み */}
      <path d="M-32 18 L-16 0 L-2 14 L14 -3 L32 16 L32 42 L-32 42 Z" fill={TAROT_INDIGO_SOFT} fill-opacity="0.22" />
      <path d="M-32 18 L-16 0 L-2 14 L14 -3 L32 16" fill="none" stroke={TAROT_INDIGO} stroke-width="0.6" opacity="0.55" />
      {/* 崖 */}
      <path d="M-32 22 Q-12 20 2 24 L-4 42 L-32 42 Z" fill={TAROT_OCHRE} fill-opacity="0.45" {...ink(0.75)} />
      {/* 旅人のシルエット */}
      <circle cx="-6" cy="-14" r="4.2" fill={TAROT_PARCHMENT_LIGHT} {...ink(0.75)} />
      <path d="M-10 -15 Q-6 -21 -1 -16" fill="none" stroke={TAROT_CRIMSON} stroke-width="0.9" />
      <path d="M-6 -9 C-12 -5 -14 8 -11 21 L-2 21 C0 10 -1 -4 -6 -9 Z" fill={TAROT_INDIGO} fill-opacity="0.82" {...ink(0.75)} />
      {/* 旅の杖と荷物 */}
      <line x1="-22" y1="-16" x2="8" y2="-2" stroke={TAROT_INK} stroke-width="0.9" stroke-linecap="round" />
      <path d="M-21 -15 C-25 -10 -24 -4 -18 -5 C-15 -7 -16 -12 -21 -15 Z" fill={TAROT_CRIMSON_SOFT} {...ink(0.65)} />
      {/* 白い薔薇 */}
      <line x1="2" y1="-2" x2="10" y2="-8" stroke={TAROT_SAGE} stroke-width="0.7" />
      <circle cx="11" cy="-9" r="3" fill={TAROT_PARCHMENT_LIGHT} stroke={TAROT_GOLD_DEEP} stroke-width="0.6" />
      <circle cx="11" cy="-9" r="1.2" fill={TAROT_GOLD_BRIGHT} />
      {/* 足元の小犬 */}
      <path
        d="M-24 21 Q-21 15 -16 17 L-14 14 L-12 18 L-13 22 L-16 20 L-20 22 Z"
        fill={TAROT_PARCHMENT_LIGHT}
        {...ink(0.65)}
      />
      {/* 舞う小鳥 */}
      <path d="M-16 -28 Q-12 -31 -9 -27 Q-6 -31 -2 -28" fill="none" stroke={TAROT_INDIGO} stroke-width="0.7" />
    </g>
  );
}

/** I 魔術師 — 無限大の光輪、四元素の祭壇、天と地を繋ぐ杖、薔薇と百合 */
function MagicianArt() {
  return (
    <g>
      {/* 上部の無限大（レムニスケート） */}
      <path
        d="M-10 -28 C-10 -33 -3 -33 0 -28 C3 -23 10 -23 10 -28 C10 -33 3 -33 0 -28 C-3 -23 -10 -23 -10 -28 Z"
        fill="none"
        stroke={TAROT_GOLD}
        stroke-width="1.2"
      />
      <ellipse cx="0" cy="-14" rx="13" ry="13" fill={TAROT_GOLD_BRIGHT} fill-opacity="0.18" {...goldLine(0.5)} />
      {/* 魔術師のローブとマント */}
      <circle cx="0" cy="-15" r="4.5" fill={TAROT_PARCHMENT_LIGHT} {...ink(0.75)} />
      <path d="M-11 10 C-10 -3 -6 -10 0 -10 C6 -10 10 -3 11 10 Z" fill={TAROT_PARCHMENT_LIGHT} {...ink(0.75)} />
      <path d="M-13 10 C-14 -4 -8 -10 -2 -10 L-7 10 Z M13 10 C14 -4 8 -10 2 -10 L7 10 Z" fill={TAROT_CRIMSON} fill-opacity="0.82" {...ink(0.65)} />
      {/* 天を指す杖 */}
      <line x1="12" y1="-26" x2="12" y2="-4" stroke={TAROT_GOLD_DEEP} stroke-width="1.3" stroke-linecap="round" />
      <circle cx="12" cy="-27" r="1.8" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_GOLD_DEEP} stroke-width="0.5" />
      {/* 地を指す手 */}
      <path d="M-10 -2 L-17 7" {...ink(0.85)} />
      {/* 祭壇テーブル */}
      <rect x="-25" y="10" width="50" height="4.5" rx="0.8" fill={TAROT_OCHRE} {...ink(0.75)} />
      <path d="M-21 14.5 V34 M21 14.5 V34" stroke={TAROT_INK} stroke-width="1.2" />
      {/* 祭壇上の四元素（杖・杯・剣・金貨） */}
      <line x1="-18" y1="8.5" x2="-12" y2="6.5" stroke={TAROT_CRIMSON} stroke-width="1" stroke-linecap="round" />
      <path d="M-7 5 H-3 L-4 9 H-6 Z" fill={TAROT_GOLD} stroke={TAROT_INK} stroke-width="0.45" />
      <line x1="3" y1="8" x2="9" y2="6" stroke={TAROT_INDIGO} stroke-width="0.9" stroke-linecap="round" />
      <circle cx="16" cy="7.5" r="2.2" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_INK} stroke-width="0.5" />
      {/* 足元の薔薇と百合のアーチ */}
      <path d="M-26 34 Q0 24 26 34" fill="none" stroke={TAROT_SAGE} stroke-width="0.8" />
      <circle cx="-12" cy="28" r="2.6" fill={TAROT_CRIMSON_SOFT} {...ink(0.45)} />
      <circle cx="0" cy="26" r="2.8" fill={TAROT_PARCHMENT_LIGHT} stroke={TAROT_GOLD_DEEP} stroke-width="0.55" />
      <circle cx="12" cy="28" r="2.6" fill={TAROT_CRIMSON_SOFT} {...ink(0.45)} />
    </g>
  );
}

/** II 女教皇 — 黒と白の柱(B/J)、三日月冠、柘榴の垂幕、巻物 */
function HighPriestessArt() {
  return (
    <g>
      {/* 垂幕の背景 */}
      <rect x="-18" y="-32" width="36" height="58" fill={TAROT_PLUM} fill-opacity="0.16" />
      <path d="M-16 -24 Q0 -18 16 -24 M-16 -12 Q0 -6 16 -12" fill="none" stroke={TAROT_PLUM_SOFT} stroke-width="0.5" opacity="0.5" />
      {/* B柱（黒・藍） */}
      <rect x="-28" y="-32" width="10" height="64" rx="1" fill={TAROT_INDIGO} {...ink(0.75)} />
      <text x="-23" y="-6" text-anchor="middle" font-size="7" fill={TAROT_GOLD_BRIGHT} font-weight="bold">B</text>
      {/* J柱（白・羊皮紙） */}
      <rect x="18" y="-32" width="10" height="64" rx="1" fill={TAROT_PARCHMENT_LIGHT} {...ink(0.75)} />
      <text x="23" y="-6" text-anchor="middle" font-size="7" fill={TAROT_INK} font-weight="bold">J</text>
      {/* 三日月と満月の冠 */}
      <path d="M-8 -24 A8 8 0 0 0 8 -24" fill="none" stroke={TAROT_GOLD} stroke-width="1" />
      <circle cx="0" cy="-25" r="3.4" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_GOLD_DEEP} stroke-width="0.55" />
      {/* 女教皇のシルエットと衣 */}
      <circle cx="0" cy="-14" r="4" fill={TAROT_PARCHMENT_LIGHT} {...ink(0.7)} />
      <path d="M-13 24 C-11 2 -7 -9 0 -9 C7 -9 11 2 13 24 Z" fill={TAROT_INDIGO_SOFT} fill-opacity="0.72" {...ink(0.75)} />
      {/* 胸の十字と巻物 */}
      <path d="M0 -6 V2 M-3.5 -2 H3.5" stroke={TAROT_GOLD_BRIGHT} stroke-width="0.9" />
      <rect x="-7" y="5" width="14" height="6" rx="1.2" fill={TAROT_PARCHMENT_LIGHT} stroke={TAROT_GOLD_DEEP} stroke-width="0.65" />
      <line x1="-4" y1="8" x2="4" y2="8" stroke={TAROT_INK_SOFT} stroke-width="0.5" />
      {/* 足元の三日月 */}
      <path
        d="M-12 28 A13 13 0 0 0 12 28 A10 10 0 0 1 -12 28 Z"
        fill={TAROT_GOLD_BRIGHT}
        stroke={TAROT_GOLD_DEEP}
        stroke-width="0.6"
      />
    </g>
  );
}

/** III 女帝 — 十二星の冠、金星紋章、実りの麦穂と豊かな森 */
function EmpressArt() {
  return (
    <g>
      {/* 十二星の弧 */}
      <path d="M-18 -20 A19 19 0 0 1 18 -20" fill="none" stroke={TAROT_GOLD} stroke-width="0.55" stroke-dasharray="1.5 2.5" />
      {[-14, -7, 0, 7, 14].map((x, i) => {
        const y = -29 + Math.abs(i - 2) * 3.2;
        return <circle key={i} cx={x} cy={y} r="1.3" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_GOLD_DEEP} stroke-width="0.35" />;
      })}
      {/* 糸杉の緑の背景 */}
      <path d="M-28 18 Q-20 -16 -12 18 Z M12 18 Q20 -16 28 18 Z" fill={TAROT_SAGE} fill-opacity="0.32" />
      {/* 光輪と花冠 */}
      <circle cx="0" cy="-6" r="15" fill={TAROT_GOLD_BRIGHT} fill-opacity="0.22" {...goldLine(0.6)} />
      {/* 金星（ヴィーナス）の盾紋章 */}
      <path d="M-14 -12 Q0 -20 14 -12 L12 8 Q0 19 -12 8 Z" fill={TAROT_CRIMSON_SOFT} fill-opacity="0.28" stroke={TAROT_GOLD_DEEP} stroke-width="0.8" />
      <circle cx="0" cy="-6" r="6.5" fill="none" stroke={TAROT_GOLD_DEEP} stroke-width="1.2" />
      <path d="M0 0.5 V11 M-4.5 6.5 H4.5" stroke={TAROT_GOLD_DEEP} stroke-width="1.2" stroke-linecap="round" />
      {/* 実りの麦穂 */}
      <path d="M-24 34 Q-16 22 -8 18 M24 34 Q16 22 8 18" fill="none" stroke={TAROT_OCHRE} stroke-width="0.9" />
      <path d="M-28 24 Q0 14 28 24 L28 38 L-28 38 Z" fill={TAROT_GOLD_BRIGHT} fill-opacity="0.32" />
      {[-18, -10, -2, 6, 14].map((x, i) => (
        <ellipse key={i} cx={x} cy={27 + (i % 2) * 3} rx="2" ry="3.5" transform={`rotate(${x * 0.6} ${x} 28)`} fill={TAROT_OCHRE} fill-opacity="0.7" />
      ))}
    </g>
  );
}

/** IV 皇帝 — 雄羊頭の石の玉座、王冠、アンク笏と宝珠、峻厳な山岳 */
function EmperorArt() {
  return (
    <g>
      {/* 峻厳な山並み */}
      <path d="M-32 10 L-18 -14 L-4 6 L12 -18 L32 12 L32 38 L-32 38 Z" fill={TAROT_CRIMSON} fill-opacity="0.16" />
      {/* 石の玉座 */}
      <rect x="-21" y="-18" width="42" height="50" rx="2" fill={TAROT_INK_SOFT} fill-opacity="0.22" {...ink(0.8)} />
      <rect x="-15" y="-12" width="30" height="38" fill={TAROT_CRIMSON} fill-opacity="0.72" {...ink(0.65)} />
      {/* 雄羊の角の装飾（左右） */}
      <path d="M-21 -14 C-28 -18 -27 -6 -21 -8 M21 -14 C28 -18 27 -6 21 -8" fill="none" stroke={TAROT_GOLD_DEEP} stroke-width="1.2" />
      {/* 皇帝の王冠 */}
      <path d="M-11 -20 L-8 -31 L-3 -24 L0 -33 L3 -24 L8 -31 L11 -20 Z" fill={TAROT_GOLD_BRIGHT} {...ink(0.7)} />
      {/* アンク笏（右）と宝珠（左） */}
      <circle cx="9" cy="-4" r="3.5" fill="none" stroke={TAROT_GOLD_BRIGHT} stroke-width="1.1" />
      <path d="M9 -0.5 V12 M5.5 3.5 H12.5" stroke={TAROT_GOLD_BRIGHT} stroke-width="1.1" stroke-linecap="round" />
      <circle cx="-9" cy="4" r="5" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_INK} stroke-width="0.65" />
      <path d="M-9 -3 V-1 M-11 -2 H-7" stroke={TAROT_GOLD_BRIGHT} stroke-width="0.9" />
      {/* 台座段差 */}
      <path d="M-26 32 H26 M-23 36 H23" stroke={TAROT_INK} stroke-width="0.9" />
    </g>
  );
}

/** V 教皇 — 三重冠、天国の交差する鍵、三重十字の錫杖、神殿の柱 */
function HierophantArt() {
  return (
    <g>
      {/* 神殿の双柱 */}
      <rect x="-27" y="-30" width="7" height="64" fill={TAROT_INK_SOFT} fill-opacity="0.24" {...ink(0.65)} />
      <rect x="20" y="-30" width="7" height="64" fill={TAROT_INK_SOFT} fill-opacity="0.24" {...ink(0.65)} />
      {/* 光輪 */}
      <circle cx="0" cy="-16" r="14" fill={TAROT_GOLD_BRIGHT} fill-opacity="0.2" {...goldLine(0.55)} />
      {/* 三重冠（ティアラ） */}
      <path d="M-9 -12 C-10 -22 -5 -30 0 -33 C5 -30 10 -22 9 -12 Z" fill={TAROT_GOLD_BRIGHT} {...ink(0.75)} />
      <path d="M-9 -16 H9 M-8 -21 H8 M-6 -26 H6" stroke={TAROT_CRIMSON} stroke-width="0.9" />
      <path d="M0 -37 V-33 M-2 -35 H2" stroke={TAROT_GOLD_DEEP} stroke-width="0.8" />
      {/* 三重十字の錫杖 */}
      <line x1="0" y1="-10" x2="0" y2="28" stroke={TAROT_GOLD_DEEP} stroke-width="1.3" />
      <path d="M-6 -4 H6 M-8 2 H8 M-10 8 H10" stroke={TAROT_GOLD_DEEP} stroke-width="1.1" stroke-linecap="round" />
      {/* 足元の交差する鍵（金と銀） */}
      <g transform="translate(0 23)">
        <line x1="-12" y1="-7" x2="12" y2="7" stroke={TAROT_GOLD} stroke-width="1.3" stroke-linecap="round" />
        <circle cx="-13" cy="-7.5" r="2.8" fill="none" stroke={TAROT_GOLD} stroke-width="1" />
        <line x1="12" y1="-7" x2="-12" y2="7" stroke={TAROT_INDIGO_SOFT} stroke-width="1.3" stroke-linecap="round" />
        <circle cx="13" cy="-7.5" r="2.8" fill="none" stroke={TAROT_INDIGO_SOFT} stroke-width="1" />
      </g>
    </g>
  );
}

/** VI 恋人 — 祝福の太陽と天使の翼、知恵の木と生命の木、結び合う双輪 */
function LoversArt() {
  return (
    <g>
      {/* 祝福の太陽 */}
      <circle cx="0" cy="-28" r="6.5" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_GOLD_DEEP} stroke-width="0.6" />
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i * Math.PI) / 5;
        return (
          <line
            key={i}
            x1={(Math.cos(a) * 8).toFixed(1)}
            y1={(-28 + Math.sin(a) * 8).toFixed(1)}
            x2={(Math.cos(a) * 12).toFixed(1)}
            y2={(-28 + Math.sin(a) * 12).toFixed(1)}
            {...goldLine(0.55)}
          />
        );
      })}
      {/* 広がる翼 */}
      <path
        d="M-3 -22 C-14 -26 -24 -20 -26 -10 C-18 -14 -10 -13 -3 -16 Z"
        fill={TAROT_CRIMSON_SOFT}
        fill-opacity="0.65"
        {...ink(0.65)}
      />
      <path
        d="M3 -22 C14 -26 24 -20 26 -10 C18 -14 10 -13 3 -16 Z"
        fill={TAROT_CRIMSON_SOFT}
        fill-opacity="0.65"
        {...ink(0.65)}
      />
      {/* 知恵の木（左）と生命の木（右） */}
      <path d="M-21 30 V4 M-21 12 L-27 6 M-21 8 L-15 4" stroke={TAROT_SAGE} stroke-width="1.1" stroke-linecap="round" />
      <circle cx="-25" cy="4" r="2" fill={TAROT_CRIMSON_SOFT} />
      <circle cx="-17" cy="2" r="2" fill={TAROT_CRIMSON_SOFT} />
      <path d="M21 30 V4 M21 12 L27 6 M21 8 L15 4" stroke={TAROT_OCHRE} stroke-width="1.1" stroke-linecap="round" />
      <circle cx="25" cy="4" r="1.8" fill={TAROT_GOLD_BRIGHT} />
      <circle cx="17" cy="2" r="1.8" fill={TAROT_GOLD_BRIGHT} />
      {/* 結び合う双輪とハート */}
      <circle cx="-8" cy="10" r="10" fill={TAROT_INDIGO_SOFT} fill-opacity="0.22" stroke={TAROT_GOLD_DEEP} stroke-width="0.9" />
      <circle cx="8" cy="10" r="10" fill={TAROT_CRIMSON_SOFT} fill-opacity="0.22" stroke={TAROT_GOLD_DEEP} stroke-width="0.9" />
      <path
        d="M0 17 C-7 12 -9 5 -4.5 2.5 C-2 1.2 0 3.5 0 5 C0 3.5 2 1.2 4.5 2.5 C9 5 7 12 0 17 Z"
        fill={TAROT_CRIMSON}
        fill-opacity="0.8"
        {...ink(0.6)}
      />
      {/* 遠景の山 */}
      <path d="M-12 34 L0 21 L12 34 Z" fill={TAROT_PLUM_SOFT} fill-opacity="0.35" />
    </g>
  );
}

/** VII 戦車 — 星の天蓋、有翼の太陽紋、白黒のスフィンクス、凱旋の車輪 */
function ChariotArt() {
  return (
    <g>
      {/* 星の天蓋 */}
      <path d="M-26 -16 Q0 -38 26 -16 L24 -10 H-24 Z" fill={TAROT_INDIGO} {...ink(0.75)} />
      {[-14, -6, 0, 6, 14].map((x, i) => (
        <circle key={i} cx={x} cy={-21 + Math.abs(i - 2) * 2.5} r="1.1" fill={TAROT_GOLD_BRIGHT} />
      ))}
      {/* 天蓋の支柱 */}
      <line x1="-22" y1="-10" x2="-22" y2="18" stroke={TAROT_GOLD_DEEP} stroke-width="1" />
      <line x1="22" y1="-10" x2="22" y2="18" stroke={TAROT_GOLD_DEEP} stroke-width="1" />
      {/* 戦車の盾本体 */}
      <rect x="-16" y="-4" width="32" height="22" rx="2" fill={TAROT_PARCHMENT_LIGHT} {...ink(0.75)} />
      {/* 有翼の太陽紋 */}
      <path d="M-13 5 Q-6 0 0 5 Q6 0 13 5 Q6 8 0 6 Q-6 8 -13 5 Z" fill={TAROT_GOLD} {...ink(0.5)} />
      <circle cx="0" cy="5" r="3" fill={TAROT_CRIMSON_SOFT} stroke={TAROT_GOLD_DEEP} stroke-width="0.6" />
      {/* 肩の三日月 */}
      <path d="M-11 -9 A3.5 3.5 0 1 1 -6 -9" fill="none" stroke={TAROT_GOLD_DEEP} stroke-width="0.9" />
      <path d="M6 -9 A3.5 3.5 0 1 1 11 -9" fill="none" stroke={TAROT_GOLD_DEEP} stroke-width="0.9" />
      {/* 車輪 */}
      <circle cx="-22" cy="14" r="6" fill="none" stroke={TAROT_GOLD_DEEP} stroke-width="1.1" />
      <circle cx="22" cy="14" r="6" fill="none" stroke={TAROT_GOLD_DEEP} stroke-width="1.1" />
      {/* 対をなすスフィンクス（黒・白） */}
      <path d="M-24 34 L-21 23 L-11 23 L-7 34 Z" fill={TAROT_INDIGO} {...ink(0.65)} />
      <path d="M7 34 L11 23 L21 23 L24 34 Z" fill={TAROT_PARCHMENT_LIGHT} {...ink(0.65)} />
    </g>
  );
}

/** VIII 力 — 無限大の冠、優しい花環、穏やかな黄金の獅子 */
function StrengthArt() {
  return (
    <g>
      {/* 上部の無限大 */}
      <path
        d="M-9 -29 C-9 -34 -3 -34 0 -29 C3 -24 9 -24 9 -29 C9 -34 3 -34 0 -29 C-3 -24 -9 -24 -9 -29 Z"
        fill="none"
        stroke={TAROT_GOLD}
        stroke-width="1.2"
      />
      {/* 太陽の背景円 */}
      <circle cx="0" cy="2" r="22" fill={TAROT_GOLD_BRIGHT} fill-opacity="0.16" {...goldLine(0.6)} />
      {/* 獅子のたてがみ（花弁状） */}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI) / 6;
        const cx = Math.cos(a) * 13;
        const cy = 4 + Math.sin(a) * 13;
        return <circle key={i} cx={cx.toFixed(1)} cy={cy.toFixed(1)} r="4.8" fill={TAROT_OCHRE} fill-opacity="0.72" stroke={TAROT_GOLD_DEEP} stroke-width="0.5" />;
      })}
      {/* 獅子の顔 */}
      <circle cx="0" cy="4" r="10.5" fill={TAROT_GOLD_BRIGHT} {...ink(0.75)} />
      <path d="M-5 1 Q-3.5 -0.5 -2 1 M2 1 Q3.5 -0.5 5 1" fill="none" stroke={TAROT_INK} stroke-width="0.85" stroke-linecap="round" />
      <path d="M-2 5 L0 7 L2 5 Z" fill={TAROT_CRIMSON} />
      <path d="M-4 9 Q0 11.5 4 9" fill="none" stroke={TAROT_INK} stroke-width="0.75" stroke-linecap="round" />
      {/* 寄り添う花環 */}
      <path d="M-24 24 Q0 34 24 24" fill="none" stroke={TAROT_SAGE} stroke-width="1.1" />
      <circle cx="-12" cy="27.5" r="2.4" fill={TAROT_CRIMSON_SOFT} {...ink(0.45)} />
      <circle cx="0" cy="29.5" r="2.6" fill={TAROT_PARCHMENT_LIGHT} stroke={TAROT_GOLD_DEEP} stroke-width="0.5" />
      <circle cx="12" cy="27.5" r="2.4" fill={TAROT_CRIMSON_SOFT} {...ink(0.45)} />
    </g>
  );
}

/** IX 隠者 — 雪山の頂、六芒星を宿すランタンの光、旅の杖と外套 */
function HermitArt() {
  return (
    <g>
      {/* 夜空のアーチ */}
      <path d="M-30 22 V-26 A30 20 0 0 1 30 -26 V22 Z" fill={TAROT_INDIGO} fill-opacity="0.22" />
      {/* 雪山の頂 */}
      <path d="M-32 36 L-8 14 L8 18 L32 36 Z" fill={TAROT_PARCHMENT_LIGHT} {...ink(0.75)} />
      <path d="M-16 22 L-8 14 L0 16 L-6 24 Z" fill={TAROT_INDIGO_SOFT} fill-opacity="0.3" />
      {/* 隠者の外套とフード */}
      <path d="M-20 34 C-20 6 -16 -12 -8 -18 C-2 -22 3 -18 4 -11 C5 2 2 18 -2 34 Z" fill={TAROT_INDIGO} fill-opacity="0.82" {...ink(0.75)} />
      {/* 杖 */}
      <line x1="-18" y1="-12" x2="-22" y2="34" stroke={TAROT_OCHRE} stroke-width="1.3" stroke-linecap="round" />
      {/* 掲げたランタンと放射光 */}
      <line x1="2" y1="-8" x2="14" y2="-11" stroke={TAROT_INK} stroke-width="0.9" />
      <circle cx="14" cy="-3" r="12" fill={TAROT_GOLD_BRIGHT} fill-opacity="0.28" />
      <path d="M9 -9 L19 -9 L17 4 L11 4 Z" fill={TAROT_PARCHMENT_LIGHT} stroke={TAROT_GOLD_DEEP} stroke-width="0.8" />
      {/* 六芒星の灯火 */}
      <path d="M14 -7 L17 -1 L11 -1 Z M14 1 L17 -5 L11 -5 Z" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_GOLD_DEEP} stroke-width="0.45" />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i * Math.PI) / 4;
        return (
          <line
            key={i}
            x1={(14 + Math.cos(a) * 7.5).toFixed(1)}
            y1={(-3 + Math.sin(a) * 7.5).toFixed(1)}
            x2={(14 + Math.cos(a) * 12).toFixed(1)}
            y2={(-3 + Math.sin(a) * 12).toFixed(1)}
            {...goldLine(0.55)}
          />
        );
      })}
    </g>
  );
}

/** X 運命の輪 — 八輻の黄金の車輪、四隅の星雲、巡る刻の象徴 */
function WheelArt() {
  return (
    <g>
      {/* 四隅の雲と星 */}
      {[
        { x: -22, y: -27 },
        { x: 22, y: -27 },
        { x: -22, y: 27 },
        { x: 22, y: 27 },
      ].map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y})`}>
          <circle r="4.5" fill={TAROT_INDIGO_SOFT} fill-opacity="0.22" />
          <circle r="1.4" fill={TAROT_GOLD} />
        </g>
      ))}
      {/* 外輪と中輪 */}
      <circle cx="0" cy="0" r="23" fill={TAROT_GOLD_BRIGHT} fill-opacity="0.25" stroke={TAROT_GOLD_DEEP} stroke-width="1.2" />
      <circle cx="0" cy="0" r="17" fill={TAROT_PARCHMENT_LIGHT} fill-opacity="0.7" stroke={TAROT_GOLD} stroke-width="0.85" />
      <circle cx="0" cy="0" r="7" fill={TAROT_CRIMSON_SOFT} fill-opacity="0.32" stroke={TAROT_GOLD_DEEP} stroke-width="0.8" />
      {/* 8本のスポーク */}
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i * Math.PI) / 4;
        return (
          <line
            key={i}
            x1={(Math.cos(a) * 7).toFixed(1)}
            y1={(Math.sin(a) * 7).toFixed(1)}
            x2={(Math.cos(a) * 23).toFixed(1)}
            y2={(Math.sin(a) * 23).toFixed(1)}
            stroke={TAROT_GOLD_DEEP}
            stroke-width={i % 2 === 0 ? 0.9 : 0.55}
          />
        );
      })}
      {/* 中心の星 */}
      <circle cx="0" cy="0" r="2.6" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_INK} stroke-width="0.6" />
      {/* 上部のスフィンクス冠 */}
      <path d="M-7 -23 L0 -32 L7 -23 Z" fill={TAROT_INDIGO} fill-opacity="0.75" {...ink(0.65)} />
      {/* T A R O の四方位点 */}
      <text x="0" y="-18.5" text-anchor="middle" font-size="4.2" fill={TAROT_INK} font-weight="bold">T</text>
      <text x="19.5" y="1.5" text-anchor="middle" font-size="4.2" fill={TAROT_INK} font-weight="bold">A</text>
      <text x="0" y="21.5" text-anchor="middle" font-size="4.2" fill={TAROT_INK} font-weight="bold">R</text>
      <text x="-19.5" y="1.5" text-anchor="middle" font-size="4.2" fill={TAROT_INK} font-weight="bold">O</text>
    </g>
  );
}

/** XI 正義 — 双柱と幕、直立する両刃の剣、王冠、均衡の天秤 */
function JusticeArt() {
  return (
    <g>
      {/* 双柱と幕 */}
      <rect x="-26" y="-28" width="6" height="60" fill={TAROT_INK_SOFT} fill-opacity="0.24" {...ink(0.6)} />
      <rect x="20" y="-28" width="6" height="60" fill={TAROT_INK_SOFT} fill-opacity="0.24" {...ink(0.6)} />
      <rect x="-20" y="-24" width="40" height="44" fill={TAROT_PLUM} fill-opacity="0.14" />
      {/* 直立する正義の剣 */}
      <path d="M0 -34 L3 -26 L2.2 14 L-2.2 14 L-3 -26 Z" fill={TAROT_PARCHMENT_LIGHT} stroke={TAROT_INDIGO} stroke-width="0.75" />
      <line x1="0" y1="-31" x2="0" y2="13" stroke={TAROT_INDIGO} stroke-width="0.55" />
      <path d="M-10 14 H10 L7 17 H-7 Z" fill={TAROT_GOLD} {...ink(0.6)} />
      <rect x="-1.8" y="17" width="3.6" height="10" fill={TAROT_CRIMSON} {...ink(0.55)} />
      <circle cx="0" cy="29" r="2.6" fill={TAROT_GOLD_BRIGHT} {...ink(0.6)} />
      {/* 剣を飾る王冠 */}
      <path d="M-8 -18 L-6 -25 L0 -21 L6 -25 L8 -18 Z" fill={TAROT_GOLD_BRIGHT} fill-opacity="0.88" {...ink(0.6)} />
      {/* 均衡の天秤 */}
      <line x1="-22" y1="-4" x2="22" y2="-4" stroke={TAROT_GOLD_DEEP} stroke-width="1.2" stroke-linecap="round" />
      {/* 左皿 */}
      <path d="M-19 -4 L-25 8 M-19 -4 L-13 8" stroke={TAROT_GOLD} stroke-width="0.55" />
      <path d="M-26 8 Q-19 14 -12 8 Z" fill={TAROT_GOLD_BRIGHT} {...ink(0.6)} />
      {/* 右皿 */}
      <path d="M19 -4 L13 8 M19 -4 L25 8" stroke={TAROT_GOLD} stroke-width="0.55" />
      <path d="M12 8 Q19 14 26 8 Z" fill={TAROT_GOLD_BRIGHT} {...ink(0.6)} />
    </g>
  );
}

/** XII 吊るされた男 — 芽吹くT字の生木、逆さに吊られる姿、頭部の黄金光輪 */
function HangedManArt() {
  return (
    <g>
      {/* T字の生木 */}
      <rect x="-25" y="-26" width="50" height="5" rx="1.5" fill={TAROT_OCHRE} {...ink(0.75)} />
      <path d="M-23 -21 V32 M23 -21 V32" stroke={TAROT_OCHRE} stroke-width="2.2" />
      {/* 芽吹く若葉 */}
      <path d="M-25 -25 Q-30 -31 -22 -31 Z M25 -25 Q30 -31 22 -31 Z" fill={TAROT_SAGE_SOFT} stroke={TAROT_SAGE} stroke-width="0.5" />
      <path d="M-22 10 Q-29 6 -27 1 Z M22 6 Q29 2 27 -3 Z" fill={TAROT_SAGE_SOFT} stroke={TAROT_SAGE} stroke-width="0.5" />
      {/* 吊るす縄と交差する脚 */}
      <line x1="0" y1="-21" x2="0" y2="-8" stroke={TAROT_GOLD_DEEP} stroke-width="1" />
      <path d="M0 -8 L0 8 M0 -6 L10 0 L0 6" fill="none" stroke={TAROT_CRIMSON} stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      {/* 逆さの胴と組まれた腕 */}
      <path d="M-8 8 L8 8 L5 21 L-5 21 Z" fill={TAROT_INDIGO} fill-opacity="0.82" {...ink(0.7)} />
      <path d="M-7 13 L-12 20 L-4 22 M7 13 L12 20 L4 22" fill="none" stroke={TAROT_INK} stroke-width="0.8" />
      {/* 頭部の光輪（悟りの光） */}
      <circle cx="0" cy="26" r="10.5" fill={TAROT_GOLD_BRIGHT} fill-opacity="0.42" {...goldLine(0.65)} />
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i * Math.PI) / 5;
        return (
          <line
            key={i}
            x1={(Math.cos(a) * 6.5).toFixed(1)}
            y1={(26 + Math.sin(a) * 6.5).toFixed(1)}
            x2={(Math.cos(a) * 11.5).toFixed(1)}
            y2={(26 + Math.sin(a) * 11.5).toFixed(1)}
            {...goldLine(0.55)}
          />
        );
      })}
      <circle cx="0" cy="26" r="4.2" fill={TAROT_PARCHMENT_LIGHT} {...ink(0.7)} />
    </g>
  );
}

/** XIII 死神 — 双塔の間から昇る再生の太陽、五弁の白薔薇の旗、大鎌 */
function DeathArt() {
  return (
    <g>
      {/* 再生の朝日と双塔 */}
      <path d="M-12 18 A12 12 0 0 1 12 18 Z" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_GOLD_DEEP} stroke-width="0.6" />
      {[-15, -8, 0, 8, 15].map((dx, i) => (
        <line key={i} x1={dx * 0.7} y1={12 - Math.abs(dx) * 0.2} x2={dx * 1.15} y2={4 - Math.abs(dx) * 0.1} {...goldLine(0.5)} />
      ))}
      <rect x="-24" y="2" width="7" height="18" fill={TAROT_INDIGO} fill-opacity="0.6" {...ink(0.6)} />
      <rect x="17" y="2" width="7" height="18" fill={TAROT_INDIGO} fill-opacity="0.6" {...ink(0.6)} />
      {/* 静かな川面 */}
      <path d="M-30 20 H30 V36 H-30 Z" fill={TAROT_INDIGO_SOFT} fill-opacity="0.22" />
      <path d="M-22 25 Q-8 23 6 25 T26 25 M-18 30 Q0 28 18 30" fill="none" stroke={TAROT_INDIGO} stroke-width="0.55" opacity="0.5" />
      {/* 漆黒の旗と五弁の白い薔薇 */}
      <rect x="-15" y="-32" width="30" height="24" rx="1.5" fill={TAROT_INK} fill-opacity="0.88" stroke={TAROT_GOLD} stroke-width="0.7" />
      {Array.from({ length: 5 }).map((_, i) => {
        const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        return (
          <circle
            key={i}
            cx={(Math.cos(a) * 4.5).toFixed(1)}
            cy={(-20 + Math.sin(a) * 4.5).toFixed(1)}
            r="3.2"
            fill={TAROT_PARCHMENT_LIGHT}
            stroke={TAROT_GOLD_DEEP}
            stroke-width="0.45"
          />
        );
      })}
      <circle cx="0" cy="-20" r="2.2" fill={TAROT_GOLD_BRIGHT} />
      {/* 弧を描く大鎌 */}
      <path d="M-20 32 L14 -24" stroke={TAROT_INK} stroke-width="1.3" stroke-linecap="round" />
      <path d="M14 -24 C25 -18 24 -4 14 2 C19 -5 18 -14 10 -19 Z" fill={TAROT_PARCHMENT_LIGHT} stroke={TAROT_INDIGO} stroke-width="0.7" />
    </g>
  );
}

/** XIV 節制 — 二つの聖杯を斜めに巡る霊水の流れ、天使の翼、水辺のアイリスと遠方の王冠 */
function TemperanceArt() {
  return (
    <g>
      {/* 遠方の光る王冠と道 */}
      <circle cx="0" cy="-28" r="6" fill={TAROT_GOLD_BRIGHT} fill-opacity="0.5" />
      <path d="M-5 -28 L-3 -33 L0 -30 L3 -33 L5 -28 Z" fill={TAROT_GOLD_BRIGHT} {...ink(0.5)} />
      {/* 広がる天使の翼 */}
      <path d="M-2 -18 C-16 -24 -26 -14 -24 -2 C-16 -6 -8 -6 -2 -10 Z" fill={TAROT_CRIMSON_SOFT} fill-opacity="0.48" {...ink(0.6)} />
      <path d="M2 -18 C16 -24 26 -14 24 -2 C16 -6 8 -6 2 -10 Z" fill={TAROT_CRIMSON_SOFT} fill-opacity="0.48" {...ink(0.6)} />
      {/* 上の聖杯（左） */}
      <g transform="translate(-14 -4) rotate(22)">
        <path d="M-5 -4 H5 L3.5 3 Q0 6 -3.5 3 Z" fill={TAROT_GOLD_BRIGHT} {...ink(0.65)} />
        <line x1="0" y1="5" x2="0" y2="9" stroke={TAROT_GOLD_DEEP} stroke-width="1" />
      </g>
      {/* 下の聖杯（右） */}
      <g transform="translate(14 12) rotate(-18)">
        <path d="M-5 -4 H5 L3.5 3 Q0 6 -3.5 3 Z" fill={TAROT_GOLD_BRIGHT} {...ink(0.65)} />
        <line x1="0" y1="5" x2="0" y2="9" stroke={TAROT_GOLD_DEEP} stroke-width="1" />
      </g>
      {/* 二つの聖杯を繋ぐ光の霊水 */}
      <path
        d="M-9 -2 C-2 0 4 4 10 9"
        fill="none"
        stroke={TAROT_INDIGO_SOFT}
        stroke-width="2.6"
        stroke-linecap="round"
        opacity="0.7"
      />
      <path d="M-9 -2 C-2 0 4 4 10 9" fill="none" stroke={TAROT_PARCHMENT_LIGHT} stroke-width="0.9" stroke-linecap="round" />
      {/* 水辺とアイリスの花 */}
      <path d="M-30 24 Q0 20 30 24 V36 H-30 Z" fill={TAROT_INDIGO_SOFT} fill-opacity="0.28" />
      <path d="M-20 32 L-18 18 M-16 32 L-14 22" stroke={TAROT_SAGE} stroke-width="0.9" />
      <circle cx="-18" cy="17" r="2.5" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_GOLD_DEEP} stroke-width="0.45" />
    </g>
  );
}

/** XV 悪魔 — 逆五芒星、角と蝙蝠翼のシルエット、松明の炎、緩く結ばれた双鎖 */
function DevilArt() {
  const pts = Array.from({ length: 5 }, (_, i) => {
    const a = (i * 2 * Math.PI) / 5 + Math.PI / 2;
    return [Math.cos(a) * 11, -18 + Math.sin(a) * 11];
  });
  const invStar = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)} L${pts[2][0].toFixed(1)} ${pts[2][1].toFixed(1)} L${pts[4][0].toFixed(1)} ${pts[4][1].toFixed(1)} L${pts[1][0].toFixed(1)} ${pts[1][1].toFixed(1)} L${pts[3][0].toFixed(1)} ${pts[3][1].toFixed(1)} Z`;

  return (
    <g>
      {/* 闇のアーチ背景 */}
      <path d="M-28 34 V-20 A28 22 0 0 1 28 -20 V34 Z" fill={TAROT_INK} fill-opacity="0.18" />
      {/* 逆五芒星 */}
      <circle cx="0" cy="-18" r="12" fill="none" stroke={TAROT_CRIMSON} stroke-width="0.65" opacity="0.7" />
      <path d={invStar} fill="none" stroke={TAROT_CRIMSON} stroke-width="0.95" />
      {/* 蝙蝠翼 */}
      <path
        d="M-3 -4 C-14 -14 -26 -8 -27 8 C-21 3 -16 7 -12 3 C-8 7 -5 4 -3 6 Z"
        fill={TAROT_INK}
        fill-opacity="0.78"
        {...ink(0.65)}
      />
      <path
        d="M3 -4 C14 -14 26 -8 27 8 C21 3 16 7 12 3 C8 7 5 4 3 6 Z"
        fill={TAROT_INK}
        fill-opacity="0.78"
        {...ink(0.65)}
      />
      {/* 炎の松明 */}
      <path d="M0 -6 C3 -1 3 4 0 8 C-3 4 -3 -1 0 -6 Z" fill={TAROT_CRIMSON_SOFT} stroke={TAROT_GOLD_BRIGHT} stroke-width="0.6" />
      {/* 黒い台座と緩い鎖 */}
      <rect x="-15" y="14" width="30" height="16" rx="1" fill={TAROT_INK} fill-opacity="0.85" stroke={TAROT_GOLD_DEEP} stroke-width="0.7" />
      <circle cx="0" cy="22" r="2.8" fill="none" stroke={TAROT_GOLD} stroke-width="1" />
      <path d="M-2.8 22 Q-14 22 -22 30 M2.8 22 Q14 22 22 30" fill="none" stroke={TAROT_GOLD_DEEP} stroke-width="1" stroke-dasharray="2.5 1.8" />
    </g>
  );
}

/** XVI 塔 — 嵐の夜空、稲妻に打たれる石塔、吹き飛ぶ王冠、舞い散る火の粉 */
function TowerArt() {
  return (
    <g>
      {/* 嵐の夜空 */}
      <path d="M-30 34 V-24 A30 20 0 0 1 30 -24 V34 Z" fill={TAROT_INDIGO} fill-opacity="0.28" />
      {/* 岩山 */}
      <path d="M-26 36 L-12 22 L12 22 L26 36 Z" fill={TAROT_INK_SOFT} fill-opacity="0.55" {...ink(0.7)} />
      {/* 石塔本体 */}
      <path d="M-10 24 L-7 -12 L7 -12 L10 24 Z" fill={TAROT_INK_SOFT} fill-opacity="0.78" {...ink(0.8)} />
      {/* 塔の窓（炎が漏れる） */}
      <rect x="-2.2" y="-5" width="4.4" height="6" rx="2" fill={TAROT_GOLD_BRIGHT} />
      <rect x="-2.2" y="6" width="4.4" height="6" rx="2" fill={TAROT_CRIMSON_SOFT} />
      {/* 吹き飛ぶ王冠 */}
      <g transform="translate(-8 -22) rotate(-24)">
        <path d="M-7 4 L-5 -4 L0 0 L5 -4 L7 4 Z" fill={TAROT_GOLD_BRIGHT} {...ink(0.65)} />
      </g>
      {/* 稲妻 */}
      <path
        d="M24 -36 L8 -19 L14 -17 L-2 -8"
        fill="none"
        stroke={TAROT_GOLD_BRIGHT}
        stroke-width="2.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path d="M24 -36 L8 -19 L14 -17 L-2 -8" fill="none" stroke={TAROT_PARCHMENT_LIGHT} stroke-width="0.8" />
      {/* 舞い散る火の粉 */}
      {[
        { x: -18, y: -6 },
        { x: 16, y: -4 },
        { x: -16, y: 8 },
        { x: 18, y: 10 },
        { x: 11, y: -26 },
      ].map((p, i) => (
        <path
          key={i}
          d={`M${p.x} ${p.y - 2.5} Q${p.x + 2} ${p.y} ${p.x} ${p.y + 2.5} Q${p.x - 2} ${p.y} ${p.x} ${p.y - 2.5} Z`}
          fill={TAROT_CRIMSON_SOFT}
        />
      ))}
    </g>
  );
}

/** XVII 星 — 黄金の八芒星と七つの小星、澄んだ泉と注がれる水、希望の鳥 */
function StarArt() {
  return (
    <g>
      {/* 宵の空 */}
      <path d="M-30 16 V-24 A30 20 0 0 1 30 -24 V16 Z" fill={TAROT_INDIGO} fill-opacity="0.22" />
      {/* 中央の大きな八芒星 */}
      <g transform="translate(0 -16)">
        <path
          d="M0 -13 L2.6 -3.5 L12 0 L2.6 3.5 L0 13 L-2.6 3.5 L-12 0 L-2.6 -3.5 Z"
          fill={TAROT_GOLD_BRIGHT}
          stroke={TAROT_GOLD_DEEP}
          stroke-width="0.6"
        />
        <path
          d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z"
          transform="rotate(45)"
          fill={TAROT_GOLD}
          opacity="0.85"
        />
      </g>
      {/* 周囲の7つの星 */}
      {[
        { x: -18, y: -24 },
        { x: 18, y: -24 },
        { x: -22, y: -10 },
        { x: 22, y: -10 },
        { x: -13, y: -3 },
        { x: 13, y: -3 },
        { x: 0, y: -33 },
      ].map((s, i) => (
        <path
          key={i}
          d={`M${s.x} ${s.y - 3.2} L${s.x + 0.9} ${s.y - 0.9} L${s.x + 3.2} ${s.y} L${s.x + 0.9} ${s.y + 0.9} L${s.x} ${s.y + 3.2} L${s.x - 0.9} ${s.y + 0.9} L${s.x - 3.2} ${s.y} L${s.x - 0.9} ${s.y - 0.9} Z`}
          fill={TAROT_GOLD_BRIGHT}
          stroke={TAROT_GOLD_DEEP}
          stroke-width="0.3"
        />
      ))}
      {/* 水瓶と波紋の泉 */}
      <path d="M-30 18 Q0 14 30 18 V36 H-30 Z" fill={TAROT_INDIGO_SOFT} fill-opacity="0.34" />
      <ellipse cx="-8" cy="26" rx="11" ry="3" fill="none" stroke={TAROT_PARCHMENT_LIGHT} stroke-width="0.6" opacity="0.8" />
      <ellipse cx="10" cy="29" rx="8" ry="2.2" fill="none" stroke={TAROT_PARCHMENT_LIGHT} stroke-width="0.55" opacity="0.7" />
      {/* 注がれる二筋の光の雫 */}
      <path d="M-8 6 Q-12 14 -8 24 M8 6 Q12 14 10 26" fill="none" stroke={TAROT_GOLD_BRIGHT} stroke-width="1.1" stroke-linecap="round" />
      <circle cx="-8" cy="5" r="3" fill={TAROT_GOLD} {...ink(0.55)} />
      <circle cx="8" cy="5" r="3" fill={TAROT_GOLD} {...ink(0.55)} />
    </g>
  );
}

/** XVIII 月 — 満月と三日月、双塔、曲がりくねる小道、狼と犬、水面のザリガニ */
function MoonArt() {
  return (
    <g>
      {/* 夜空 */}
      <path d="M-30 16 V-24 A30 20 0 0 1 30 -24 V16 Z" fill={TAROT_INDIGO} fill-opacity="0.32" />
      {/* 満月と内側の三日月 */}
      <circle cx="0" cy="-21" r="11" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_GOLD_DEEP} stroke-width="0.7" />
      <path d="M2 -30 A9.5 9.5 0 1 0 2 -12 A7 7 0 1 1 2 -30 Z" fill={TAROT_OCHRE} opacity="0.55" />
      {/* 滴る黄金の露 */}
      {[-12, -5, 0, 5, 12].map((x, i) => (
        <circle key={i} cx={x} cy={-6 + (i % 2) * 3} r="1" fill={TAROT_GOLD_BRIGHT} />
      ))}
      {/* 双塔 */}
      <rect x="-25" y="0" width="8" height="18" fill={TAROT_PARCHMENT_LIGHT} {...ink(0.7)} />
      <rect x="17" y="0" width="8" height="18" fill={TAROT_PARCHMENT_LIGHT} {...ink(0.7)} />
      {/* 丘と曲がりくねる小道 */}
      <path d="M-30 18 Q-12 14 0 18 Q12 14 30 18 V36 H-30 Z" fill={TAROT_SAGE} fill-opacity="0.28" />
      <path d="M0 15 Q-5 21 2 26 T0 36" fill="none" stroke={TAROT_GOLD_BRIGHT} stroke-width="2.2" stroke-linecap="round" />
      {/* 遠吠えする狼と犬のシルエット */}
      <path d="M-21 28 L-17 20 L-13 22 L-11 28 Z" fill={TAROT_INDIGO} fill-opacity="0.85" />
      <path d="M21 28 L17 20 L13 22 L11 28 Z" fill={TAROT_INK_SOFT} fill-opacity="0.85" />
      {/* 手前の水辺 */}
      <ellipse cx="0" cy="33" rx="18" ry="4" fill={TAROT_INDIGO_SOFT} fill-opacity="0.45" />
    </g>
  );
}

/** XIX 太陽 — 十六条の光芒を放つ太陽、煉瓦の壁、咲き誇る向日葵 */
function SunArt() {
  return (
    <g>
      {/* 十六条の光芒（直線と波線交互） */}
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i * Math.PI) / 8;
        const r1 = 13.5;
        const r2 = i % 2 === 0 ? 26 : 21;
        return (
          <line
            key={i}
            x1={(Math.cos(a) * r1).toFixed(1)}
            y1={(-13 + Math.sin(a) * r1).toFixed(1)}
            x2={(Math.cos(a) * r2).toFixed(1)}
            y2={(-13 + Math.sin(a) * r2).toFixed(1)}
            stroke={i % 2 === 0 ? TAROT_GOLD : TAROT_CRIMSON_SOFT}
            stroke-width={i % 2 === 0 ? 1.1 : 0.7}
            stroke-linecap="round"
          />
        );
      })}
      {/* 太陽本体 */}
      <circle cx="0" cy="-13" r="12" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_GOLD_DEEP} stroke-width="0.8" />
      <circle cx="0" cy="-13" r="9.5" fill="none" stroke={TAROT_OCHRE} stroke-width="0.45" opacity="0.6" />
      {/* 穏やかな太陽の顔 */}
      <circle cx="-3.5" cy="-15" r="1" fill={TAROT_INK} />
      <circle cx="3.5" cy="-15" r="1" fill={TAROT_INK} />
      <path d="M-3.5 -10 Q0 -7.5 3.5 -10" fill="none" stroke={TAROT_INK} stroke-width="0.75" stroke-linecap="round" />
      {/* 庭園の低い石壁 */}
      <rect x="-28" y="18" width="56" height="16" fill={TAROT_OCHRE} fill-opacity="0.32" {...ink(0.7)} />
      <path d="M-28 24 H28 M-28 29 H28 M-14 18 V24 M0 24 V29 M14 18 V24" stroke={TAROT_INK_SOFT} stroke-width="0.45" opacity="0.6" />
      {/* 咲き誇る3輪の向日葵 */}
      {[-16, 0, 16].map((x, i) => {
        const y = i === 1 ? 12 : 15;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <line x1="0" y1="4" x2="0" y2="18" stroke={TAROT_SAGE} stroke-width="1.2" />
            <circle r="5.2" fill={TAROT_GOLD_BRIGHT} stroke={TAROT_OCHRE} stroke-width="0.65" />
            <circle r="2.6" fill={TAROT_INK_SOFT} />
          </g>
        );
      })}
    </g>
  );
}

/** XX 審判 — 雲間から響く天使のラッパ、紅十字の旗、目覚めの光波 */
function JudgmentArt() {
  return (
    <g>
      {/* 雲と光のアーチ */}
      <path d="M-28 -18 Q-18 -26 -8 -20 Q0 -28 8 -20 Q18 -26 28 -18" fill="none" stroke={TAROT_GOLD} stroke-width="0.8" />
      {/* 黄金のラッパ */}
      <path d="M0 -34 L-2 -14 L-9 -4 L9 -4 L2 -14 Z" fill={TAROT_GOLD_BRIGHT} {...ink(0.75)} />
      {/* 紅十字の旗 */}
      <rect x="-12" y="-2" width="24" height="16" rx="1" fill={TAROT_PARCHMENT_LIGHT} {...ink(0.7)} />
      <path d="M0 -2 V14 M-12 6 H12" stroke={TAROT_CRIMSON} stroke-width="2.4" />
      {/* 降り注ぐ響きの波 */}
      <path d="M-18 19 Q0 14 18 19 M-24 24 Q0 18 24 24" fill="none" stroke={TAROT_GOLD} stroke-width="0.8" stroke-dasharray="2 2" />
      {/* 水平線と目覚めのシルエット */}
      <path d="M-30 28 H30 V36 H-30 Z" fill={TAROT_INDIGO_SOFT} fill-opacity="0.28" />
      <circle cx="-12" cy="25" r="2.2" fill={TAROT_INDIGO} />
      <circle cx="0" cy="23" r="2.5" fill={TAROT_INDIGO} />
      <circle cx="12" cy="25" r="2.2" fill={TAROT_INDIGO} />
    </g>
  );
}

/** XXI 世界 — 月桂樹の楕円リース、紅の無限リボン、四隅の守護星、中央の舞い */
function WorldArt() {
  return (
    <g>
      {/* 四隅の四元素守護星 */}
      {[
        { x: -23, y: -29, color: TAROT_GOLD },
        { x: 23, y: -29, color: TAROT_INDIGO_SOFT },
        { x: -23, y: 29, color: TAROT_CRIMSON_SOFT },
        { x: 23, y: 29, color: TAROT_SAGE },
      ].map((c, i) => (
        <g key={i} transform={`translate(${c.x} ${c.y})`}>
          <circle r="4.5" fill={c.color} fill-opacity="0.25" stroke={c.color} stroke-width="0.6" />
          <circle r="1.5" fill={c.color} />
        </g>
      ))}
      {/* 月桂樹のリース */}
      <ellipse cx="0" cy="0" rx="18" ry="28" fill={TAROT_GOLD_BRIGHT} fill-opacity="0.14" stroke={TAROT_SAGE} stroke-width="3.2" />
      <ellipse cx="0" cy="0" rx="18" ry="28" fill="none" stroke={TAROT_GOLD_BRIGHT} stroke-width="0.7" stroke-dasharray="2.5 2.5" />
      {/* 上下の紅のリボン */}
      <path d="M-7 -28 Q0 -33 7 -28 Q0 -23 -7 -28 Z" fill={TAROT_CRIMSON} {...ink(0.5)} />
      <path d="M-7 28 Q0 33 7 28 Q0 23 -7 28 Z" fill={TAROT_CRIMSON} {...ink(0.5)} />
      {/* リース内部の祝福の舞いシルエット */}
      <circle cx="0" cy="-12" r="3.6" fill={TAROT_PARCHMENT_LIGHT} {...ink(0.7)} />
      <path d="M0 -8 C-5 -2 -4 6 -6 16 M0 -8 C5 -2 4 6 6 12" fill="none" stroke={TAROT_INK} stroke-width="1" stroke-linecap="round" />
      <path d="M-10 -4 Q0 6 10 -2" fill="none" stroke={TAROT_PLUM_SOFT} stroke-width="2.4" stroke-linecap="round" opacity="0.75" />
      {/* 両手の小さなワンド */}
      <line x1="-11" y1="-10" x2="-7" y2="-2" stroke={TAROT_GOLD_DEEP} stroke-width="1" stroke-linecap="round" />
      <line x1="11" y1="-10" x2="7" y2="-2" stroke={TAROT_GOLD_DEEP} stroke-width="1" stroke-linecap="round" />
    </g>
  );
}
