import React, { useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: 'LUMINA STUDIO',
    category: 'Brand Experience',
    year: '2024',
    description: 'A digital sanctuary for contemporary art. Motion-driven storytelling that breathes life into static canvases.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&q=80',
    tech: ['React', 'Framer Motion', 'Three.js'],
  },
  {
    id: 2,
    title: 'VERTEX ANALYTICS',
    category: 'Data Platform',
    year: '2023',
    description: 'Predictive analytics with soul. Complex data transformed into beautifully crafted interactive dashboards.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&auto=format&q=80',
    tech: ['Next.js', 'D3.js', 'Tailwind'],
  },
  {
    id: 3,
    title: 'ECLIPSE PAYMENTS',
    category: 'Fintech Solution',
    year: '2023',
    description: 'Invisible finance infrastructure. Powerful transactions masked by a stunningly minimalist interface.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1000&auto=format&q=80',
    tech: ['Node.js', 'React', 'Stripe'],
  },
  {
    id: 4,
    title: 'NORTHERN LIGHTS',
    category: 'Travel & Tourism',
    year: '2022',
    description: 'A visual journey through the Arctic. Immersive storytelling driven by fluid cartography and photography.',
    image: 'https://images.unsplash.com/photo-1530789253388-582c4815e7e7?w=1000&auto=format&q=80',
    tech: ['Vue', 'GSAP', 'Mapbox'],
  }
];

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);
  
  // Custom Cursor for floating image
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Springs for smooth following
  const springX = useSpring(mouseX, { stiffness: 80, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 25 });

  const handleMouseMove = (e) => {
    // Smoother following by using client coordinates
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  return (
    <section 
      id="projects" 
      className="py-20 md:py-28 lg:py-32 relative bg-elegant-dark overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* =========================================
          GLOBAL FLOATING IMAGE REVEAL (Desktop)
          ========================================= */}
      <motion.div 
        className="fixed top-0 left-0 w-[450px] h-[300px] pointer-events-none z-50 rounded-2xl overflow-hidden hidden lg:block shadow-2xl shadow-black/50 border border-white/5"
        style={{ 
          x: springX, 
          y: springY, 
          translateX: '-50%', 
          translateY: '-50%' 
        }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ 
          opacity: activeProject ? 1 : 0, 
          scale: activeProject ? 1 : 0.5,
          rotate: activeProject ? (activeProject.id % 2 === 0 ? 3 : -3) : 0 
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="relative w-full h-full">
          {projects.map((project) => (
            <motion.img
              key={project.id}
              src={project.image}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: activeProject?.id === project.id ? 1 : 0,
                scale: activeProject?.id === project.id ? 1 : 1.1
              }}
              transition={{ duration: 0.4 }}
            />
          ))}
          <div className="absolute inset-0 bg-black/10" />
        </div>
      </motion.div>

      {/* Background ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-gray-800/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-[90rem] mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "3rem" }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="h-[2px] bg-gray-600 mb-6"
          />
          <p className="text-gray-500 text-xs tracking-[0.4em] uppercase mb-4">Selected Work</p>
          <h2 className="text-5xl md:text-7xl lg:text-[6rem] font-light tracking-tight text-white leading-none">
            Featured Projects
          </h2>
        </div>

        {/* Project List */}
        <div className="flex flex-col border-t border-gray-800">
          {projects.map((project, idx) => (
            <motion.a 
              href="#"
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative border-b border-gray-800 py-12 lg:py-16 flex flex-col lg:flex-row justify-between items-start lg:items-center cursor-pointer overflow-hidden"
              onMouseEnter={() => setActiveProject(project)}
              onMouseLeave={() => setActiveProject(null)}
            >
              {/* Background Highlight Sweep */}
              <div className="absolute inset-0 bg-gradient-to-r from-gray-800/0 via-gray-800/10 to-gray-800/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />

              {/* Left Side: Number & Title */}
              <div className="flex items-start lg:items-center gap-6 lg:gap-12 relative z-10 lg:group-hover:translate-x-8 transition-transform duration-500 ease-[0.25,0.1,0.25,1]">
                <span className="text-gray-600 text-lg lg:text-xl font-light mt-2 lg:mt-0">
                  0{idx + 1}
                </span>
                <h3 className="text-4xl md:text-6xl lg:text-7xl font-light text-gray-400 group-hover:text-white transition-colors duration-500 uppercase tracking-tight">
                  {project.title}
                </h3>
              </div>
              
              {/* Right Side: Category, Tech & Mobile Description */}
              <div className="mt-8 lg:mt-0 relative z-10 lg:group-hover:-translate-x-8 transition-transform duration-500 ease-[0.25,0.1,0.25,1] w-full lg:w-auto text-left lg:text-right">
                
                {/* Mobile/Tablet Info (Hidden on very large screens to keep minimal) */}
                <div className="lg:hidden mb-6 max-w-lg">
                  <p className="text-gray-400 text-sm leading-relaxed">{project.description}</p>
                </div>

                <div className="flex flex-col lg:items-end gap-2">
                  <p className="text-white text-sm tracking-widest uppercase">
                    {project.category}
                  </p>
                  <div className="flex flex-wrap gap-2 lg:justify-end">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-xs text-gray-500 tracking-wider">
                        {t}{i < project.tech.length - 1 ? ',' : ''}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="block lg:hidden w-full mt-8 rounded-xl overflow-hidden relative">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    loading="lazy"
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-black/20" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;