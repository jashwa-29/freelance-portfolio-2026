import React, { useRef, useEffect } from 'react';
import { motion, useInView, useSpring, useTransform, useMotionValue } from 'framer-motion';

const skillsData = [
  {
    category: 'Frontend Engineering',
    icon: '◈',
    skills: [
      { name: 'React', level: 95 },
      { name: 'Next.js', level: 90 },
      { name: 'TypeScript', level: 88 },
      { name: 'Framer Motion', level: 92 },
      { name: 'Tailwind CSS', level: 96 }
    ]
  },
  {
    category: 'Backend & Systems',
    icon: '⎋',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Python', level: 84 },
      { name: 'PostgreSQL', level: 86 },
      { name: 'System Architecture', level: 80 }
    ]
  },
  {
    category: 'Creative & Workflow',
    icon: '⚙',
    skills: [
      { name: 'UI/UX Design (Figma)', level: 85 },
      { name: 'Three.js / WebGL', level: 75 },
      { name: 'CI/CD Pipelines', level: 82 }
    ]
  }
];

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

const SkillRow = ({ name, level, index }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  
  // Springs for animation
  const spring = useSpring(0, { stiffness: 50, damping: 25 });
  
  useEffect(() => {
    if (inView) {
      setTimeout(() => spring.set(level), index * 100);
    }
  }, [inView, level, spring, index]);

  // Transform spring value to percentage strings for CSS width and text display
  const widthPercentage = useTransform(spring, (current) => `${current}%`);
  const displayValue = useTransform(spring, (current) => `${Math.round(current)}%`);

  return (
    <div 
      ref={ref} 
      className="group relative border-b border-white/5 py-8 cursor-crosshair overflow-hidden flex justify-between items-center"
    >
      {/* Base animated fill representing the skill level */}
      <motion.div 
        className="absolute top-0 left-0 h-full bg-white/[0.02] pointer-events-none"
        style={{ width: widthPercentage }}
      />
      
      {/* Intense hover fill */}
      <motion.div 
        className="absolute top-0 left-0 h-full bg-gradient-to-r from-gray-500/20 to-transparent transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-[0.25,0.1,0.25,1] pointer-events-none"
        style={{ width: `${level}%` }}
      />

      <div className="relative z-10 flex items-center gap-6 md:gap-10 group-hover:translate-x-6 transition-transform duration-500 ease-out">
        <span className="text-gray-600 text-sm font-light tabular-nums">0{index + 1}</span>
        <h4 className="text-2xl md:text-4xl lg:text-5xl font-light text-gray-400 group-hover:text-white transition-colors duration-300 tracking-tight">
          {name}
        </h4>
      </div>

      <div className="relative z-10 text-gray-500 group-hover:text-white transition-colors duration-300 font-light text-xl md:text-2xl tabular-nums tracking-widest group-hover:-translate-x-6">
        <motion.span>{displayValue}</motion.span>
      </div>
    </div>
  );
};

// Magnetic Pill Component
const MagneticPill = ({ children }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e) => {
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    x.set((e.clientX - (left + width / 2)) * 0.3);
    y.set((e.clientY - (top + height / 2)) * 0.3);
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
      style={{ x: springX, y: springY }}
      className="px-6 py-3 border border-gray-700 hover:border-gray-400 hover:text-white rounded-full text-xs tracking-widest uppercase text-gray-400 cursor-pointer transition-colors duration-300 bg-white/[0.01] backdrop-blur-md"
    >
      {children}
    </motion.div>
  );
};

const Skills = () => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={sectionRef} className="py-20 md:py-28 lg:py-32 relative bg-elegant-dark overflow-hidden">
      
      {/* Cinematic ambient background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-0 w-[50rem] h-[50rem] bg-gradient-to-r from-gray-800/10 to-transparent rounded-full blur-[120px] mix-blend-screen -translate-y-1/2" />
        {/* Giant abstract watermark */}
        <div className="absolute top-20 right-[-10%] text-[20rem] font-bold text-white/[0.02] leading-none select-none rotate-90 origin-top-right whitespace-nowrap">
          MASTERY
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="mb-32">
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={inView ? { opacity: 1, width: "3rem" } : {}}
            transition={{ duration: 1 }}
            className="h-[2px] bg-gray-600 mb-6"
          />
          <p className="text-gray-500 text-xs tracking-[0.4em] uppercase mb-4">Technical Mastery</p>
          <h2 className="text-5xl md:text-7xl lg:text-[6rem] font-light tracking-tight text-white leading-[1.1]">
            <RevealText text="Tools of" delay={0.2} /> <br />
            <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-gray-600">
              <RevealText text="the trade" delay={0.4} />
            </span>
          </h2>
        </div>

        {/* Skills Categories */}
        <div className="space-y-32">
          {skillsData.map((category, catIdx) => (
            <div key={catIdx} className="grid lg:grid-cols-12 gap-12 lg:gap-20">
              
              {/* Category Sticky Title */}
              <div className="lg:col-span-4">
                <div className="sticky top-32">
                  <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8 }}
                    className="flex items-center gap-4 mb-6"
                  >
                    <span className="text-4xl text-gray-500">{category.icon}</span>
                    <h3 className="text-2xl lg:text-3xl font-light text-white tracking-wide">
                      {category.category}
                    </h3>
                  </motion.div>
                  <motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-gray-400 font-light leading-relaxed max-w-sm hidden lg:block"
                  >
                    Specialized expertise driving robust, scalable, and beautifully crafted digital solutions.
                  </motion.p>
                </div>
              </div>

              {/* Skills Interactive List */}
              <div className="lg:col-span-8 border-t border-white/5">
                {category.skills.map((skill, idx) => (
                  <SkillRow 
                    key={skill.name} 
                    name={skill.name} 
                    level={skill.level} 
                    index={idx} 
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Continuous Learning / Toolkit Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-40 pt-20 border-t border-white/5 text-center"
        >
          <p className="text-gray-500 text-xs tracking-[0.4em] uppercase mb-12">
            Continuous Evolution
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-4xl mx-auto">
            {['GraphQL', 'Jest', 'Docker', 'AWS', 'Prisma', 'GSAP', 'WebGL', 'Rust'].map((tool) => (
              <MagneticPill key={tool}>
                {tool}
              </MagneticPill>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;