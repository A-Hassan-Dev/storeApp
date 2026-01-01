import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Swal from 'sweetalert2';
import { motion } from 'framer-motion';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        Swal.fire({
            title: 'Message Sent!',
            text: 'We will get back to you shortly.',
            icon: 'success',
            confirmButtonColor: '#5551FF',
            background: '#121721',
            color: '#fff'
        });
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <motion.div
            className="py-5"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
        >
            <Helmet>
                <title>Contact Us | FakeStore</title>
            </Helmet>

            <div className="text-center mb-5">
                <h1 className="display-4 fw-bold text-white mb-3">Let's Connect</h1>
                <p className="text-white-50 lead mx-auto" style={{ maxWidth: '600px' }}>
                    Have a question or just want to say hi? We're here for you.
                    Reach out and our team will get back to you within 24 hours.
                </p>
            </div>

            <div className="row g-5 mt-4">
                <div className="col-lg-7">
                    <div className="p-4 p-md-5 rounded-5  bg-opacity-5 border border-white border-opacity-10 shadow-lg backdrop-blur">
                        <h3 className="text-white fw-bold mb-4">Send us a message</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="row g-4">
                                <div className="col-md-6">
                                    <label className="form-label text-white-50 small fw-bold mb-2">FULL NAME</label>
                                    <input
                                        type="text"
                                        className="form-control search-bar p-3 bg-dark border-secondary text-white"
                                        placeholder="John Doe"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label text-white-50 small fw-bold mb-2">EMAIL ADDRESS</label>
                                    <input
                                        type="email"
                                        className="form-control search-bar p-3 bg-dark border-secondary text-white"
                                        placeholder="john@example.com"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                                <div className="col-12">
                                    <label className="form-label text-white-50 small fw-bold mb-2">YOUR MESSAGE</label>
                                    <textarea
                                        className="form-control search-bar p-3 bg-dark border-secondary text-white"
                                        rows="6"
                                        placeholder="How can we help you today?"
                                        required
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    ></textarea>
                                </div>
                                <div className="col-12 text-end">
                                    <button type="submit" className="btn btn-primary-custom px-5 py-3 fw-bold">
                                        Send Message <i className="bi bi-send ms-2"></i>
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="col-lg-5">
                    <div className="d-flex flex-column gap-4 h-100 font-outfit">
                        {/* Contact Info Cards */}
                        <div className="p-4 rounded-4  bg-opacity-5 border border-white border-opacity-10 d-flex align-items-center gap-3 backdrop-blur">
                            <div className="bg-primary bg-opacity-10 p-3 rounded-3">
                                <i className="bi bi-envelope-fill text-primary fs-4"></i>
                            </div>
                            <div>
                                <h5 className="text-white fw-bold mb-1">Email Support</h5>
                                <p className="text-white-50 mb-0">support@fakestore.com</p>
                                <p className="text-white-50 small">Fast response within 24h</p>
                            </div>
                        </div>

                        <div className="p-4 rounded-4  bg-opacity-5 border border-white border-opacity-10 d-flex align-items-center gap-3 backdrop-blur">
                            <div className="bg-success bg-opacity-10 p-3 rounded-3">
                                <i className="bi bi-telephone-fill text-success fs-4"></i>
                            </div>
                            <div>
                                <h5 className="text-white fw-bold mb-1">Call Us</h5>
                                <p className="text-white-50 mb-0">+1 (555) 000-FAKE</p>
                                <p className="text-white-50 small">Mon-Fri from 8am to 5pm</p>
                            </div>
                        </div>

                        <div className="p-4 rounded-4  bg-opacity-5 border border-white border-opacity-10 d-flex align-items-center gap-3 backdrop-blur">
                            <div className="bg-info bg-opacity-10 p-3 rounded-3">
                                <i className="bi bi-geo-alt-fill text-info fs-4"></i>
                            </div>
                            <div>
                                <h5 className="text-white fw-bold mb-1">Office Location</h5>
                                <p className="text-white-50 mb-0">123 E-Commerce Way</p>
                                <p className="text-white-50 small">Digital City, WEB 2026</p>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="mt-auto p-4 rounded-4 bg-primary bg-opacity-10 border border-primary border-opacity-20">
                            <h5 className="text-white fw-bold mb-3">Follow Us</h5>
                            <div className="d-flex gap-3">
                                {['facebook', 'twitter', 'instagram', 'linkedin'].map(social => (
                                    <a href="#" key={social} className="btn btn-outline-light border-0  bg-opacity-10 rounded-circle p-2 flex-center" style={{ width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <i className={`bi bi-${social} fs-5`}></i>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Contact;
