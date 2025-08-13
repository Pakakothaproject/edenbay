import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';
import { PageBanner, RequestQuoteSection } from '../components/Sections';

const ProjectDetailPage: React.FC = () => {
    const { projectId } = useParams<{ projectId: string }>();
    const project = PROJECTS.find(p => p.id === projectId);

    if (!project) {
        return <Navigate to="/project" replace />;
    }

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.3 }
        }
    };
    
    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
    };

    return (
        <>
            <PageBanner title={project.name} imageUrl={project.image} />

            <motion.div 
                className="py-20 lg:py-32 bg-white"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
                        {/* Left Column: Description & Gallery */}
                        <motion.div className="lg:col-span-2" variants={itemVariants}>
                            <h2 className="text-3xl font-bold text-slate-900 mb-4">Project Description</h2>
                            <p className="text-slate-600 leading-relaxed">{project.description}</p>

                            <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6">Image Gallery</h2>
                            <div className="grid grid-cols-2 gap-4">
                                {project.gallery.map((img, index) => (
                                    <motion.div 
                                        key={index}
                                        className="overflow-hidden rounded-lg shadow-md"
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ type: 'spring', stiffness: 300 }}
                                    >
                                        <img src={img} alt={`${project.name} gallery image ${index + 1}`} className="w-full h-64 object-cover" />
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Right Column: Details */}
                        <motion.div className="lg:col-span-1" variants={itemVariants}>
                            <div className="sticky top-28 bg-slate-50 p-8 rounded-lg shadow-lg">
                                <h3 className="text-2xl font-bold text-slate-900 mb-6">Project Details</h3>
                                <ul className="space-y-5">
                                    {project.features.map((feature, index) => (
                                        <li key={index} className="flex items-start">
                                            <div className="flex-shrink-0 bg-sky-100 text-sky-600 rounded-full p-2.5">
                                                <feature.icon className="w-6 h-6" />
                                            </div>
                                            <div className="ml-4">
                                                <span className="block text-sm font-semibold text-slate-500">{feature.label}</span>
                                                <span className="block text-lg font-bold text-slate-800">{feature.value}</span>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>

            <RequestQuoteSection imageUrl="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1470&auto=format&fit=crop" />
        </>
    );
};

export default ProjectDetailPage;
