import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

const Navbar = () => {
    const { searchTerm, setSearchTerm, cart } = useProducts();

    return (
        <nav className="navbar navbar-expand-lg navbar-dark glass-nav sticky-top py-3">
            <div className="container">
                <Link className="navbar-brand d-flex align-items-center fw-bold fs-4" to="/">
                    <div className="logo-icon">
                        <i className="bi bi-box-seam-fill text-white fs-5"></i>
                    </div>
                    FakeStore
                </Link>
                <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <NavLink className="nav-link px-3  small " to="/">Home</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link px-3  small " to="/products">Products</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link px-3  small " to="/about">About</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link px-3  small " to="/contact">Contact</NavLink>
                        </li>
                    </ul>
                    <div className="d-flex align-items-center gap-3">
                        <div className="position-relative d-none d-lg-block">
                            <input
                                type="text"
                                className="search-bar"
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <i className="bi bi-search position-absolute end-0 top-50 translate-middle-y me-3 text-muted"></i>
                        </div>
                        <Link to="/cart" className="text-light fs-5 position-relative">
                            <i className="bi bi-cart3"></i>
                            {cart.length > 0 && (
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary" style={{ fontSize: '0.6rem' }}>
                                    {cart.reduce((total, item) => total + item.quantity, 0)}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
