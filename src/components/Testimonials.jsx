import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useInView } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Creative Director",
    company: "Studio M",
    text: "Alex brought our vision to life with incredible precision. A professional who understands that the difference is in the details.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&q=80"
  },
  {
    id: 2,
    name: "Marcus Wright",
    role: "Founder",
    company: "Wright Digital",
    text: "The attention to detail and quality of work is outstanding. The solutions provided were elegant, fast, and exactly what we needed.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&q=80"
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    role: "Product Lead",
    company: "Innovate Labs",
    text: "One of the best developers I've collaborated with. Delivered exceptional results on time and communicated flawlessly.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&q=80"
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

const TestimonialCard = ({ testimonial, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      className="relative h-[450px] w-full rounded-[2rem] bg-white/[0.02] border border-white/5 p-8 md:p-10 group cursor-default transition-colors hover:bg-white/[0.04] hover:border-white/10"
    >
      <div 
        style={{ transform: "translateZ(50px)" }}
        className="h-full flex flex-col justify-between relative z-10"
      >
        <div className="space-y-6">
          <div className="flex justify-between items-start">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border border-white/10 p-1 group-hover:scale-110 transition-transform duration-500">
              <img 
                src={testimonial.image} 
                alt={testimonial.name}
                loading="lazy"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <div className="text-4xl font-serif text-white/5 group-hover:text-white/20 transition-colors">“</div>
          </div>
          
          <p className="text-lg md:text-xl font-light leading-relaxed text-gray-300 group-hover:text-white transition-colors italic">
            {testimonial.text}
          </p>
        </div>

        <div>
          <h4 className="text-lg text-white font-light tracking-wide">{testimonial.name}</h4>
          <p className="text-gray-500 text-xs tracking-widest uppercase mt-1">
            {testimonial.role} — <span className="text-gray-400">{testimonial.company}</span>
          </p>
        </div>
      </div>

      {/* Decorative Gradient Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-[2rem]" />
    </motion.div>
  );
};

const Testimonials = () => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" ref={sectionRef} className="py-20 md:py-28 lg:py-32 relative bg-elegant-dark overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 right-0 w-[40rem] h-[40rem] bg-gray-800/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-0 w-[30rem] h-[30rem] bg-gray-800/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={inView ? { opacity: 1, width: "3rem" } : {}}
            transition={{ duration: 1 }}
            className="h-[2px] bg-gray-600 mx-auto mb-8"
          />
          <p className="text-gray-500 text-xs tracking-[0.4em] uppercase mb-6">Trusted Partnerships</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-none">
            <RevealText text="Kind words from" delay={0.2} /> <br />
            <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">
              <RevealText text="valuable clients" delay={0.4} />
            </span>
          </h2>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>

        {/* Footer signal */}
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

export default Testimonials;