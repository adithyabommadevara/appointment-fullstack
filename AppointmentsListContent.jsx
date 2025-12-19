import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import AppointmentCard from './AppointmentCard';
import { toast } from 'react-toastify';
import { FaSpinner } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Button from './Button';

const AppointmentsListContent = ({ filter = 'all' }) => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchAppointments = async () => {
        try {
            const response = await api.get('/appointments');
            setAppointments(response.data);
        } catch (error) {
            toast.error('Failed to fetch appointments');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to cancel this appointment?')) {
            try {
                await api.delete(`/appointments/${id}`);
                setAppointments(appointments.filter((app) => app.id !== id));
                toast.success('Appointment cancelled successfully');
            } catch (error) {
                toast.error('Failed to cancel appointment');
            }
        }
    };

    const now = new Date();

    let upcomingAppointments = appointments.filter(app => {
        const appDate = new Date(`${app.date}T${app.time}`);
        return appDate >= now;
    }).sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`));

    let pastAppointments = appointments.filter(app => {
        const appDate = new Date(`${app.date}T${app.time}`);
        return appDate < now;
    }).sort((a, b) => new Date(`${b.date}T${b.time}`) - new Date(`${a.date}T${a.time}`));

    // Apply filters based on the 'filter' prop
    if (filter === 'upcoming') {
        pastAppointments = [];
    } else if (filter === 'past') {
        upcomingAppointments = [];
    }
    // For 'reschedule' or 'cancel' filters, we might want to show upcoming appointments but maybe highlight them or change the UI slightly.
    // For now, let's treat 'reschedule' and 'cancel' as showing upcoming appointments (since those are the ones you can act on).
    if (filter === 'reschedule' || filter === 'cancel') {
        pastAppointments = [];
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <FaSpinner className="animate-spin text-primary text-4xl" />
            </div>
        );
    }

    return (
        <div className="space-y-12">
            {(filter === 'all' || filter === 'upcoming' || filter === 'reschedule' || filter === 'cancel') && (
                <section>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                        {filter === 'reschedule' ? 'Select Appointment to Reschedule' :
                            filter === 'cancel' ? 'Select Appointment to Cancel' :
                                'Upcoming Appointments'}
                    </h2>
                    {upcomingAppointments.length === 0 ? (
                        <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
                            <p className="text-gray-500 text-lg mb-4">No upcoming appointments found.</p>
                            <Link to="/book">
                                <Button variant="primary">Book an Appointment</Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {upcomingAppointments.map((appointment) => (
                                <AppointmentCard
                                    key={appointment.id}
                                    appointment={appointment}
                                    onDelete={handleDelete}
                                    isPast={false}
                                />
                            ))}
                        </div>
                    )}
                </section>
            )}

            {(filter === 'all' || filter === 'past') && pastAppointments.length > 0 && (
                <section>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 opacity-75">Past Visits</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-75 hover:opacity-100 transition-opacity duration-300">
                        {pastAppointments.map((appointment) => (
                            <AppointmentCard
                                key={appointment.id}
                                appointment={appointment}
                                onDelete={handleDelete}
                                isPast={true}
                            />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default AppointmentsListContent;
