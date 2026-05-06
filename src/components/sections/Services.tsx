import { Sparkles, Layers, MessageSquare, Monitor, Package, BarChart2 } from 'lucide-react';
import styles from './Services.module.css';

const services = [
  {
    Icon: Sparkles,
    title: 'Brand Identity',
    description: 'Comprehensive visual systems — logos, color palettes, typography, and guidelines that make your brand unmistakable.',
  },
  {
    Icon: MessageSquare,
    title: 'Brand Strategy',
    description: 'Deep positioning work that defines your why, who, and how — the strategic foundation every great brand is built upon.',
  },
  {
    Icon: Layers,
    title: 'Art Direction',
    description: 'Cohesive visual direction across all touchpoints, ensuring every image tells the same compelling story.',
  },
  {
    Icon: Monitor,
    title: 'Digital Experience',
    description: 'Website design and digital brand expressions that translate identity seamlessly into the online world.',
  },
  {
    Icon: Package,
    title: 'Packaging Design',
    description: 'Shelf-worthy packaging that stops browsers and converts them into buyers through design and material storytelling.',
  },
  {
    Icon: BarChart2,
    title: 'Brand Audits',
    description: 'Rigorous analysis of your current brand health with a clear roadmap to elevate consistency and impact.',
  },
];

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <p className={styles.eyebrow}>What We Do</p>
          <h2 className={styles.title}>
            Services Built for
            <br />
            <em>Lasting Impact</em>
          </h2>
          <p className={styles.subtitle}>
            From strategy to execution, we offer a full spectrum of branding services
            designed to position you as the definitive choice in your market.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map(({ Icon, title, description }) => (
            <div key={title} className={styles.card}>
              <div className={styles.iconWrap}>
                <Icon size={22} strokeWidth={1.5} />
              </div>
              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardDesc}>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
