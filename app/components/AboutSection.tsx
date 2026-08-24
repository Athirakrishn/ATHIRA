"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

export default function AboutSection() {
  const fadeUpVariant: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const slideInLeft: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  const slideInRight: Variants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="py-24 relative bg-gray-900/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
            <span className="text-teal-500">01.</span> About Me
          </h2>
          <div className="w-24 h-1 bg-teal-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <motion.p 
              className="text-gray-300 text-lg leading-relaxed mb-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariant}
            >
              MCA graduate and Full Stack Developer with hands-on experience in building web applications using React.js, Python, Node.js, Express.js, and MongoDB. Skilled in developing REST APIs, implementing authentication systems, integrating databases, and creating responsive user interfaces. Familiar with Git, GitHub, Postman, and cloud deployment platforms. Strong problem-solving abilities, a willingness to learn, and a passion for developing efficient and user-friendly applications.
            </motion.p>
            
            <motion.h3 
              className="text-2xl font-bold text-white mb-6 mt-10"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariant}
            >
              My Journey
            </motion.h3>
            
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-700 before:to-transparent">
              
              {/* Timeline Item 1 */}
              <motion.div 
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={slideInLeft}
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-teal-500 bg-gray-900 text-teal-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_10px_rgba(20,184,166,0.3)]">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded bg-gray-800/50 border border-gray-700 hover:border-teal-500/50 transition-colors shadow-lg">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-bold text-teal-400">June 2026 – Present</div>
                  </div>
                  <div className="text-white font-medium mb-1">Full Stack Developer</div>
                  <div className="text-gray-400 text-sm">BrandLumeo</div>
                </div>
              </motion.div>

              {/* Timeline Item 2 */}
              <motion.div 
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={slideInRight}
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-700 bg-gray-900 text-gray-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded bg-gray-800/50 border border-gray-700 hover:border-gray-500 transition-colors shadow-lg">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-bold text-gray-300">May 2025 – Feb 2026</div>
                  </div>
                  <div className="text-white font-medium mb-1">MERN Full Stack Developer</div>
                  <div className="text-gray-400 text-sm">Luminar Technolab</div>
                </div>
              </motion.div>

              {/* Timeline Item 3 */}
              <motion.div 
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={slideInLeft}
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-700 bg-gray-900 text-gray-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded bg-gray-800/50 border border-gray-700 hover:border-gray-500 transition-colors shadow-lg">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-bold text-gray-300">2021 – 2023</div>
                  </div>
                  <div className="text-white font-medium mb-1">Master of Computer Applications</div>
                  <div className="text-gray-400 text-sm">Calicut University</div>
                </div>
              </motion.div>

            </div>
          </div>
          
          <motion.div 
            className="order-1 lg:order-2 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <div className="absolute inset-0 border-2 border-teal-500 rounded-2xl translate-x-4 translate-y-4 -z-10 transition-transform hover:translate-x-2 hover:translate-y-2"></div>
              <div className="w-full h-full rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 flex items-center justify-center relative group">
                <div className="absolute inset-0 bg-teal-500/20 group-hover:bg-transparent transition-all duration-300 z-10"></div>
                <svg className="w-32 h-32 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <div className="absolute bottom-4 left-0 right-0 text-center text-gray-500 text-sm font-medium z-20">Profile Image</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
