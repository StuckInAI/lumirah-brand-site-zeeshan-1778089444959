import Header from '@/components/layout/Header';
import Hero from '@/components/sections/Hero';
import Marquee from '@/components/sections/Marquee';
import Services from '@/components/sections/Services';
import Work from '@/components/sections/Work';
import Philosophy from '@/components/sections/Philosophy';
import Testimonials from '@/components/sections/Testimonials';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Work />
        <Philosophy />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
