import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCalendarCheck, FaMobileAlt, FaUserClock, FaCheckCircle } from 'react-icons/fa';
import Button from '../components/Button';

const EasyBooking = () => {
    const steps = [
        {
            icon: FaMobileAlt,
            title: "1. Choose Your Service",
            description: "Select from a wide range of medical services and specializations tailored to your needs."
        },
        {
            icon: FaUserClock,
            title: "2. Pick a Time",
            description: "Browse real-time availability of our top doctors and choose a slot that fits your schedule."
        },
        {
            icon: FaCheckCircle,
            title: "3. Confirm Booking",
            description: "Fill in your details and get instant confirmation via email and SMS."
        }
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
        >
            {/* Hero Section */}
            <section className="text-center space-y-4 py-8">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto text-indigo-600 mb-4"
                >
                    <FaCalendarCheck size={32} />
                </motion.div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Booking Made <span className="text-indigo-600">Simple</span>
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    We've streamlined the appointment process so you can focus on what matters most - your health.
                </p>
            </section>

            {/* Steps Section */}
            <section className="grid md:grid-cols-3 gap-6">
                {steps.map((step, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.2 }}
                        className="glass-card p-6 text-center space-y-3 relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <step.icon size={80} />
                        </div>
                        <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mx-auto text-indigo-600">
                            <step.icon size={24} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
                        <p className="text-sm text-gray-600">{step.description}</p>
                    </motion.div>
                ))}
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-3xl p-8 text-center text-white shadow-xl">
                <h2 className="text-2xl font-bold mb-4">Ready to Schedule?</h2>
                <p className="text-indigo-100 mb-6 max-w-xl mx-auto text-sm">
                    Join thousands of satisfied patients who trust us with their healthcare appointments.
                </p>
                <Link to="/book">
                    <Button variant="secondary" className="text-base px-8 py-3 shadow-lg hover:shadow-xl">
                        Book Your Appointment Now
                    </Button>
                </Link>
            </section>
        </motion.div>
    );
};

export default EasyBooking;
