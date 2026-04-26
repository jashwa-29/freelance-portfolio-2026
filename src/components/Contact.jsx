import React, { useState, useRef } from 'react';
import { motion, useInView, useSpring, useMotionValue } from 'framer-motion';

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

const MagneticElement = ({ children, distance = 0.4 }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e) => {
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    x.set((e.clientX - (left + width / 2)) * distance);
    y.set((e.clientY - (top + height / 2)) * distance);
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
    >
      {children}
    </motion.div>
  );
};

const Contact = () => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSent(true);
    setIsSubmitting(false);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setIsSent(false), 5000);
  };

  const contactInfo = [
    { label: 'EMAIL', value: 'hello@jashwa.dev', href: 'mailto:hello@jashwa.dev' },
    { label: 'LOCATION', value: 'San Francisco, CA', href: null },
    { label: 'SOCIAL', value: 'LinkedIn / GitHub / Twitter', href: '#' },
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-20 md:py-28 lg:py-32 relative bg-elegant-dark overflow-hidden">
      
      {/* Background Ambience & Watermark */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute bottom-[-5%] left-[-5%] text-[15rem] font-bold text-white/[0.01] leading-none select-none tracking-tighter">
          CONTACT
        </div>
        <div className="absolute top-1/2 right-[-10%] w-[50rem] h-[50rem] bg-gray-800/5 rounded-full blur-[150px] mix-blend-screen -translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={inView ? { opacity: 1, width: "3rem" } : {}}
            transition={{ duration: 1 }}
            className="h-[2px] bg-gray-600 mb-8"
          />
          <p className="text-gray-500 text-xs tracking-[0.4em] uppercase mb-6">Available for Projects</p>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-light tracking-tight text-white leading-tight">
            <RevealText text="Let's build something" delay={0.2} /> <br />
            <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">
              <RevealText text="remarkable together." delay={0.4} />
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Left Column: Contact Details */}
          <div className="lg:col-span-5 space-y-16">
            <div className="space-y-12">
              {contactInfo.map((item, idx) => (
                <MagneticElement key={idx} distance={0.2}>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.6 + idx * 0.1 }}
                    className="group"
                  >
                    <p className="text-xs text-gray-600 tracking-[0.3em] uppercase mb-3">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-xl md:text-2xl font-light text-gray-400 group-hover:text-white transition-colors duration-500 block">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-xl md:text-2xl font-light text-gray-400">{item.value}</p>
                    )}
                  </motion.div>
                </MagneticElement>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1 }}
              className="pt-12 border-t border-white/5"
            >
              <p className="text-gray-500 text-sm italic font-light">
                Currently open to select freelance opportunities <br />
                and creative collaborations.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Premium Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-12">
              
              {/* Name Input */}
              <div className="relative group">
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-transparent border-none py-4 text-xl md:text-2xl text-white focus:outline-none peer z-10 relative"
                  placeholder=" "
                />
                <label className="absolute left-0 top-4 text-gray-600 text-xl md:text-2xl font-light transition-all duration-500 pointer-events-none peer-focus:-top-6 peer-focus:text-xs peer-focus:tracking-widest peer-focus:uppercase peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:tracking-widest peer-[:not(:placeholder-shown)]:uppercase">
                  Your Name
                </label>
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gray-800" />
                <motion.div 
                  className="absolute bottom-0 left-0 h-[1px] bg-white origin-left"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.8 }}
                />
                <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-white group-focus-within:w-full transition-all duration-700 ease-in-out" />
              </div>

              {/* Email Input */}
              <div className="relative group">
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-transparent border-none py-4 text-xl md:text-2xl text-white focus:outline-none peer z-10 relative"
                  placeholder=" "
                />
                <label className="absolute left-0 top-4 text-gray-600 text-xl md:text-2xl font-light transition-all duration-500 pointer-events-none peer-focus:-top-6 peer-focus:text-xs peer-focus:tracking-widest peer-focus:uppercase peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:tracking-widest peer-[:not(:placeholder-shown)]:uppercase">
                  Email Address
                </label>
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gray-800" />
                <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-white group-focus-within:w-full transition-all duration-700 ease-in-out" />
              </div>

              {/* Message Input */}
              <div className="relative group">
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-transparent border-none py-4 text-xl md:text-2xl text-white focus:outline-none peer z-10 relative resize-none"
                  placeholder=" "
                />
                <label className="absolute left-0 top-4 text-gray-600 text-xl md:text-2xl font-light transition-all duration-500 pointer-events-none peer-focus:-top-6 peer-focus:text-xs peer-focus:tracking-widest peer-focus:uppercase peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:tracking-widest peer-[:not(:placeholder-shown)]:uppercase">
                  Project Brief
                </label>
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gray-800" />
                <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-white group-focus-within:w-full transition-all duration-700 ease-in-out" />
              </div>

              {/* Magnetic Submit Button */}
              <div className="pt-8">
                <MagneticElement distance={0.5}>
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative px-12 py-6 bg-white text-black text-sm tracking-[0.3em] uppercase font-bold overflow-hidden rounded-full disabled:opacity-50"
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      {isSubmitting ? 'Sending...' : isSent ? 'Message Sent' : 'Send Message'}
                      {!isSubmitting && !isSent && <span className="text-xl">→</span>}
                    </span>
                    <div className="absolute inset-0 bg-gray-200 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                  </motion.button>
                </MagneticElement>
              </div>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;