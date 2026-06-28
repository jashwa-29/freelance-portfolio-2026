import React, { useState, useRef } from 'react';
import { motion, useInView, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { portfolioData } from '../data/portfolio';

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

const EMAILJS_SERVICE_ID  = 'service_28o1ikp';
const EMAILJS_TEMPLATE_ID = 'template_dpzhmlv';
const EMAILJS_PUBLIC_KEY  = 'ZaNOFf6MSHVjjkF22';

const Contact = () => {
  const sectionRef = useRef(null);
  const form = useRef();
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [hasError, setHasError] = useState(false);
  const { contact } = portfolioData;

  const validateForm = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.message.trim()) newErrors.message = "Project brief is required.";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e, field) => {
    setFormData({ ...formData, [field]: e.target.value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setHasError(false);

    emailjs
      .sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        form.current,
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      )
      .then(
        () => {
          setIsSent(true);
          setFormData({ name: '', email: '', message: '' });
          setTimeout(() => setIsSent(false), 6000);
          setIsSubmitting(false);
        },
        (error) => {
          console.error('EmailJS error:', error);
          setHasError(true);
          setTimeout(() => setHasError(false), 6000);
          setIsSubmitting(false);
        }
      );
  };

  return (
    <section id="contact" ref={sectionRef} className="py-20 md:py-28 lg:py-32 relative bg-elegant-dark overflow-hidden">
      
      {/* Background Ambience & Watermark */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute bottom-[-5%] left-[-5%] text-[15rem] font-bold text-white/[0.01] leading-none select-none tracking-tighter">
          {contact.watermark}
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
          <p className="text-gray-500 text-xs tracking-[0.4em] uppercase mb-6">{contact.tagline}</p>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-light tracking-tight text-white leading-tight">
            <RevealText text={contact.headingLine1} delay={0.2} /> <br />
            <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">
              <RevealText text={contact.headingLine2} delay={0.4} />
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Left Column: Contact Details */}
          <div className="lg:col-span-5 space-y-16">
            <div className="space-y-12">
              {contact.info.map((item, idx) => (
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
              <p className="text-gray-500 text-sm italic font-light whitespace-pre-line">
                {contact.statusText}
              </p>
            </motion.div>
          </div>

          {/* Right Column: Premium Form */}
          <div className="lg:col-span-7 relative min-h-[600px]">
            <AnimatePresence mode="wait">
              {!isSent ? (
                <motion.form 
                  key="contact-form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20, transition: { duration: 0.3 } }}
                  ref={form} 
                  onSubmit={handleSubmit} 
                  className="space-y-12"
                >
              
              {/* Name Input */}
              <motion.div 
                className="relative group"
                animate={errors.name ? { x: [-10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.4 }}
              >
                <input
                  type="text"
                  name="from_name"
                  value={formData.name}
                  onChange={(e) => handleInputChange(e, 'name')}
                  className="w-full bg-transparent border-none py-4 text-xl md:text-2xl text-white focus:outline-none peer z-10 relative"
                  placeholder=" "
                />
                <label className="absolute left-0 top-4 text-gray-600 text-xl md:text-2xl font-light transition-all duration-500 pointer-events-none peer-focus:-top-6 peer-focus:text-xs peer-focus:tracking-widest peer-focus:uppercase peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:tracking-widest peer-[:not(:placeholder-shown)]:uppercase">
                  Your Name
                </label>
                <div className={`absolute bottom-0 left-0 w-full h-[1px] transition-colors duration-300 ${errors.name ? 'bg-red-500' : 'bg-gray-800'}`} />
                <motion.div 
                  className="absolute bottom-0 left-0 h-[1px] bg-white origin-left"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.8 }}
                />
                <div className={`absolute bottom-0 left-0 w-0 h-[1px] transition-all duration-700 ease-in-out group-focus-within:w-full ${errors.name ? 'bg-red-400' : 'bg-white'}`} />
                
                <AnimatePresence>
                  {errors.name && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute -bottom-6 left-0 text-red-400 text-xs tracking-wider"
                    >
                      {errors.name}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Email Input */}
              <motion.div 
                className="relative group"
                animate={errors.email ? { x: [-10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.4 }}
              >
                <input
                  type="email"
                  name="email_id"
                  value={formData.email}
                  onChange={(e) => handleInputChange(e, 'email')}
                  className="w-full bg-transparent border-none py-4 text-xl md:text-2xl text-white focus:outline-none peer z-10 relative"
                  placeholder=" "
                />
                <label className="absolute left-0 top-4 text-gray-600 text-xl md:text-2xl font-light transition-all duration-500 pointer-events-none peer-focus:-top-6 peer-focus:text-xs peer-focus:tracking-widest peer-focus:uppercase peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:tracking-widest peer-[:not(:placeholder-shown)]:uppercase">
                  Email Address
                </label>
                <div className={`absolute bottom-0 left-0 w-full h-[1px] transition-colors duration-300 ${errors.email ? 'bg-red-500' : 'bg-gray-800'}`} />
                <div className={`absolute bottom-0 left-0 w-0 h-[1px] transition-all duration-700 ease-in-out group-focus-within:w-full ${errors.email ? 'bg-red-400' : 'bg-white'}`} />
                
                <AnimatePresence>
                  {errors.email && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute -bottom-6 left-0 text-red-400 text-xs tracking-wider"
                    >
                      {errors.email}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Message Input */}
              <motion.div 
                className="relative group"
                animate={errors.message ? { x: [-10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.4 }}
              >
                <textarea
                  rows="4"
                  name="message"
                  value={formData.message}
                  onChange={(e) => handleInputChange(e, 'message')}
                  className="w-full bg-transparent border-none py-4 text-xl md:text-2xl text-white focus:outline-none peer z-10 relative resize-none"
                  placeholder=" "
                />
                <label className="absolute left-0 top-4 text-gray-600 text-xl md:text-2xl font-light transition-all duration-500 pointer-events-none peer-focus:-top-6 peer-focus:text-xs peer-focus:tracking-widest peer-focus:uppercase peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:tracking-widest peer-[:not(:placeholder-shown)]:uppercase">
                  Project Brief
                </label>
                <div className={`absolute bottom-0 left-0 w-full h-[1px] transition-colors duration-300 ${errors.message ? 'bg-red-500' : 'bg-gray-800'}`} />
                <div className={`absolute bottom-0 left-0 w-0 h-[1px] transition-all duration-700 ease-in-out group-focus-within:w-full ${errors.message ? 'bg-red-400' : 'bg-white'}`} />
                
                <AnimatePresence>
                  {errors.message && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute -bottom-6 left-0 text-red-400 text-xs tracking-wider"
                    >
                      {errors.message}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Magnetic Submit Button */}
              <div className="pt-8 space-y-4">
                <MagneticElement distance={0.5}>
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className={`group relative px-12 py-6 text-sm tracking-[0.3em] uppercase font-bold overflow-hidden rounded-full disabled:opacity-50 transition-colors duration-300 ${
                      hasError
                        ? 'bg-red-500 text-white'
                        : isSent
                        ? 'bg-green-500 text-white'
                        : 'bg-white text-black'
                    }`}
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      {isSubmitting
                        ? 'Sending...'
                        : isSent
                        ? '✓ Message Sent!'
                        : hasError
                        ? '✕ Failed — Try Again'
                        : 'Send Message'}
                      {!isSubmitting && !isSent && !hasError && <span className="text-xl">→</span>}
                    </span>
                    {!hasError && !isSent && (
                      <div className="absolute inset-0 bg-gray-200 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                    )}
                  </motion.button>
                </MagneticElement>

                {hasError && (
                  <p className="text-red-400 text-xs tracking-wider">
                    Something went wrong. Please check your connection or email me directly at <span className="text-red-300 underline">{portfolioData.contact.info[0].value}</span>.
                  </p>
                )}
              </div>

            </motion.form>
            ) : (
              <motion.div
                key="success-message"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20, transition: { duration: 0.3 } }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center p-12 bg-white/[0.02] border border-white/10 rounded-[2rem] backdrop-blur-md"
              >
                <motion.div 
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 20 }}
                  className="w-24 h-24 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mb-8 border border-green-500/30 shadow-[0_0_50px_rgba(34,197,94,0.2)]"
                >
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
                <motion.h3 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-3xl md:text-4xl font-light text-white mb-4"
                >
                  Message Sent Successfully
                </motion.h3>
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-gray-400 text-lg font-light leading-relaxed max-w-md mx-auto"
                >
                  Thank you for reaching out. I will review your project brief and get back to you shortly!
                </motion.p>
              </motion.div>
            )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;