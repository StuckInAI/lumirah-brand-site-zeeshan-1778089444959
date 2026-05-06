import styles from './Marquee.module.css';

const brands = [
  'Strategy', 'Identity Design', 'Visual Storytelling', 'Brand Voice',
  'Packaging', 'Digital Experience', 'Art Direction', 'Logo Design',
  'Typography', 'Brand Guidelines', 'Campaign Design', 'Motion Identity',
];

export default function Marquee() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.track}>
        {[...brands, ...brands].map((b, i) => (
          <span key={i} className={styles.item}>
            {b}
            <span className={styles.dot}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
