import { useEffect, useRef, useState } from 'preact/hooks';
import { orientationLabel, type Orientation, type TarotCard } from '../data/tarot-meta';
import { CardFrontSvg, suitAccentColor } from './tarot/tarot-card-svg';
import styles from './TarotLightbox.module.css';

interface Props {
  card: TarotCard;
  orientation: Orientation;
  onClose: () => void;
}

export function TarotLightbox({ card, orientation, onClose }: Props) {
  const [viewOrient, setViewOrient] = useState<Orientation>(orientation);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const accent = suitAccentColor(card.suit);
  const tone = viewOrient === 'upright' ? card.upright : card.reversed;

  useEffect(() => {
    closeBtnRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  const toggleOrientation = () => {
    setViewOrient((prev) => (prev === 'upright' ? 'reversed' : 'upright'));
  };

  return (
    <div
      class={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label={`${card.nameJp}の拡大表示`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div class={styles.dialog}>
        <button
          ref={closeBtnRef}
          type="button"
          class={styles.closeBtn}
          onClick={onClose}
          aria-label="閉じる"
        >
          ✕
        </button>

        <div
          class={`${styles.cardStage} ${viewOrient === 'reversed' ? styles.flipped : ''}`}
          style={{ ['--accent' as string]: accent }}
        >
          <CardFrontSvg card={card} accent={accent} uid="lightbox" />
        </div>

        <div class={styles.header}>
          <h3 class={styles.title}>{card.nameJp}</h3>
          {card.nameEn && <span class={styles.subtitle}>{card.nameEn}</span>}
          <div class={styles.badgeRow}>
            <span class={styles.orientBadge}>{orientationLabel(viewOrient)}</span>
            <button type="button" class={styles.flipBtn} onClick={toggleOrientation}>
              {viewOrient === 'upright' ? '逆位置で見る' : '正位置で見る'}
            </button>
          </div>
        </div>

        <div class={styles.keywords}>
          {tone.keywords.map((kw) => (
            <span key={kw} class={styles.keyword}>
              {kw}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
