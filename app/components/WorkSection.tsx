"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

const projects = [
  {
    title: "BrandLumeo",
    description: "A responsive digital marketing agency website using Django, Python, and Tailwind CSS. Built dynamic pages and implemented automated email notifications.",
    link: "https://brandlumeo.com/",
    tags: ["Django", "Python", "Tailwind CSS"],
    featured: true,
  },
  {
    title: "Gewinner",
    description: "Responsive SPA for an Educational Institute using React 19, Vite, Tailwind CSS v4, and React Router v7. Features scroll-triggered animations and parallax effects.",
    link: "https://gewinner.etsgrp.in/",
    tags: ["React 19", "Vite", "Tailwind v4"],
    featured: true,
  },
  {
    title: "Root Saloon",
    description: "A responsive SPA for a salon using React 19, Vite, Tailwind CSS, and React Router with reusable components and a mobile-first UI.",
    link: "https://roots.etsgrp.in/",
    tags: ["React 19", "Vite", "Tailwind"],
    featured: false,
  },
  {
    title: "Belleza Saloon",
    description: "Animated responsive beauty and cosmetics website using React.js and Tailwind CSS with appointment booking and scroll-triggered animations.",
    link: "http://belleza.etsgrp.in/",
    tags: ["React.js", "Tailwind CSS"],
    featured: false,
  },
  {
    title: "Lumeo CRM",
    description: "Responsive CRM website using React, Tailwind CSS, and Vite. Built interactive UI components, smooth animations, and multiple pages.",
    link: "https://crm.estgrp.in/",
    tags: ["React", "Tailwind", "Vite"],
    featured: false,
  },
  {
    title: "UrbanGO – Car Rental System",
    description: "Full-stack car rental web application with secure user authentication, CRUD-based booking, REST APIs, and a MongoDB–Express.js backend.",
    link: "#",
    tags: ["MERN Stack", "Tailwind CSS"],
    featured: false,
  },
  {
    title: "GBHIFM",
    description: "Full-stack Ecommerce PERN Stack website. CRUD-based buying and management, REST APIs, PostgreSQL–Express.js backend, and a responsive React interface.",
    link: "#",
    tags: ["PERN Stack", "Tailwind CSS"],
    featured: false,
  },
  {
    title: "STYLE HUB - Ecommerce",
    description: "Full-stack Ecommerce PERN Stack website with complete management dashboard and seamless user buying experience.",
    link: "#",
    tags: ["PERN Stack", "React", "PostgreSQL"],
    featured: false,
  },
  {
    title: "ToDo App",
    description: "A task management application with real-time updates and an intuitive user interface.",
    link: "https://react-crud-omega-three.vercel.app/",
    tags: ["React", "CSS", "API"],
    featured: false,
  },
  {
    title: "Yoga Studio",
    description: "Responsive e-commerce website built with HTML, CSS, and Bootstrap, tailored for a yoga studio.",
    link: "https://yoga-studio-plum.vercel.app/",
    tags: ["HTML", "CSS", "Bootstrap"],
    featured: false,
  },
  {
    title: "Book Loom",
    description: "An online bookstore platform offering a wide variety of books with a seamless browsing experience.",
    link: "https://book-store-rqqx.vercel.app/",
    tags: ["MERN", "Tailwind", "Stripe"],
    featured: true,
  },
  {
    title: "Weather App",
    description: "Real-time weather data integrated with the fetch API using React to provide accurate forecasts.",
    link: "https://weather-api-57sx.vercel.app/",
    tags: ["React", "API", "CSS"],
    featured: false,
  },
  {
    title: "BlazeBite-Restaurant",
    description: "A fully responsive restaurant website showcasing menus, services, and online booking options.",
    link: "https://blaze-bite-restuarent.vercel.app/",
    tags: ["HTML", "CSS", "Bootstrap"],
    featured: true,
  },
  {
    title: "Aqualyn",
    description: "Aqualyn is an e-commerce platform specializing in aquatic products and supplies.",
    link: "https://aqualyn-ecommerce-web-site.vercel.app/",
    tags: ["React", "Node.js", "Express"],
    featured: false,
  },
];

export default function WorkSection() {
  const containerVariant: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariant: Variants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="work" className="py-24 relative bg-gray-900/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
            <span className="text-teal-500">03.</span> My Work
          </h2>
          <div className="w-24 h-1 bg-teal-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            A collection of my recent full stack projects, from responsive landing pages to complex CRM and E-commerce applications.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project, index) => (
            <motion.div 
              key={index} 
              variants={cardVariant}
              className="group relative bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-teal-500/50 transition-all duration-300 hover:-translate-y-2 shadow-lg flex flex-col"
            >
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-teal-400 transition-colors">
                    {project.title}
                  </h3>
                  {project.link !== "#" && (
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-gray-400 hover:text-teal-400 transition-colors"
                    >
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
                
                <p className="text-gray-400 text-sm mb-6 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-gray-800/50">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="px-3 py-1 text-xs font-medium rounded-full bg-gray-800 text-teal-400 border border-gray-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <a
            href="https://github.com/Athirakrishn"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center px-6 py-3 border border-teal-500 text-teal-500 hover:bg-teal-500 hover:text-gray-900 rounded-full transition-all font-medium"
          >
            View More on GitHub
            <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
