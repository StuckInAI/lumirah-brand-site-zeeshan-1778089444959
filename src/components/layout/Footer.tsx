import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={clsx('container', styles.inner)}>
        <div className={styles.brand}>
          <span className={styles.logoMark}>L</span>
          <span className={styles.logoText}>umirah</span>
        </div>
        <p className={styles.tagline}>Illuminate Your Brand</p>
        <p className={styles.copy}>© {year} Lumirah. All rights reserved.</p>
      </div>
    </footer>
  );
}

import clsx from 'clsx';
