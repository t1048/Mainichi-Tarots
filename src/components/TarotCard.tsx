import { useRef, useState } from 'preact/hooks';
import { orientationLabel, type TarotCard, type Orientation } from '../data/tarot-meta';
import { CardBackSvg, CardFrontSvg, suitAccentColor } from './tarot/tarot-card-svg';
import { TarotLightbox } from './TarotLightbox';
import styles from './TarotCard.module.css';

interface Props {
  card: TarotCard;
  orientation: Orientation;
  size?: 'sm' | 'md' | 'lg';
  revealed?: boolean;
  inspectable?: boolean;
}

const SIZE: Record<NonNullable<Props['size']>, { w: number; h: number }> = {
  sm: { w: 110, h: 175 },
  md: { w: 180, h: 290 },
  lg: { w: 240, h: 380 },
};

export function TarotCard({
  card,
  orientation,
  size = 'md',
  revealed = true,
  inspectable = false,
}: Props) {
  const { w, h } = SIZE[size];
  const accent = suitAccentColor(card.suit);
  const flipped = orientation === 'reversed';
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const canInspect = inspectable && revealed;

  const handleClose = () => {
    setLightboxOpen(false);
    triggerRef.current?.focus();
  };

  const cardBody = (
    <div
      class={`${styles.card} ${styles[size]} ${revealed ? styles.revealed : ''}`}
      style={{ width: `${w}px`, height: `${h}px` }}
    >
      <div class={styles.inner}>
        <div class={`${styles.orient} ${flipped ? styles.flipped : ''}`}>
          <div class={styles.back} aria-hidden="true">
            <CardBackSvg cardId={card.id} />
          </div>
          <div class={styles.front} style={{ ['--accent' as string]: accent }}>
            <CardFrontSvg card={card} accent={accent} />
          </div>
        </div>
      </div>
    </div>
  );

  if (!canInspect) {
    return cardBody;
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        class={styles.cardBtn}
        onClick={() => setLightboxOpen(true)}
        aria-label={`${card.nameJp}（${orientationLabel(orientation)}）を拡大して見る`}
      >
        {cardBody}
      </button>
      {lightboxOpen && (
        <TarotLightbox card={card} orientation={orientation} onClose={handleClose} />
      )}
    </>
  );
}
