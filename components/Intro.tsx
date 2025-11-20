import React from 'react';
import { motion, Variants } from 'framer-motion';

interface IntroProps {
  onStart: () => void;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    }
  },
  exit: {
    opacity: 0,
    y: -20,
    filter: 'blur(10px)',
    transition: { duration: 0.5, ease: "easeInOut" }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

const logoVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }
  }
};

const Intro: React.FC<IntroProps> = ({ onStart }) => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="flex flex-col items-center text-center"
      >
        <motion.img 
          variants={logoVariants}
          src="https://i.postimg.cc/0yj1VzmW/logo-JLM-removebg-preview.png" 
          alt="JLM Logo" 
          className="w-[300px] md:w-[400px] max-w-[80vw] mb-4 drop-shadow-2xl"
        />
        
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl uppercase tracking-wider mt-4 flex flex-col items-center">
          <motion.span variants={itemVariants} className="block">
            JLM 
          </motion.span>
          <motion.span 
             variants={itemVariants}
             className="block text-base md:text-lg lg:text-xl tracking-[0.2em] text-brand-muted mt-2 font-normal"
          >
            Design and Vinyl
          </motion.span>
        </h1>

        <motion.p variants={itemVariants} className="mt-8 text-brand-muted max-w-lg leading-relaxed opacity-80">
          Manual de Identidad Corporativa v1.0
        </motion.p>

        <motion.div variants={itemVariants} className="w-16 h-0.5 bg-brand-accent/70 my-8"></motion.div>

        <motion.div variants={itemVariants}>
          <button 
            onClick={onStart}
            className="group relative overflow-hidden bg-transparent text-brand-accent border border-brand-accent px-10 py-4 font-bold text-sm uppercase tracking-[0.15em] transition-all duration-300 hover:text-black hover:shadow-[0_0_20px_rgba(179,122,50,0.4)]"
          >
            <span className="relative z-10">Inicio de Sesión</span>
            <div className="absolute inset-0 bg-brand-accent transform -translate-x-[101%] transition-transform duration-300 ease-out group-hover:translate-x-0 z-0"></div>
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Intro;