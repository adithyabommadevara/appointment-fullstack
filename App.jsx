import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import BookAppointment from './pages/BookAppointment';
import AppointmentsList from './pages/AppointmentsList';
import EditAppointment from './pages/EditAppointment';
import EasyBooking from './pages/EasyBooking';
import ManageSchedule from './pages/ManageSchedule';
import TopProfessionals from './pages/TopProfessionals';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book" element={<BookAppointment />} />
          <Route path="/appointments" element={<AppointmentsList />} />
          <Route path="/edit/:id" element={<EditAppointment />} />
          <Route path="/easy-booking" element={<EasyBooking />} />
          <Route path="/manage-schedule" element={<ManageSchedule />} />
          <Route path="/top-professionals" element={<TopProfessionals />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
