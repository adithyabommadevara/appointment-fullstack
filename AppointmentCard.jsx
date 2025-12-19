import React, { useState, useEffect } from 'react';
import { FaUser, FaClock, FaCalendarAlt, FaStethoscope, FaEdit, FaTrash } from 'react-icons/fa';
import Button from './Button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const AppointmentCard = ({ appointment, onDelete, isPast }) => {
    const { id, patientName, doctorName, date, time, type, status } = appointment;
    const [timeLeft, setTimeLeft] = useState('');
    const [progress, setProgress] = useState(0);

    const statusColors = {
        Confirmed: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        Pending: 'bg-amber-100 text-amber-800 border-amber-200',
        Cancelled: 'bg-red-100 text-red-800 border-red-200',
    };

    useEffect(() => {
        if (isPast || status === 'Cancelled') {
            setProgress(100);
            return;
        }

        const calculateTimeLeft = () => {
            const appointmentDate = new Date(`${date}T${time}`);
            const now = new Date();
            const difference = appointmentDate - now;

            if (difference > 0) {
                const days = Math.floor(difference / (1000 * 60 * 60 * 24));
                const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
                const minutes = Math.floor((difference / 1000 / 60) % 60);

                let timeString = '';
                if (days > 0) timeString += `${days}d `;
                if (hours > 0) timeString += `${hours}h `;
                timeString += `${minutes}m`;

                setTimeLeft(timeString);

                // Calculate progress (assuming booked 7 days in advance as 0%, or just visual effect)
                // For better UX, let's make it relative to 24 hours before
                const totalDuration = 24 * 60 * 60 * 1000; // 24 hours
                const elapsed = totalDuration - difference;
                const progressVal = Math.min(100, Math.max(0, (elapsed / totalDuration) * 100));
                setProgress(progressVal);
            } else {
                setTimeLeft('Now');
                setProgress(100);
            }
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 60000); // Update every minute

        return () => clearInterval(timer);
    }, [date, time, isPast, status]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -5 }}
            className={`glass-card p-6 border border-white/50 hover:shadow-xl transition-all duration-300 relative overflow-hidden ${isPast ? 'bg-gray-50' : ''}`}
        >
            {/* Green Light Indicator for Past/Finished Appointments */}
            {isPast && status !== 'Cancelled' && (
                <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                    <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-green-500 rotate-45"></div>
                    <div className="absolute top-2 right-2 text-white text-xs font-bold transform rotate-45">DONE</div>
                </div>
            )}

            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        <FaUser className="text-primary" /> {patientName}
                    </h3>
                    <p className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                        <FaStethoscope className="text-secondary" /> {doctorName}
                    </p>
                </div>
                {!isPast && (
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statusColors[status] || 'bg-gray-100 text-gray-800'}`}>
                        {status}
                    </span>
                )}
            </div>

            <div className="space-y-3 mb-6 bg-gray-50/50 p-4 rounded-xl">
                <div className="flex items-center text-gray-600 text-sm">
                    <FaCalendarAlt className="w-4 h-4 mr-3 text-primary/60" />
                    <span className="font-medium">{date}</span>
                </div>
                <div className="flex items-center text-gray-600 text-sm">
                    <FaClock className="w-4 h-4 mr-3 text-primary/60" />
                    <span className="font-medium">{time}</span>
                </div>
                <div className="flex items-center text-gray-600 text-sm">
                    <span className="w-4 h-4 mr-3 flex items-center justify-center text-xs font-bold text-primary/60">T</span>
                    <span className="font-medium">{type}</span>
                </div>

                {/* Status Timer and Bar */}
                {!isPast && status !== 'Cancelled' && (
                    <div className="mt-4 pt-3 border-t border-gray-200">
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-xs font-semibold text-gray-500">Time until visit</span>
                            <span className="text-xs font-bold text-green-600">{timeLeft}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                                className="bg-green-500 h-2 rounded-full transition-all duration-1000"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                    </div>
                )}
            </div>

            <div className="flex gap-3 mt-auto">
                {!isPast && (
                    <>
                        <Link to={`/edit/${id}`} className="flex-1">
                            <Button variant="secondary" className="w-full flex items-center justify-center gap-2 text-sm py-2">
                                <FaEdit /> Reschedule
                            </Button>
                        </Link>
                        <Button
                            variant="danger"
                            onClick={() => onDelete(id)}
                            className="flex-1 flex items-center justify-center gap-2 text-sm py-2"
                        >
                            <FaTrash /> Cancel
                        </Button>
                    </>
                )}
                {isPast && (
                    <Button variant="secondary" className="w-full flex items-center justify-center gap-2 text-sm py-2 opacity-50 cursor-not-allowed">
                        <FaEdit /> Completed
                    </Button>
                )}
            </div>
        </motion.div>
    );
};

export default AppointmentCard;
