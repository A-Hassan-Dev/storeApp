import React from 'react';
import { Link } from 'react-router-dom';
const Footer = () => {
    return (
        <footer className="bg-dark text-light py-5 mt-auto border-top border-secondary">
            <div className="container">
                <div className="row">
                    <div className="col-md-4 mb-4 mb-md-0">
                        <h5 className="text-primary fw-bold mb-3">STOREAPP</h5>
                        <p className="text-secondary">Providing quality products from the Fake Store API. Experience premium shopping with our React-powered platform.</p>
                    </div>
                    <div className="col-md-4 mb-4 mb-md-0 d-flex flex-column align-items-md-center">
                        <h5 className="fw-bold mb-3">Quick Links</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2"><Link to="/" className="text-secondary text-decoration-none hover-white">Home</Link></li>
                            <li className="mb-2"><Link to="/about" className="text-secondary text-decoration-none hover-white">About Us</Link></li>
                            <li className="mb-2"><Link to="/contact" className="text-secondary text-decoration-none hover-white">Contact</Link></li>
                        </ul>
                    </div>
                    <div className="col-md-4">
                        <h5 className="fw-bold mb-3">Contact Info</h5>
                        <p className="text-secondary mb-1"><i className="bi bi-geo-alt me-2"></i> 123 Tech Street, Digital City</p>
                        <p className="text-secondary mb-1"><i className="bi bi-envelope me-2"></i> support@storeapp.com</p>
                    </div>
                </div>
                <hr className="my-4 border-secondary opacity-25" />
                <div className="text-center text-secondary">
                    <small>&copy; {new Date().getFullYear()} Ahmed Hassan. All rights reserved.</small>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
