"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

const skills = [
  { name: "JavaScript", category: "Frontend", icon: "js", level: 85 },
  { name: "React.js", category: "Frontend", icon: "react", level: 80 },
  { name: "Tailwind CSS", category: "Frontend", icon: "tailwind", level: 85 },
  { name: "HTML/CSS", category: "Frontend", icon: "html", level: 90 },
  
  { name: "Python", category: "Backend", icon: "python", level: 75 },
  { name: "Node.js", category: "Backend", icon: "node", level: 80 },
  { name: "Express.js", category: "Backend", icon: "express", level: 80 },
  
  { name: "MongoDB", category: "Database & Tools", icon: "mongodb", level: 80 },
  { name: "PostgreSQL", category: "Database & Tools", icon: "postgres", level: 75 },
  { name: "Git & GitHub", category: "Database & Tools", icon: "git", level: 85 },
  { name: "VS Code", category: "Database & Tools", icon: "vscode", level: 90 },
];

export default function SkillsSection() {
  const categories = ["Frontend", "Backend", "Database & Tools"];

  const containerVariant: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariant: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="skills" className="py-24 relative bg-gray-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
            <span className="text-teal-500">02.</span> Technical Skills
          </h2>
          <div className="w-24 h-1 bg-teal-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {categories.map((category) => (
            <motion.div 
              key={category} 
              variants={cardVariant}
              className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 shadow-xl backdrop-blur-sm"
            >
              <h3 className="text-xl font-bold text-teal-400 mb-6 text-center">{category}</h3>
              <div className="space-y-6">
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">{skill.name}</span>
                        <span className="text-gray-500 text-sm">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-2.5 overflow-hidden">
                        <motion.div
                          className="bg-teal-500 h-2.5 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                        ></motion.div>
                      </div>
                    </div>
                  ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
