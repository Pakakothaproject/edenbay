import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { HERO_SLIDES, TESTIMONIALS } from '../constants';
import type { Service, Project, Feature, Stat, Testimonial, Career } from '../types';
import { QuoteIcon, BriefcaseIcon, MapPinIcon } from './Icons';
import Counter from './Counter';

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.1 }
  }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

// Section Components
export const PageBanner: React.FC<{ title: string; imageUrl: string; }> = ({ title, imageUrl }) => (
    <section className="relative h-[50vh] bg-cover bg-center" style={{ backgroundImage: `url(${imageUrl})` }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative h-full flex items-center justify-center">
            <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-6xl font-bold text-white tracking-tight text-center"
            >
                {title}
            </motion.h1>
        </div>
    </section>
);

export const HeroSlider: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % HERO_SLIDES.length);
        }, 5000);
        return () => clearTimeout(timer);
    }, [currentIndex]);

    return (
        <section className="relative h-screen w-full overflow-hidden">
            <AnimatePresence>
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 2 }}
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${HERO_SLIDES[currentIndex].image})`}}
                >
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
                </motion.div>
            </AnimatePresence>
            <div className="relative z-10 flex h-full items-center justify-center text-center text-white px-4">
                <div className="max-w-4xl">
                    <AnimatePresence mode="wait">
                         <motion.h1
                            key={currentIndex}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20}}
                            transition={{ duration: 0.7 }}
                            className="text-5xl md:text-7xl font-bold tracking-tight"
                        >
                            {HERO_SLIDES[currentIndex].title}
                        </motion.h1>
                    </AnimatePresence>
                     <AnimatePresence mode="wait">
                        <motion.p 
                            key={currentIndex}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20}}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="mt-6 text-lg md:text-xl max-w-2xl mx-auto"
                        >
                            {HERO_SLIDES[currentIndex].subtitle}
                        </motion.p>
                    </AnimatePresence>
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.4 }}
                        className="mt-10"
                    >
                        <a href="#/about" className="px-8 py-4 bg-sky-600 text-white font-semibold rounded-md hover:bg-sky-700 transition-all duration-300 transform hover:scale-105">
                            Learn More
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export const WelcomeSection: React.FC<{ title: string; subtitle: string; content: React.ReactNode; imageUrl: string; }> = ({ title, subtitle, content, imageUrl }) => (
  <motion.section 
    className="py-20 lg:py-32 bg-white"
    variants={sectionVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
  >
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          <img src={imageUrl} alt="Welcome to Edenbay" className="rounded-lg shadow-2xl" />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }} viewport={{ once: true }}>
          <h3 className="text-lg font-semibold text-sky-600 uppercase tracking-wider">{title}</h3>
          <h2 className="mt-2 text-3xl lg:text-4xl font-bold text-slate-900">{subtitle}</h2>
          <div className="mt-6 text-slate-600 space-y-4 leading-relaxed">
            {content}
          </div>
        </motion.div>
      </div>
    </div>
  </motion.section>
);

export const WhatWeDoSection: React.FC<{ services: Service[]; showImages?: boolean }> = ({ services, showImages = false }) => (
  <motion.section 
    className="py-20 lg:py-32 bg-slate-50"
    variants={sectionVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.1 }}
  >
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto">
        <h3 className="text-lg font-semibold text-sky-600 uppercase tracking-wider">What We Do</h3>
        <h2 className="mt-2 text-3xl lg:text-4xl font-bold text-slate-900">Leading the Way in Construction Excellence</h2>
        <p className="mt-4 text-slate-600">Explore our diverse range of services, meticulously designed to meet your specific needs and exceed your expectations.</p>
      </div>
      <motion.div 
        className={`mt-16 grid grid-cols-1 md:grid-cols-2 ${showImages ? 'lg:grid-cols-3' : 'lg:grid-cols-3'} gap-8`}
        variants={{
            visible: { transition: { staggerChildren: 0.1 } }
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {services.map((service, index) => (
          <motion.div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center" variants={itemVariants}>
            {showImages && service.image && <img src={service.image} alt={service.title} className="w-full h-48 object-cover rounded-md mb-6" />}
            {!showImages && <div className="flex justify-center mb-6">
                <div className="bg-sky-100 text-sky-600 rounded-full p-4">
                    <service.icon className="w-8 h-8"/>
                </div>
            </div>}
            <h4 className="text-xl font-bold text-slate-900">{service.title}</h4>
            <p className="mt-2 text-slate-600 text-sm leading-relaxed">{service.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </motion.section>
);

export const OurProjectsSection: React.FC<{ projects: Project[] }> = ({ projects }) => (
  <motion.section 
    className="py-20 lg:py-32 bg-white"
    variants={sectionVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.05 }}
    >
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto">
        <h3 className="text-lg font-semibold text-sky-600 uppercase tracking-wider">Our Projects</h3>
        <h2 className="mt-2 text-3xl lg:text-4xl font-bold text-slate-900">Building Legacies, One Project at a Time</h2>
        <p className="mt-4 text-slate-600">Explore our portfolio of completed projects, each a testament to our commitment to excellence, innovation, and sustainable development.</p>
      </div>
      <motion.div 
         className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
         variants={{ visible: { transition: { staggerChildren: 0.1 } }}}
         initial="hidden"
         whileInView="visible"
         viewport={{ once: true, amount: 0.05 }}
        >
        {projects.map((project) => (
          <motion.div key={project.id} variants={itemVariants}>
             <NavLink to={`/project/${project.id}`} className="group block relative overflow-hidden rounded-lg shadow-lg">
                <img src={project.image} alt={project.name} className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300"></div>
                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                     <div className="flex items-center text-amber-400 text-sm">
                        <MapPinIcon className="w-4 h-4 mr-2" />
                        <span>{project.location}</span>
                    </div>
                  </motion.div>
                  <h4 className="text-xl font-bold text-white mt-1">{project.name}</h4>
                </div>
            </NavLink>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </motion.section>
);

export const WhyChooseUsSection: React.FC<{ features: Feature[] }> = ({ features }) => (
  <motion.section 
    className="py-20 lg:py-32 bg-slate-50"
    variants={sectionVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.1 }}
  >
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto">
        <h3 className="text-lg font-semibold text-sky-600 uppercase tracking-wider">Why Choose Us</h3>
        <h2 className="mt-2 text-3xl lg:text-4xl font-bold text-slate-900">Your Trusted Partner in Building Dreams</h2>
        <p className="mt-4 text-slate-600">At Edenbay, we’re not just building structures; we’re forging lasting relationships built on trust, quality, and unparalleled expertise.</p>
      </div>
      <motion.div 
        className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center"
        variants={{ visible: { transition: { staggerChildren: 0.1 } }}}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {features.map((feature, index) => (
          <motion.div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300" variants={itemVariants}>
            <div className="flex justify-center mb-5">
              <div className="bg-amber-100 text-amber-500 rounded-full p-4">
                <feature.icon className="w-8 h-8" />
              </div>
            </div>
            <h4 className="text-xl font-bold text-slate-900">{feature.title}</h4>
            <p className="mt-2 text-slate-600 text-sm">{feature.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </motion.section>
);

export const StatsSection: React.FC<{ stats: Stat[] }> = ({ stats }) => (
    <motion.section
        className="py-20 lg:py-24 bg-sky-600 text-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
    >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {stats.map((stat, index) => (
                    <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                        <div className="text-5xl font-bold tracking-tighter">
                           <Counter to={stat.value} />+
                        </div>
                        <p className="mt-2 text-sm uppercase tracking-widest text-sky-200">{stat.label}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    </motion.section>
);

export const TestimonialsSection: React.FC<{ testimonials: Testimonial[] }> = ({ testimonials }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex(prev => (prev + 1) % testimonials.length);
        }, 6000);
        return () => clearInterval(timer);
    }, [testimonials.length]);

    return (
        <motion.section 
            className="py-20 lg:py-32 bg-white"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto">
                    <h3 className="text-lg font-semibold text-sky-600 uppercase tracking-wider">Testimonials</h3>
                    <h2 className="mt-2 text-3xl lg:text-4xl font-bold text-slate-900">What Our Clients Say</h2>
                    <p className="mt-4 text-slate-600">We take pride in our work, but don't just take our word for it. Here's what our valued clients have to say about their experience with Edenbay.</p>
                </div>
                <div className="mt-16 relative max-w-3xl mx-auto h-80 md:h-64">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ duration: 0.5 }}
                            className="absolute inset-0 flex flex-col items-center justify-center text-center bg-white p-8 rounded-lg shadow-xl"
                        >
                            <QuoteIcon className="w-10 h-10 text-sky-200 absolute top-4 left-4" />
                            <p className="text-slate-600 italic text-lg">"{testimonials[currentIndex].quote}"</p>
                            <div className="mt-6 flex items-center">
                                <img src={testimonials[currentIndex].avatar} alt={testimonials[currentIndex].name} className="w-14 h-14 rounded-full object-cover" />
                                <div className="ml-4 text-left">
                                    <h4 className="font-bold text-slate-900">{testimonials[currentIndex].name}</h4>
                                    <p className="text-sm text-slate-500">{testimonials[currentIndex].role}</p>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </motion.section>
    );
}

export const CareersSection: React.FC<{ openings: Career[] }> = ({ openings }) => (
    <motion.section
        className="py-20 lg:py-32 bg-white"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
    >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
                <h3 className="text-lg font-semibold text-sky-600 uppercase tracking-wider">Join Our Team</h3>
                <h2 className="mt-2 text-3xl lg:text-4xl font-bold text-slate-900">Build Your Future with Edenbay</h2>
                <p className="mt-4 text-slate-600">We are always looking for passionate and talented individuals to join our growing team. Explore our current openings and take the next step in your career.</p>
            </div>
            <div className="mt-16 max-w-4xl mx-auto space-y-6">
                {openings.map((job, index) => (
                    <motion.div 
                        key={index} 
                        className="bg-slate-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-slate-200"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                            <div>
                                <h4 className="text-xl font-bold text-slate-900">{job.title}</h4>
                                <div className="flex items-center text-slate-500 text-sm mt-1">
                                    <MapPinIcon className="w-4 h-4 mr-1.5" /> {job.location}
                                    <span className="mx-2">|</span>
                                    <BriefcaseIcon className="w-4 h-4 mr-1.5" /> {job.type}
                                </div>
                            </div>
                            <a href="#/contact" className="mt-4 sm:mt-0 px-5 py-2.5 bg-sky-600 text-white font-semibold rounded-md hover:bg-sky-700 transition-colors duration-300 text-sm whitespace-nowrap">Apply Now</a>
                        </div>
                        <p className="mt-4 text-slate-600 text-sm">{job.description}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    </motion.section>
);


export const RequestQuoteSection: React.FC<{ imageUrl: string }> = ({ imageUrl }) => (
  <section className="relative py-24 bg-cover bg-center bg-fixed" style={{ backgroundImage: `url(${imageUrl})` }}>
    <div className="absolute inset-0 bg-slate-900/70"></div>
    <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
      <motion.h2 
        className="text-4xl md:text-5xl font-bold"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        >Ready to Start Your Project?</motion.h2>
      <motion.p 
        className="mt-4 max-w-2xl mx-auto text-lg text-slate-300"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        >Get in touch with our expert team today to discuss your vision and receive a personalized quote.</motion.p>
      <motion.div 
        className="mt-8"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4, type: 'spring' }}
      >
        <a href="#/contact" className="px-8 py-4 bg-amber-500 text-white font-semibold rounded-md hover:bg-amber-600 transition-all duration-300 transform hover:scale-105">
          Request a Quote
        </a>
      </motion.div>
    </div>
  </section>
);