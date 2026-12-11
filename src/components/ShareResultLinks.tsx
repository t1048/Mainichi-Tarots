import buttonStyles from './Button.module.css';
import styles from './ShareResultLinks.module.css';

const SITE_URL = 'https://t1048.github.io/Mainichi-Tarots/';
const KOFI_URL = 'https://ko-fi.com/t1048';

interface Props {
  /** 占いの名前（シェア文に入る） */
  label: string;
  /** ハッシュルート（例: "/tarot"）。省略時はトップ */
  path?: string;
}

export function ShareResultLinks({ label, path }: Props) {
  const url = path ? `${SITE_URL}#${path}` : SITE_URL;
  const text = `「${label}」で占ってみました🔮 無料で遊べる占いアプリ「毎日タロット＆占い」`;
  const params = new URLSearchParams({ text, url, hashtags: '毎日タロット' });
  const shareHref = `https://x.com/intent/post?${params.toString()}`;

  return (
    <>
      <a
        class={`${buttonStyles.btn} ${buttonStyles.secondary} ${buttonStyles.md} ${styles.share}`}
        href={shareHref}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span class={buttonStyles.label}>𝕏 でシェア</span>
      </a>
      <a class={styles.kofi} href={KOFI_URL} target="_blank" rel="noopener noreferrer">
        ☕ 気に入ったら Ko-fi で応援
      </a>
    </>
  );
}
