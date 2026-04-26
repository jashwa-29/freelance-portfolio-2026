import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useSpring, useInView, useAnimation, useMotionTemplate } from 'framer-motion';

// Animated Number Counter
const AnimatedCounter = ({ value, prefix = "", suffix = "", delay = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const spring = useSpring(0, { stiffness: 40, damping: 20 });
  const display = useTransform(spring, (current) => `${prefix}${Math.round(current)}${suffix}`);
  
  useEffect(() => {
    if (inView) {
      setTimeout(() => spring.set(value), delay * 1000);
    }
  }, [inView, spring, value, delay]);

  return <motion.span ref={ref}>{display}</motion.span>;
};

// Text Reveal Component
const RevealText = ({ text, delay = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  
  return (
    <span ref={ref} className="inline-block overflow-hidden">
      {text.split(' ').map((word, index) => (
        <span key={index} className="inline-block overflow-hidden mr-2">
          <motion.span
            className="inline-block"
            initial={{ y: "120%", opacity: 0, rotateZ: 5 }}
            animate={inView ? { y: 0, opacity: 1, rotateZ: 0 } : {}}
            transition={{ duration: 0.8, delay: delay + index * 0.05, ease: [0.2, 0.65, 0.3, 0.9] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

// Magnetic Stat Card
const MagneticStat = ({ stat, idx, inView }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e) => {
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    x.set((e.clientX - (left + width / 2)) * 0.2);
    y.set((e.clientY - (top + height / 2)) * 0.2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: 0.8 + idx * 0.1, duration: 0.6, type: "spring" }}
      style={{ x: springX, y: springY }}
      className="relative p-6 bg-white/[0.02] border border-white/5 rounded-2xl backdrop-blur-sm group cursor-pointer overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gray-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10 text-center">
        <div className="text-4xl font-light text-white mb-2">
          <AnimatedCounter value={stat.value} suffix={stat.suffix} delay={0.8 + idx * 0.1} />
        </div>
        <div className="text-gray-500 text-xs tracking-widest uppercase flex items-center justify-center gap-2">
          <span className="text-gray-600 group-hover:text-white transition-colors duration-300">{stat.icon}</span>
          {stat.label}
        </div>
      </div>
      <div className="absolute top-0 left-0 w-full h-full border border-gray-500/0 group-hover:border-gray-500/30 rounded-2xl transition-all duration-500 scale-105 group-hover:scale-100" />
    </motion.div>
  );
};

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { triggerOnce: true, threshold: 0.1 });
  
  // 3D Hover Image Effect
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const rotateX = useTransform(cardY, [-200, 200], [15, -15]);
  const rotateY = useTransform(cardX, [-200, 200], [-15, 15]);
  const springRotateX = useSpring(rotateX, { damping: 25, stiffness: 200 });
  const springRotateY = useSpring(rotateY, { damping: 25, stiffness: 200 });

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    cardX.set(e.clientX - (rect.left + rect.width / 2));
    cardY.set(e.clientY - (rect.top + rect.height / 2));
  };

  const handleCardMouseLeave = () => {
    cardX.set(0);
    cardY.set(0);
  };

  return (
    <section id="about" ref={ref} className="py-20 md:py-28 lg:py-32 relative overflow-hidden bg-elegant-dark">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Huge scrolling marquee text */}
        <motion.div 
          initial={{ x: "0%" }}
          animate={{ x: "-50%" }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 whitespace-nowrap opacity-[0.02] text-[15rem] font-bold leading-none select-none"
        >
          DEVELOPER DESIGNER CREATOR DEVELOPER DESIGNER CREATOR
        </motion.div>
        
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-gray-800/20 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: 3D Image Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: "easeOut" }}
            className="lg:col-span-5 relative perspective-1000"
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
          >
            <motion.div
              style={{ 
                rotateX: springRotateX, 
                rotateY: springRotateY, 
                transformStyle: 'preserve-3d',
                isolation: 'isolate'
              }}
              className="relative shadow-2xl group will-change-transform"
            >
              <div 
                className="relative w-full h-full rounded-3xl overflow-hidden"
                style={{
                  WebkitMaskImage: '-webkit-radial-gradient(white, black)',
                  maskImage: 'radial-gradient(white, black)',
                  transform: 'translateZ(0)',
                  WebkitTransform: 'translateZ(0)'
                }}
              >
              {/* Animated glow ring */}
              <div className="absolute inset-[-2px] bg-gradient-to-r from-gray-500 via-transparent to-gray-600 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-spin-slow" style={{ zIndex: -1 }} />
              
              <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-transparent z-10" />
              
              <motion.img 
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&q=80"
                alt="Developer Working"
                loading="lazy"
                className="w-full h-[600px] object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              
              {/* Floating tech badges */}
              <motion.div 
                style={{ translateZ: 50 }}
                className="absolute top-8 right-8 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 z-20"
              >
                <span className="text-white text-xs font-medium tracking-wider">CREATIVE</span>
              </motion.div>
              
              <motion.div 
                style={{ translateZ: 80 }}
                className="absolute bottom-8 left-8 right-8 bg-gradient-to-r from-black/80 to-transparent p-6 rounded-2xl border-l border-t border-white/10 z-20"
              >
                <p className="text-gray-300 text-sm font-light leading-relaxed">
                  "Good design is obvious. Great design is transparent."
                </p>
                <div className="mt-4 w-12 h-px bg-gray-500" />
              </motion.div>
            </div>
          </motion.div>
            
            {/* Geometric accents */}
            <div className="absolute -top-8 -left-8 w-32 h-32 border border-gray-700 rounded-full opacity-50" />
            <div className="absolute -bottom-8 -right-8 w-24 h-24 border border-dashed border-gray-600 rounded-full opacity-50 animate-spin-slow" />
          </motion.div>

          {/* Right Side: Content */}
          <div className="lg:col-span-7 space-y-12">
            <div>
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={inView ? { opacity: 1, width: "3rem" } : {}}
                transition={{ duration: 1, delay: 0.2 }}
                className="h-[2px] bg-gray-600 mb-6"
              />
              <p className="text-gray-500 text-xs tracking-[0.3em] uppercase mb-4">
                <RevealText text="Who I Am" delay={0.3} />
              </p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.1]">
                <RevealText text="Crafting digital" delay={0.4} /> <br />
                <span className="font-medium bg-gradient-to-r from-gray-200 to-gray-500 bg-clip-text text-transparent">
                  <RevealText text="experiences that matter" delay={0.6} />
                </span>
              </h2>
            </div>

            <div className="space-y-6 text-gray-400 text-lg font-light leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                With over <span className="text-gray-200 font-medium">3 years</span> of hands-on experience, I've helped startups, agencies, and global brands bring their digital visions to life. I specialize in building high-performance <span className="text-gray-200 font-medium">Web Applications</span> and immersive websites.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.9 }}
              >
                Every project is a partnership. I focus on clean architecture, thoughtful micro-interactions, and <span className="text-gray-200 font-medium border-b border-gray-700 pb-1">invisible performance</span>.
              </motion.p>
            </div>

            {/* Interactive Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
              {[
                { value: 50, suffix: "+", label: "Projects", icon: "✦" },
                { value: 100, suffix: "%", label: "Satisfaction", icon: "★" },
                { value: 3, suffix: "Yrs", label: "Experience", icon: "⎋" }
              ].map((stat, idx) => (
                <MagneticStat key={idx} stat={stat} idx={idx} inView={inView} />
              ))}
            </div>

            {/* Animated CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="pt-6"
            >
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-4 text-sm tracking-widest text-white uppercase"
              >
                <span className="relative z-10 font-medium">Start a project</span>
                <span className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                </span>
                <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-500" />
              </a>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default About;