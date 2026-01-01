import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const NotFound = () => {
    return (
        <div className="text-center py-5">
            <Helmet>
                <title>404 - Page Not Found | STOREAPP</title>
            </Helmet>
            <h1 className="display-1 fw-bold text-primary mb-4">404</h1>
            <h2 className="display-5 fw-bold text-light mb-4">Lost in Space?</h2>
            <p className="lead text-secondary mb-5">The page you're looking for doesn't exist or has been moved.</p>
            <Link to="/" className="btn btn-primary btn-lg px-5 py-3 rounded-pill fw-bold">
                Back to Safety
            </Link>
        </div>
    );
};

export default NotFound;
