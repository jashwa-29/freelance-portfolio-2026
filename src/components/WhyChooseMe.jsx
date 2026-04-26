import React, { useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';

const BentoBox = ({ children, className, title, description, icon, delay = 0 }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const handleMouseMove = (e) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  const background = useMotionTemplate`
    radial-gradient(
      600px circle at ${mouseX}px ${mouseY}px,
      rgba(255,255,255,0.06),
      transparent 80%
    )
  `;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-8 group ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
        style={{ background }}
      />
      
      <div className="relative z-10 h-full flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className="text-3xl text-gray-500 group-hover:text-white transition-colors duration-500">
            {icon}
          </div>
          <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/30 transition-colors">
            <div className="w-1 h-1 rounded-full bg-white group-hover:scale-150 transition-transform" />
          </div>
        </div>
        
        <div>
          <h3 className="text-xl md:text-2xl font-light text-white mb-3 tracking-tight">
            {title}
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-500">
            {description}
          </p>
        </div>
      </div>

      {/* Internal decorative elements based on title */}
      <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none">
        <span className="text-8xl font-black italic tracking-tighter select-none">
          {title.split(' ')[0]}
        </span>
      </div>
    </motion.div>
  );
};

const WhyChooseMe = () => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="why-choose-me" ref={sectionRef} className="py-20 md:py-28 lg:py-32 relative bg-elegant-dark overflow-hidden">
      
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[30rem] h-[30rem] bg-gray-800/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[25rem] h-[25rem] bg-gray-800/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={inView ? { opacity: 1, width: "3rem" } : {}}
            transition={{ duration: 1 }}
            className="h-[2px] bg-gray-600 mb-8"
          />
          <p className="text-gray-500 text-xs tracking-[0.4em] uppercase mb-6 flex items-center gap-4">
            <span className="w-2 h-2 rounded-full bg-gray-500" />
            Core Philosophy
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-[5rem] font-light tracking-tight text-white leading-none">
            The difference is <br />
            <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">
              in the details.
            </span>
          </h2>
        </div>

        {/* The Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6 auto-rows-[300px]">
          
          <BentoBox 
            className="md:col-span-3 lg:col-span-4"
            title="Surgical Precision"
            description="Every line of code and every pixel is scrutinized. I don't just build; I craft digital artifacts with meticulous attention to detail."
            icon="✦"
            delay={0.1}
          />
          
          <BentoBox 
            className="md:col-span-3 lg:col-span-8"
            title="Strategic Partnership"
            description="I work as an extension of your team, not just a contractor. Your business goals drive my technical decisions from day one to launch."
            icon="◈"
            delay={0.2}
          />

          <BentoBox 
            className="md:col-span-6 lg:col-span-7"
            title="Bespoke Architecture"
            description="No templates. No shortcuts. I design custom architectures tailored specifically to your unique challenges and growth trajectory."
            icon="⎋"
            delay={0.3}
          />

          <BentoBox 
            className="md:col-span-3 lg:col-span-5"
            title="Infinite Scalability"
            description="Built to grow. My solutions use the latest cloud-native technologies to ensure you're ready for 1,000 or 1,000,000 users."
            icon="∞"
            delay={0.4}
          />

          <BentoBox 
            className="md:col-span-3 lg:col-span-6"
            title="Velocity & Performance"
            description="Speed is a feature. I optimize every interaction for sub-second responses and buttery smooth animations that users love."
            icon="⚡"
            delay={0.5}
          />

          <BentoBox 
            className="md:col-span-6 lg:col-span-6"
            title="Radical Transparency"
            description="Clear communication, transparent progress tracking, and no black boxes. You're always in control of the project status."
            icon="▣"
            delay={0.6}
          />

        </div>

        {/* Footer Trust Signal */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-24 text-center"
        >
          <div className="inline-flex items-center gap-4 text-xs tracking-[0.3em] text-gray-600 uppercase">
            <span className="h-px w-12 bg-gray-800" />
            <span>Excellence by Design</span>
            <span className="h-px w-12 bg-gray-800" />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default WhyChooseMe;