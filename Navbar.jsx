import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaCalendarCheck, FaCalendarPlus, FaListAlt, FaUserMd, FaCalendarAlt } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();
    const { } = useTheme();

    const menuItems = [
        { name: 'Easy Booking', path: '/easy-booking', icon: FaCalendarPlus, description: 'Learn about our simple booking process' },
        { name: 'Manage Schedule', path: '/manage-schedule', icon: FaListAlt, description: 'View and manage your appointments' },
        { name: 'Top Professionals', path: '/top-professionals', icon: FaUserMd, description: 'Meet our specialist doctors' },
        { name: 'My Appointments', path: '/appointments', icon: FaCalendarAlt, description: 'View all your appointments' },
    ];

    const isActive = (path) => location.pathname === path;

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <>
            <nav className="glass sticky top-0 z-50 transition-all duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20">
                        {/* Left side - Hamburger Menu */}
                        <div className="flex items-center gap-4">
                            <button
                                onClick={toggleMenu}
                                className="text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-primary focus:outline-none p-2 rounded-lg hover:bg-primary/10 transition-all"
                                aria-label="Toggle menu"
                            >
                                <motion.div
                                    animate={isMenuOpen ? { rotate: 90 } : { rotate: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                                </motion.div>
                            </button>

                            {/* Logo */}
                            <Link to="/" className="flex items-center gap-3 group">
                                <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
                                    <FaCalendarCheck className="h-8 w-8 text-primary" />
                                </div>
                                <span className="font-bold text-2xl text-gray-800 dark:text-white tracking-tight">MediBook</span>
                            </Link>
                        </div>

                        {/* Right side - Theme Toggle & Book Now button */}
                        <div className="hidden md:flex items-center gap-4">


                            {/* Book Now Button */}
                            <Link to="/book">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="btn btn-primary shadow-lg shadow-primary/30"
                                >
                                    Book Now
                                </motion.button>
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Overlay Backdrop */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
                        onClick={closeMenu}
                    />
                )}
            </AnimatePresence>

            {/* Slide-out Menu Panel */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 left-0 h-full w-80 glass shadow-2xl z-50 overflow-y-auto"
                    >
                        {/* Menu Header */}
                        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                            <div className="flex items-center justify-between mb-2">
                                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Menu</h2>
                                <button
                                    onClick={closeMenu}
                                    className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                                >
                                    <FaTimes size={20} />
                                </button>
                            </div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Explore our features and services</p>
                        </div>

                        {/* Menu Items */}
                        <div className="p-4 space-y-2">
                            {menuItems.map((item, index) => (
                                <motion.div
                                    key={item.path}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Link
                                        to={item.path}
                                        onClick={closeMenu}
                                        className={`flex items-start gap-4 p-4 rounded-xl transition-all group ${isActive(item.path)
                                            ? 'bg-primary/10 text-primary'
                                            : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200'
                                            }`}
                                    >
                                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${isActive(item.path)
                                            ? 'bg-primary/20 text-primary'
                                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 group-hover:bg-primary/10 group-hover:text-primary'
                                            }`}>
                                            <item.icon size={20} />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-base mb-1">{item.name}</h3>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">{item.description}</p>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        {/* Menu Footer */}
                        <div className="p-6 border-t border-gray-200 dark:border-gray-700 mt-auto">
                            <Link to="/book" onClick={closeMenu}>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full btn btn-primary shadow-lg"
                                >
                                    Book Appointment
                                </motion.button>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
