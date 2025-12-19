import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaListAlt, FaEdit, FaTrash, FaBell } from 'react-icons/fa';
import AppointmentsListContent from '../components/AppointmentsListContent';

const ManageSchedule = () => {
    const [activeFilter, setActiveFilter] = useState('all');

    const features = [
        {
            id: 'all',
            icon: FaListAlt,
            title: "View All Appointments",
            description: "Access a comprehensive list of your past and upcoming visits.",
            color: "bg-blue-50 text-blue-600 group-hover:bg-blue-100"
        },
        {
            id: 'reschedule',
            icon: FaEdit,
            title: "Easy Rescheduling",
            description: "Modify your appointment date or time with just a few clicks.",
            color: "bg-amber-50 text-amber-600 group-hover:bg-amber-100"
        },
        {
            id: 'cancel',
            icon: FaTrash,
            title: "Instant Cancellation",
            description: "Cancel appointments hassle-free if you can't make it.",
            color: "bg-red-50 text-red-600 group-hover:bg-red-100"
        },
        {
            id: 'status', // We can map this to 'all' or 'upcoming' but maybe highlight status
            icon: FaBell,
            title: "Status Updates",
            description: "Track the status of your requests - Confirmed, Pending, or Cancelled.",
            color: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100"
        }
    ];

    const handleFilterChange = (filterId) => {
        // Map 'status' to 'all' for now, or maybe 'upcoming'
        if (filterId === 'status') {
            setActiveFilter('all');
        } else {
            setActiveFilter(filterId);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
        >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Manage Schedule</h1>
                    <p className="text-gray-500 mt-1">Control your appointments and track your status.</p>
                </div>
            </div>

            {/* Control Panel / Filters */}
            <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {features.map((feature) => (
                    <motion.div
                        key={feature.id}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleFilterChange(feature.id)}
                        className={`cursor-pointer p-6 rounded-xl border transition-all duration-200 group ${activeFilter === feature.id
                                ? 'bg-white border-primary shadow-lg ring-2 ring-primary/20'
                                : 'bg-white border-gray-100 hover:border-gray-200 hover:shadow-md'
                            }`}
                    >
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors ${feature.color}`}>
                            <feature.icon size={20} />
                        </div>
                        <h3 className={`font-bold text-gray-900 mb-1 ${activeFilter === feature.id ? 'text-primary' : ''}`}>
                            {feature.title}
                        </h3>
                        <p className="text-xs text-gray-500 leading-relaxed">
                            {feature.description}
                        </p>
                    </motion.div>
                ))}
            </section>

            {/* Dashboard Content */}
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 min-h-[500px]">
                <AppointmentsListContent filter={activeFilter} />
            </section>
        </motion.div>
    );
};

export default ManageSchedule;
