import React, { useState, useEffect } from 'react';
import LoadingOverlay from './components/LoadingOverlay';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Visit from './components/Visit';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'story', 'menu', 'gallery', 'visit', 'contact'];
      const scrollPos = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500">
      {loading && <LoadingOverlay onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <>
          <Navbar activeSection={activeSection} />
          <main>
            <Hero />
            <Story />
            <Menu />
            <Gallery />
            <Testimonials />
            <Visit />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
};

export default App;
