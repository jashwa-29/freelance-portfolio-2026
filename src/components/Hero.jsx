import React, { useRef, useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useAnimation } from 'framer-motion';

const MagneticButton = ({ children, className, href }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((clientX - centerX) * 0.3);
    y.set((clientY - centerY) * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={href}
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.a>
  );
};

// Character-by-character reveal
const SplitText = ({ text, delay = 0, className = "" }) => {
  return (
    <span className={`inline-block overflow-hidden ${className}`}>
      {text.split('').map((char, index) => (
        <motion.span
          key={index}
          className="inline-block"
          initial={{ y: "100%", opacity: 0, rotateZ: 10, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, rotateZ: 0, scale: 1 }}
          transition={{ 
            duration: 0.8, 
            ease: [0.2, 0.65, 0.3, 0.9], 
            delay: delay + index * 0.03 
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
};

// Abstract floating geometries
const FloatingShape = ({ className, delay = 0, duration = 15, rotateReverse = false }) => (
  <motion.div
    className={`absolute border border-white/5 backdrop-blur-md ${className}`}
    animate={{ 
      y: ["-10%", "10%", "-10%"],
      x: ["-5%", "5%", "-5%"],
      rotateZ: rotateReverse ? [360, 0] : [0, 360],
    }}
    transition={{ 
      duration, 
      repeat: Infinity, 
      ease: "linear", 
      delay 
    }}
  />
);

const Hero = () => {
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Spotlight
  const spotlightX = useSpring(useMotionValue(window.innerWidth / 2), { stiffness: 50, damping: 20 });
  const spotlightY = useSpring(useMotionValue(window.innerHeight / 2), { stiffness: 50, damping: 20 });

  const handleGlobalMouseMove = (e) => {
    const { clientX, clientY } = e;
    mouseX.set(clientX - window.innerWidth / 2);
    mouseY.set(clientY - window.innerHeight / 2);
    spotlightX.set(clientX);
    spotlightY.set(clientY);
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => window.removeEventListener('mousemove', handleGlobalMouseMove);
  }, []);

  const blob1X = useTransform(mouseX, [-1000, 1000], [-80, 80]);
  const blob1Y = useTransform(mouseY, [-1000, 1000], [-80, 80]);
  const blob2X = useTransform(mouseX, [-1000, 1000], [80, -80]);
  const blob2Y = useTransform(mouseY, [-1000, 1000], [80, -80]);

  return (
    <section id="home" ref={containerRef} className="min-h-screen py-20 md:py-28 lg:py-32 flex items-center relative overflow-hidden bg-elegant-dark">
      {/* Dynamic Spotlight following cursor */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none z-10 mix-blend-screen opacity-30 blur-[100px]"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 70%)',
          x: spotlightX,
          y: spotlightY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />

      {/* Interactive Parallax Background Blobs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div
          style={{ x: blob1X, y: blob1Y }}
          className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-gradient-to-r from-gray-800/30 to-gray-600/10 rounded-full blur-3xl mix-blend-screen"
        />
        <motion.div
          style={{ x: blob2X, y: blob2Y }}
          className="absolute bottom-1/4 right-1/4 w-[35rem] h-[35rem] bg-gradient-to-tr from-gray-900/40 to-gray-700/20 rounded-full blur-3xl mix-blend-screen"
        />
        
        {/* Floating Shapes */}
        <FloatingShape className="w-24 h-24 rounded-full top-[20%] right-[15%]" duration={20} delay={0} />
        <FloatingShape className="w-16 h-16 rounded-xl rotate-45 bottom-[30%] left-[10%]" duration={15} delay={2} rotateReverse />
        <FloatingShape className="w-32 h-32 rounded-full border-dashed top-[60%] right-[25%]" duration={25} delay={1} />
        
        {/* Subtle grid pattern for texture */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_15%,transparent_100%)]" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-20 w-full">
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "4rem" }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="h-[2px] bg-gradient-to-r from-gray-400 to-transparent mb-8"
          />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-gray-400 text-sm tracking-[0.4em] uppercase mb-8 flex items-center gap-4">
              <span className="w-2 h-2 rounded-full bg-gray-500 animate-pulse" />
              Crafting Digital Experiences
            </p>
          </motion.div>
          
          <div className="mb-10 perspective-1000">
            <h1 className="text-5xl md:text-6xl lg:text-[6rem] font-light leading-[1.1] text-gray-200">
              <SplitText text="Jashwa" delay={0.6} />
            </h1>
            <h1 className="text-4xl md:text-6xl lg:text-[5.5rem] font-medium leading-[1.1] text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-600 animate-gradient pb-4">
              <SplitText text="Full Stack Developer" delay={0.9} />
            </h1>
          </div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="text-gray-400 text-lg md:text-2xl leading-relaxed max-w-2xl mb-14 font-light"
          >
            I build exceptional digital experiences with precision, elegance, 
            and attention to every detail. Where <span className="text-gray-200 font-medium border-b border-gray-600 pb-1">code meets art</span>.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="flex flex-wrap gap-6 items-center"
          >
            <MagneticButton 
              href="#projects" 
              className="px-10 py-5 bg-white text-black hover:bg-gray-200 transition-colors duration-300 text-sm tracking-widest uppercase rounded-full group"
            >
              <span className="font-semibold flex items-center gap-3">
                View Work 
                <span className="w-2 h-2 rounded-full bg-black group-hover:scale-150 transition-transform duration-300" />
              </span>
            </MagneticButton>
            
            <MagneticButton 
              href="#contact" 
              className="px-10 py-5 border border-gray-700 rounded-full text-sm tracking-widest uppercase text-gray-300 hover:text-white hover:border-gray-500 transition-all duration-300 flex items-center gap-3 group"
            >
              <span className="font-medium">Get in Touch</span>
              <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
            </MagneticButton>
          </motion.div>
        </div>
        
        {/* Animated scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.2 }}
          className="absolute bottom-12 right-12 hidden md:flex flex-col items-center gap-4 z-20"
        >
          <span className="text-gray-600 text-xs tracking-[0.3em] uppercase rotate-90 origin-bottom mb-10">Scroll</span>
          <motion.div 
            animate={{ height: ["0%", "100%", "0%"], top: ["0%", "0%", "100%"] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-24 bg-gray-600 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full bg-white h-1/2" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
