import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <motion.div
            className="py-5  bg-opacity-5 rounded-5 px-4 px-md-5 my-4 shadow-sm backdrop-blur"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
        >
            <Helmet>
                <title>Our Story | FakeStore</title>
            </Helmet>

            <div className="row align-items-center g-5 mb-5">
                <div className="col-lg-6">
                    <h6 className="text-primary fw-bold text-uppercase mb-3 letter-spacing-2">Soft & Premium</h6>
                    <h1 className="display-4 fw-bold mb-4 text-white">Our Journey of Excellence</h1>
                    <p className="lead text-white-50 mb-4">We believe in a world where technology and aesthetics coexist in perfect harmony.</p>
                    <p className="text-white-50 mb-0">This platform was crafted with a focus on simplicity and serenity. Every pixel is designed to provide you with a peaceful and intuitive shopping experience, away from the digital noise.</p>
                </div>
                <div className="col-lg-6">
                    <div className="p-2 rounded-5 shadow-lg overflow-hidden border border-white">
                        <img src="https://media.istockphoto.com/id/1370633467/photo/man-shopping-for-clothes.jpg?s=612x612&w=0&k=20&c=erjo6etBjyGP4yu4BZjcrJxxWjcdPpEX2fUGd-UndvE=" className="img-fluid rounded-5" alt="Calm Shopping" style={{ filter: 'brightness(1.05) contrast(0.95)' }} />
                    </div>
                </div>
            </div>

            <div className="row g-4 mt-5">
                {[
                    { icon: 'bi-flower1', title: 'Pure Design', desc: 'Focusing on what truly matters to you.' },
                    { icon: 'bi-shield-check', title: 'Trusted Quality', desc: 'Curated products that stand the test of time.' },
                    { icon: 'bi-brightness-high', title: 'Clear Vision', desc: 'Transparency in every interaction we have.' },
                    { icon: 'bi-heart-fill', title: 'Caring Service', desc: 'Your satisfaction is our ultimate goal.' }
                ].map((item, idx) => (
                    <div className="col-md-6 col-lg-3" key={idx}>
                        <div className="card p-4 border-2 border-black h-100 text-center">
                            <div className="mx-auto mb-3 d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px', background: 'rgba(85, 81, 255, 0.08)', borderRadius: '20px' }}>
                                <i className={`bi ${item.icon} text-primary fs-3`}></i>
                            </div>
                            <h5 className="fw-bold mb-2 text-calm-dark">{item.title}</h5>
                            <p className="small mb-0">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    );
};

export default About;
