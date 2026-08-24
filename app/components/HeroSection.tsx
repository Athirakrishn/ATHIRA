"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

export default function HeroSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-[120px] mix-blend-screen opacity-50 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] mix-blend-screen opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] mix-blend-screen opacity-50 animate-blob animation-delay-4000"></div>
      </div>

      <motion.div 
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="inline-flex items-center px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm font-medium mb-6 backdrop-blur-sm">
          <span className="flex h-2 w-2 rounded-full bg-teal-400 mr-2 animate-pulse"></span>
          Available for new opportunities
        </motion.div>
        
        <motion.h2 variants={itemVariants} className="text-gray-400 font-medium tracking-wide text-lg sm:text-xl mb-4">Hi, My name is</motion.h2>
        <motion.h1 variants={itemVariants} className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6 drop-shadow-sm">
          ATHIRA C T
        </motion.h1>
        <motion.h3 variants={itemVariants} className="text-2xl sm:text-3xl md:text-4xl font-bold text-teal-400 mb-8">
          Full Stack Developer
        </motion.h3>
        
        <motion.p variants={itemVariants} className="max-w-2xl text-gray-400 text-lg sm:text-xl mb-10 leading-relaxed">
          MCA graduate and Full Stack Developer with hands-on experience in building web applications using React.js, Python, Node.js, Express.js, and MongoDB.
        </motion.p>
        
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
          <a
            href="#work"
            className="px-8 py-4 rounded-full bg-teal-500 text-gray-950 font-bold hover:bg-teal-400 transition-all shadow-[0_0_20px_rgba(20,184,166,0.4)] hover:shadow-[0_0_30px_rgba(20,184,166,0.6)] transform hover:-translate-y-1"
          >
            Discover My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-4 rounded-full bg-gray-900 border border-gray-700 text-white font-medium hover:bg-gray-800 hover:border-gray-600 transition-all transform hover:-translate-y-1"
          >
            Get In Touch
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
