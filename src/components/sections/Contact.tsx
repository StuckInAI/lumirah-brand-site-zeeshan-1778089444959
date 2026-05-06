import { useState } from 'react';
import { Send, Mail, MapPin } from 'lucide-react';
import styles from './Contact.module.css';

type FormState = {
  name: string;
  email: string;
  company: string;
  message: string;
};

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.info}>
            <p className={styles.eyebrow}>Get In Touch</p>
            <h2 className={styles.title}>
              Ready to
              <br />
              <em>Illuminate?</em>
            </h2>
            <p className={styles.body}>
              We take on a select number of projects each quarter to ensure every brand
              receives the depth of attention it deserves. Let's explore if we're the right fit.
            </p>

            <div className={styles.details}>
              <div className={styles.detailItem}>
                <Mail size={16} strokeWidth={1.5} className={styles.detailIcon} />
                <span>hello@lumirah.studio</span>
              </div>
              <div className={styles.detailItem}>
                <MapPin size={16} strokeWidth={1.5} className={styles.detailIcon} />
                <span>New York · London · Paris</span>
              </div>
            </div>
          </div>

          <div className={styles.formWrap}>
            {submitted ? (
              <div className={styles.success}>
                <div className={styles.successIcon}>✦</div>
                <h3 className={styles.successTitle}>Message Received</h3>
                <p className={styles.successBody}>
                  Thank you for reaching out. We'll be in touch within 48 hours.
                </p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="name">Full Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className={styles.input}
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={styles.input}
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="company">Company / Project</label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    className={styles.input}
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Your company name"
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="message">Tell Us About Your Vision</label>
                  <textarea
                    id="message"
                    name="message"
                    className={styles.textarea}
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Share your brand's story and what you're hoping to achieve..."
                  />
                </div>
                <button type="submit" className={styles.submitBtn}>
                  <span>Send Inquiry</span>
                  <Send size={15} strokeWidth={1.5} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
