import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const Footer = () => {
  const { footer } = portfolioData;

  return (
    <footer className="py-12 border-t border-elegant-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-gray-600 text-sm"
          >
            {footer.copyright}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex gap-8"
          >
            {footer.links.map((link, idx) => (
              <a 
                key={idx} 
                href={link.href} 
                className="text-gray-600 hover:text-gray-400 text-sm transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
