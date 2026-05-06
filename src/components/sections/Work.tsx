import styles from './Work.module.css';

const projects = [
  {
    title: 'Velour Collective',
    category: 'Fashion Brand Identity',
    accent: '#B89B6A',
    bg: '#141210',
    initials: 'VC',
  },
  {
    title: 'Norda Spirits',
    category: 'Packaging & Identity',
    accent: '#7BA99A',
    bg: '#0E1412',
    initials: 'NS',
  },
  {
    title: 'Ephemera Studio',
    category: 'Art Direction',
    accent: '#A89BBB',
    bg: '#12101A',
    initials: 'ES',
  },
  {
    title: 'Aurum Financial',
    category: 'Corporate Rebrand',
    accent: '#C9A96E',
    bg: '#141210',
    initials: 'AF',
  },
  {
    title: 'Sable & Stone',
    category: 'Visual Identity System',
    accent: '#A0968A',
    bg: '#121212',
    initials: 'SS',
  },
  {
    title: 'Drift Coffee Co.',
    category: 'Brand Strategy & Design',
    accent: '#B07D5A',
    bg: '#141210',
    initials: 'DC',
  },
];

export default function Work() {
  return (
    <section id="work" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <p className={styles.eyebrow}>Selected Work</p>
          <h2 className={styles.title}>
            Brands We've
            <br />
            <em>Brought to Life</em>
          </h2>
        </div>

        <div className={styles.grid}>
          {projects.map((p) => (
            <div key={p.title} className={styles.card} style={{ '--card-bg': p.bg, '--card-accent': p.accent } as React.CSSProperties}>
              <div className={styles.cardVisual}>
                <div className={styles.monogram} style={{ color: p.accent }}>
                  {p.initials}
                </div>
                <div className={styles.cardGlow} style={{ background: `radial-gradient(circle at center, ${p.accent}18 0%, transparent 70%)` }} />
              </div>
              <div className={styles.cardInfo}>
                <p className={styles.cardCategory}>{p.category}</p>
                <h3 className={styles.cardTitle}>{p.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
