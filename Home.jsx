import React from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarPlus, FaListAlt } from 'react-icons/fa';
import Button from '../components/Button';
import { motion } from 'framer-motion';

const Home = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="h-[calc(100vh-5rem)] flex items-center justify-center -mt-8"
        >
            {/* Enhanced Hero Section */}
            <section className="relative py-16 px-4 overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 text-white shadow-2xl w-full max-w-6xl">
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>

                {/* Animated Background Blobs */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-violet-400/30 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-400/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

                <div className="relative z-10 text-center space-y-8 max-w-4xl mx-auto">
                    <motion.div
                        variants={itemVariants}
                        className="space-y-4"
                    >
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
                            Healthcare <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-cyan-300 to-teal-200">
                                Reimagined
                            </span>
                        </h1>
                        <p className="text-lg md:text-xl text-indigo-100 max-w-3xl mx-auto font-light leading-relaxed">
                            Experience the future of medical scheduling. Seamless, secure, and designed for your comfort.
                        </p>
                    </motion.div>

                    {/* Main Action Buttons */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row justify-center gap-6 pt-4"
                    >
                        <Link to="/book" className="group">
                            <motion.div
                                whileHover={{ scale: 1.05, y: -5 }}
                                whileTap={{ scale: 0.95 }}
                                className="glass-card bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-2xl hover:shadow-emerald-500/20 transition-all duration-300 min-w-[280px]"
                            >
                                <div className="flex flex-col items-center space-y-4">
                                    <div className="w-16 h-16 bg-emerald-400/20 rounded-2xl flex items-center justify-center group-hover:bg-emerald-400/30 transition-colors">
                                        <FaCalendarPlus className="text-emerald-300" size={32} />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold mb-2">Book Appointment</h2>
                                        <p className="text-indigo-200 text-sm">Schedule your visit in minutes</p>
                                    </div>
                                    <div className="w-full">
                                        <Button variant="secondary" className="w-full text-lg py-3 shadow-lg hover:shadow-xl">
                                            Get Started
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        </Link>

                        <Link to="/appointments" className="group">
                            <motion.div
                                whileHover={{ scale: 1.05, y: -5 }}
                                whileTap={{ scale: 0.95 }}
                                className="glass-card bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 min-w-[280px]"
                            >
                                <div className="flex flex-col items-center space-y-4">
                                    <div className="w-16 h-16 bg-cyan-400/20 rounded-2xl flex items-center justify-center group-hover:bg-cyan-400/30 transition-colors">
                                        <FaListAlt className="text-cyan-300" size={32} />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold mb-2">View Schedule</h2>
                                        <p className="text-indigo-200 text-sm">Manage your appointments</p>
                                    </div>
                                    <div className="w-full">
                                        <button className="w-full px-8 py-3 rounded-xl font-semibold text-white border-2 border-white/30 hover:bg-white/10 transition-all text-lg shadow-lg hover:shadow-xl">
                                            View All
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    </motion.div>

                    {/* Additional Info */}
                    <motion.div
                        variants={itemVariants}
                        className="pt-4"
                    >
                        <p className="text-indigo-200 text-sm">
                            Trusted by thousands of patients • Available 24/7 • Instant confirmation
                        </p>
                    </motion.div>
                </div>
            </section>
        </motion.div>
    );
};

export default Home;
