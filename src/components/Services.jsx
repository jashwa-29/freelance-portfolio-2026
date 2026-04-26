import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useSpring, useInView, useMotionTemplate } from 'framer-motion';

const services = [
  {
    id: 1,
    title: 'Web Development',
    description: 'Modern, responsive websites built with React and cutting-edge technologies. Scalable, fast, and future-proof.',
    icon: '⎋',
    delay: 0.1
  },
  {
    id: 2,
    title: 'UI/UX Design',
    description: 'Intuitive interfaces that prioritize user experience and visual harmony. Every interaction tells a story.',
    icon: '◈',
    delay: 0.2
  },
  {
    id: 3,
    title: 'Performance Optimization',
    description: 'Lightning-fast loading times and smooth interactions. Your users won\'t wait, and neither should your site.',
    icon: '⚡',
    delay: 0.3
  },
  {
    id: 4,
    title: 'Technical Consulting',
    description: 'Strategic guidance for your digital projects and technical decisions. From architecture to execution.',
    icon: '∞',
    delay: 0.4
  }
];

// Reusable Animated Counter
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

// Reusable Reveal Text
const RevealText = ({ text, delay = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  
  return (
    <span ref={ref} className="inline-block overflow-hidden">
      {text.split(' ').map((word, index) => (
        <span key={index} className="inline-block overflow-hidden mr-3">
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

// Premium Spotlight & Tilt Card
const ServiceCard = ({ service, inView }) => {
  const ref = useRef(null);
  
  // Spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // 3D Tilt
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useTransform(tiltY, [-100, 100], [4, -4]);
  const rotateY = useTransform(tiltX, [-100, 100], [-4, 4]);
  const springRotateX = useSpring(rotateX, { stiffness: 300, damping: 20 });
  const springRotateY = useSpring(rotateY, { stiffness: 300, damping: 20 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    
    // For Spotlight
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);

    // For 3D Tilt
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    tiltX.set(e.clientX - centerX);
    tiltY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: service.delay, ease: [0.2, 0.65, 0.3, 0.9] }}
      style={{ perspective: 1000 }}
      className="group"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          transformStyle: 'preserve-3d'
        }}
        className="relative bg-white/[0.02] border border-white/5 rounded-3xl p-8 backdrop-blur-md overflow-hidden transition-colors duration-500 hover:bg-white/[0.04]"
      >
        {/* Dynamic Spotlight Effect */}
        <motion.div
          className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                600px circle at ${mouseX}px ${mouseY}px,
                rgba(255,255,255,0.06),
                transparent 40%
              )
            `
          }}
        />

        <div className="relative z-10">
          {/* Animated Icon */}
          <div className="mb-8 relative inline-block">
            <div className="text-5xl font-light text-gray-500 group-hover:text-white transition-colors duration-500">
              {service.icon}
            </div>
            {/* Glowing orb behind icon */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-gray-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl mix-blend-screen" />
          </div>

          {/* Title */}
          <h3 className="text-2xl font-light mb-4 text-gray-200 group-hover:text-white transition-colors duration-300">
            {service.title}
          </h3>

          {/* Description */}
          <p className="text-gray-400 leading-relaxed text-sm mb-8">
            {service.description}
          </p>

          {/* Expanding Line Accent */}
          <div className="w-12 h-[2px] bg-gray-700 group-hover:w-full transition-all duration-700 ease-in-out" />

          {/* Floating Number Badge */}
          <div className="absolute top-8 right-8 text-6xl font-bold text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.05)' }}>
            {String(service.id).padStart(2, '0')}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Services = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" ref={ref} className="py-20 md:py-28 lg:py-32 relative overflow-hidden bg-elegant-dark">
      {/* Abstract Background Orbs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 right-0 w-[40rem] h-[40rem] bg-gradient-to-l from-gray-800/20 to-transparent rounded-full blur-[100px] mix-blend-screen" />
        <div className="absolute bottom-1/4 left-0 w-[30rem] h-[30rem] bg-gradient-to-r from-gray-900/40 to-transparent rounded-full blur-[100px] mix-blend-screen" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={inView ? { opacity: 1, height: "4rem" } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-px bg-gradient-to-b from-transparent to-gray-500 mx-auto mb-6"
          />
          <p className="text-gray-500 text-xs tracking-[0.4em] uppercase mb-6 flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-gray-600" />
            Premium Services
            <span className="w-8 h-[1px] bg-gray-600" />
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-light tracking-tight">
            <RevealText text="Expertise that" delay={0.4} /> <br />
            <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-600">
              <RevealText text="elevates your brand" delay={0.6} />
            </span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} inView={inView} />
          ))}
        </div>

        {/* Impact / Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-32 pt-16 border-t border-white/5"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: 100, label: 'Projects Launched', suffix: '+' },
              { value: 98, label: 'Client Retention', suffix: '%' },
              { value: 24, label: 'Support Available', suffix: '/7' },
              { value: 0, label: 'Missed Deadlines', suffix: '' }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="relative group"
              >
                <div className="text-4xl md:text-5xl font-light text-gray-200 mb-3 group-hover:text-white transition-colors">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} delay={1 + idx * 0.1} />
                </div>
                <div className="text-gray-500 text-xs tracking-widest uppercase">
                  {stat.label}
                </div>
                
                {/* Separators */}
                {idx < 3 && (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-gradient-to-b from-transparent via-gray-800 to-transparent hidden md:block" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;