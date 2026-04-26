import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Update active section
      const sections = ['home', 'about', 'services', 'projects', 'skills', 'why-choose-me', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <>
      {/* Global Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-white origin-left z-[100]"
        style={{ scaleX }}
      />
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-elegant-dark/95 backdrop-blur-md py-4 border-b border-elegant-border' : 'bg-transparent py-6'
        }`}
      >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.a 
          href="#home"
          whileHover={{ opacity: 0.7 }}
          className="text-xl font-light tracking-wide"
        >
          <span className="font-light">JASHWA</span>
          <span className="font-light text-gray-500">.DEV</span>
        </motion.a>

        <div className="hidden md:flex gap-12">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`text-sm tracking-wide transition-all duration-300 ${
                activeSection === item.href.substring(1) 
                  ? 'text-white' 
                  : 'text-gray-500 hover:text-white'
              }`}
            >
              {item.name}
            </a>
          ))}
        </div>

        <motion.a
          href="#contact"
          whileHover={{ scale: 0.98 }}
          className="text-sm tracking-wide text-gray-400 hover:text-white transition-colors duration-300"
        >
          Let's connect →
        </motion.a>
      </div>
    </motion.nav>
    </>
  );
};

export default Header;
