import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaUserMd, FaStar, FaStethoscope } from 'react-icons/fa';
import Button from '../components/Button';

const TopProfessionals = () => {
    const doctors = [
        {
            name: "Dr. Smith",
            specialty: "Cardiologist",
            experience: "15+ Years",
            rating: 4.9,
            image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300",
            imagePosition: "center"
        },
        {
            name: "Dr. Johnson",
            specialty: "Dermatologist",
            experience: "10+ Years",
            rating: 4.8,
            image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300",
            imagePosition: "center"
        },
        {
            name: "Dr. Williams",
            specialty: "Pediatrician",
            experience: "12+ Years",
            rating: 4.9,
            image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300&h=300",
            imagePosition: "top"
        },
        {
            name: "Dr. Brown",
            specialty: "Neurologist",
            experience: "20+ Years",
            rating: 5.0,
            image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300",
            imagePosition: "top"
        }
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-16"
        >
            <section className="text-center space-y-6 py-12">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto text-amber-600 mb-6"
                >
                    <FaUserMd size={40} />
                </motion.div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                    Meet Our <span className="text-amber-600">Specialists</span>
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    World-class care from highly qualified and experienced medical professionals.
                </p>
            </section>

            <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {doctors.map((doctor, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-card overflow-hidden group hover:shadow-2xl transition-all duration-300"
                    >
                        <div className="relative h-64 overflow-hidden">
                            <img
                                src={doctor.image}
                                alt={doctor.name}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                style={{ objectPosition: doctor.imagePosition }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                <Link to="/book" className="w-full">
                                    <Button variant="primary" className="w-full bg-amber-500 hover:bg-amber-600 border-none">
                                        Book Appointment
                                    </Button>
                                </Link>
                            </div>
                        </div>
                        <div className="p-6 space-y-3">
                            <div className="flex justify-between items-start">
                                <h3 className="text-xl font-bold text-gray-900">{doctor.name}</h3>
                                <div className="flex items-center text-amber-500 text-sm font-bold">
                                    <FaStar className="mr-1" /> {doctor.rating}
                                </div>
                            </div>
                            <p className="text-amber-600 font-medium flex items-center">
                                <FaStethoscope className="mr-2" /> {doctor.specialty}
                            </p>
                            <p className="text-gray-500 text-sm">
                                Experience: {doctor.experience}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </section>
        </motion.div>
    );
};

export default TopProfessionals;
