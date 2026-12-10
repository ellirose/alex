import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { About } from '@/components/sections/About';
import { Concepts } from '@/components/sections/Concepts';
import { Expertise } from '@/components/sections/Expertise';
import { Hero } from '@/components/sections/Hero';
import { Reel } from '@/components/sections/Reel';
import { Toolkit } from '@/components/sections/Toolkit';
import { Work } from '@/components/sections/Work';

/** Project-first: the showcases lead, then who builds them and with what. */
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Work />
        <Concepts />
        <Reel />
        <About />
        <Expertise />
        <Toolkit />
      </main>
      <Footer />
    </>
  );
}
