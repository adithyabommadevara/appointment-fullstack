import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { toast } from 'react-toastify';
import Button from '../components/Button';
import { FaSpinner } from 'react-icons/fa';

const EditAppointment = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        patientName: '',
        doctorName: '',
        date: '',
        time: '',
        type: '',
        status: '',
    });
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const fetchAppointment = async () => {
            try {
                const response = await api.get(`/appointments/${id}`);
                setFormData(response.data);
            } catch (error) {
                toast.error('Failed to fetch appointment details');
                navigate('/appointments');
            } finally {
                setLoading(false);
            }
        };
        fetchAppointment();
    }, [id, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.put(`/appointments/${id}`, formData);
            toast.success('Appointment updated successfully!');
            navigate('/appointments');
        } catch (error) {
            toast.error('Failed to update appointment');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <FaSpinner className="animate-spin text-primary text-4xl" />
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Edit Appointment</h2>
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

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="input-field"
                        >
                            <option value="Confirmed">Confirmed</option>
                            <option value="Pending">Pending</option>
                            <option value="Cancelled">Cancelled</option>
                        </select>
                    </div>

                    <div className="flex gap-4">
                        <Button
                            type="button"
                            variant="secondary"
                            className="w-full py-3 text-lg"
                            onClick={() => navigate('/appointments')}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            className="w-full py-3 text-lg"
                            disabled={submitting}
                        >
                            {submitting ? 'Updating...' : 'Save Changes'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditAppointment;
