import styles from './Philosophy.module.css';

const pillars = [
  { number: '01', title: 'Clarity', body: 'We strip away the noise to find the essential truth of your brand — then build everything from that foundation.' },
  { number: '02', title: 'Craft', body: 'Every detail is considered. Every choice is intentional. We believe great brands live in the details others overlook.' },
  { number: '03', title: 'Resonance', body: 'Beautiful design moves people. We create identities that don\'t just look good — they make people feel something.' },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className={styles.section}>
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.left}>
            <p className={styles.eyebrow}>Our Philosophy</p>
            <h2 className={styles.title}>
              The Principles
              <br />
              Behind the <em>Light</em>
            </h2>
            <p className={styles.body}>
              At Lumirah, we believe a brand is more than a mark — it's a living expression
              of what you stand for. Our process is rooted in deep listening, rigorous thinking,
              and fearless creativity.
            </p>
            <div className={styles.stat}>
              <span className={styles.statNum}>120+</span>
              <span className={styles.statLabel}>Brands Transformed</span>
            </div>
          </div>

          <div className={styles.right}>
            {pillars.map((p) => (
              <div key={p.number} className={styles.pillar}>
                <span className={styles.pillarNum}>{p.number}</span>
                <div>
                  <h3 className={styles.pillarTitle}>{p.title}</h3>
                  <p className={styles.pillarBody}>{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
