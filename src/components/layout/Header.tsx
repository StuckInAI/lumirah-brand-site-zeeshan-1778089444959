import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import clsx from 'clsx';
import styles from './Header.module.css';

const navItems = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={clsx(styles.header, scrolled && styles.scrolled)}>
      <div className={clsx('container', styles.inner)}>
        <a href="/" className={styles.logo}>
          <span className={styles.logoMark}>L</span>
          <span className={styles.logoText}>umirah</span>
        </a>

        <nav className={styles.nav}>
          {navItems.map((item) => (
            <button
              key={item.label}
              className={styles.navLink}
              onClick={() => handleNavClick(item.href)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button className={styles.ctaBtn} onClick={() => handleNavClick('#contact')}>
          Let's Talk
        </button>

        <button
          className={styles.menuToggle}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          {navItems.map((item) => (
            <button
              key={item.label}
              className={styles.mobileNavLink}
              onClick={() => handleNavClick(item.href)}
            >
              {item.label}
            </button>
          ))}
          <button className={styles.mobileCta} onClick={() => handleNavClick('#contact')}>
            Let's Talk
          </button>
        </div>
      )}
    </header>
  );
}
