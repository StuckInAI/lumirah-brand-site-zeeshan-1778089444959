import { useEffect, useRef } from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const y = window.scrollY;
      el.style.transform = `translateY(${y * 0.3}px)`;
      el.style.opacity = String(1 - y / 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCta = () => {
    const el = document.querySelector('#work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContact = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.hero}>
      <div className={styles.bgOrb1} />
      <div className={styles.bgOrb2} />
      <div className={styles.noise} />

      <div ref={scrollRef} className={styles.content}>
        <p className={styles.eyebrow}>Premium Branding Agency</p>
        <h1 className={styles.headline}>
          We Craft Brands That
          <br />
          <em>Illuminate</em> &amp; Endure
        </h1>
        <p className={styles.subheadline}>
          Lumirah transforms ambitious visions into luminous identities —
          blending strategy, design, and storytelling into brands that captivate.
        </p>
        <div className={styles.actions}>
          <button className={styles.primaryBtn} onClick={handleCta}>
            Explore Our Work
          </button>
          <button className={styles.secondaryBtn} onClick={handleContact}>
            Start a Project
          </button>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <span className={styles.scrollLine} />
        <span className={styles.scrollLabel}>Scroll</span>
      </div>
    </section>
  );
}
