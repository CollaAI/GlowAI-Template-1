import { useEffect } from 'react';
import Navbar from '../../components/common/Navbar';
import Hero from '../../components/home/Hero';
import About from '../../components/home/About';
import FeaturedProducts from '../../components/home/FeaturedProducts';
import Benefits from '../../components/home/Benefits';
import Team from '../../components/home/Team';
import Footer from '../../components/common/Footer';

const Home = () => {
  useEffect(() => {
    // Smooth scroll for anchor links
    const handleSmoothScroll = (e: MouseEvent) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('/#')) {
        e.preventDefault();
        const id = target.getAttribute('href')?.replace('/#', '');
        if (id) {
          const element = document.getElementById(id);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    };

    document.addEventListener('click', handleSmoothScroll);
    return () => document.removeEventListener('click', handleSmoothScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <div id="about">
          <About />
        </div>
        <FeaturedProducts />
        <Benefits />
        <Team />
      </main>
      <div id="contact">
        <Footer />
      </div>
    </div>
  );
};

export default Home;