import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { toast } from 'react-toastify';
import Button from '../components/Button';

const BookAppointment = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        patientName: '',
        doctorName: '',
        date: '',
        time: '',
        type: 'Consultation',
        status: 'Confirmed', // Default status
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/appointments', formData);
            toast.success('Appointment booked successfully!');
            navigate('/appointments');
        } catch (error) {
            toast.error('Failed to book appointment');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Book Appointment</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Patient Name</label>
                        <input
                            type="text"
                            name="patientName"
                            required
                            value={formData.patientName}
                            onChange={handleChange}
                            className="input-field"
                            placeholder="Enter patient name"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Doctor Name</label>
                        <select
                            name="doctorName"
                            required
                            value={formData.doctorName}
                            onChange={handleChange}
                            className="input-field"
                        >
                            <option value="">Select a Doctor</option>
                            <option value="Dr. Smith">Dr. Smith (Cardiologist)</option>
                            <option value="Dr. Johnson">Dr. Johnson (Dermatologist)</option>
                            <option value="Dr. Williams">Dr. Williams (Pediatrician)</option>
                            <option value="Dr. Brown">Dr. Brown (Neurologist)</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                            <input
                                type="date"
                                name="date"
                                required
                                value={formData.date}
                                onChange={handleChange}
                                className="input-field"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                            <input
                                type="time"
                                name="time"
                                required
                                value={formData.time}
                                onChange={handleChange}
                                className="input-field"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Appointment Type</label>
                        <select
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                            className="input-field"
                        >
                            <option value="Consultation">Consultation</option>
                            <option value="Checkup">Checkup</option>
                            <option value="Follow-up">Follow-up</option>
                            <option value="Emergency">Emergency</option>
                        </select>
                    </div>

                    <Button
                        type="submit"
                        variant="primary"
                        className="w-full py-3 text-lg"
                        disabled={loading}
                    >
                        {loading ? 'Booking...' : 'Confirm Appointment'}
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default BookAppointment;
