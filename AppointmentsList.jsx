import React from 'react';
import AppointmentsListContent from '../components/AppointmentsListContent';

const AppointmentsList = () => {
    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">My Appointments</h2>
            <AppointmentsListContent />
        </div>
    );
};

export default AppointmentsList;
