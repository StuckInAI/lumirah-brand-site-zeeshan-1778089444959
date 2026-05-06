import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    quote: 'Lumirah didn\'t just design our brand — they uncovered who we truly are. The result is an identity that feels deeply authentic and impossibly beautiful.',
    author: 'Isabelle Fontaine',
    role: 'Founder',
    company: 'Velour Collective',
  },
  {
    quote: 'Working with Lumirah was transformative. They asked questions no one had ever asked us before, and the brand they created answers them perfectly.',
    author: 'Marcus Aelred',
    role: 'CEO',
    company: 'Aurum Financial',
  },
  {
    quote: 'The packaging Lumirah designed tripled our shelf pickup rate within two months. Strategic, beautiful, and utterly precise.',
    author: 'Soren Lindqvist',
    role: 'Creative Director',
    company: 'Norda Spirits',
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  const t = testimonials[active];

  return (
    <section className={styles.section}>
      <div className="container">
        <p className={styles.eyebrow}>Client Stories</p>
        <div className={styles.card}>
          <Quote size={32} strokeWidth={1} className={styles.quoteIcon} />
          <blockquote className={styles.quote}>{t.quote}</blockquote>
          <div className={styles.author}>
            <div className={styles.avatar}>
              {t.author.split(' ').map((n) => n[0]).join('')}
            </div>
            <div>
              <p className={styles.authorName}>{t.author}</p>
              <p className={styles.authorRole}>{t.role}, {t.company}</p>
            </div>
          </div>
          <div className={styles.controls}>
            <button className={styles.arrow} onClick={prev} aria-label="Previous">
              <ChevronLeft size={18} />
            </button>
            <div className={styles.dots}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
                  onClick={() => setActive(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button className={styles.arrow} onClick={next} aria-label="Next">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
