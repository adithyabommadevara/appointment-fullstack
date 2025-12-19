import React from 'react';
import { motion } from 'framer-motion';

const StatsCard = ({ title, value, icon: Icon, color, delay = 0 }) => {
    const colorClasses = {
        indigo: 'bg-indigo-50 text-indigo-600',
        emerald: 'bg-emerald-50 text-emerald-600',
        amber: 'bg-amber-50 text-amber-600',
        rose: 'bg-rose-50 text-rose-600',
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            className="glass-card p-6 rounded-2xl flex items-center gap-4 hover:shadow-2xl transition-shadow duration-300"
        >
            <div className={`p-4 rounded-xl ${colorClasses[color] || colorClasses.indigo}`}>
                <Icon size={24} />
            </div>
            <div>
                <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
                <p className="text-2xl font-bold text-gray-900">{value}</p>
            </div>
        </motion.div>
    );
};

export default StatsCard;
