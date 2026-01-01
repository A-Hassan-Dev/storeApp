import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useProducts } from '../context/ProductContext';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity } = useProducts();

    const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

    const handleCheckout = () => {
        Swal.fire({
            title: 'Checkout Coming Soon!',
            text: 'We are currently polishing our payment system. Stay tuned!',
            icon: 'info',
            confirmButtonColor: '#5551FF',
            background: '#121721',
            color: '#fff'
        });
    };

    return (
        <motion.div
            className="container py-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <Helmet>
                <title>Shopping Cart | FakeStore</title>
            </Helmet>

            <div className="d-flex align-items-center mb-5">
                <Link to="/" className="btn btn-outline-light border-0 me-3">
                    <i className="bi bi-arrow-left fs-4"></i>
                </Link>
                <h1 className="fw-bold mb-0 text-light">Your Shopping Cart</h1>
            </div>

            {cart.length === 0 ? (
                <div className="text-center py-5">
                    <div className="mb-4">
                        <i className="bi bi-cart-x text-muted" style={{ fontSize: '5rem' }}></i>
                    </div>
                    <h2 className="text-white-50 mb-4">Your cart is empty</h2>
                    <Link to="/" className="btn btn-primary-custom px-5 py-3">
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <div className="row g-5">
                    <div className="col-lg-8">
                        {cart.map((item) => (
                            <div key={item.id} className="card product-card mb-3 p-3 text-transform-none">
                                <div className="row align-items-center g-3">
                                    <div className="col-4 col-sm-3 col-md-2">
                                        <div className="bg-white rounded-3 p-2 text-center">
                                            <img src={item.image} alt={item.title} className="img-fluid" style={{ maxHeight: '80px' }} />
                                        </div>
                                    </div>
                                    <div className="col-8 col-sm-9 col-md-5">
                                        <h6 className="text-white-50 mb-1 x-small">{item.category}</h6>
                                        <h5 className="text-light text-truncate mb-0">{item.title}</h5>
                                        <p className="primary-text fw-bold mb-0">${item.price}</p>
                                    </div>
                                    <div className="col-6 col-md-3">
                                        <div className="d-flex align-items-center justify-content-center border border-secondary border-opacity-25 rounded-pill px-2 py-1">
                                            <button
                                                onClick={() => updateQuantity(item.id, -1)}
                                                className="btn btn-link text-light p-0"
                                            >
                                                <i className="bi bi-dash"></i>
                                            </button>
                                            <span className="mx-3 text-light fw-bold">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, 1)}
                                                className="btn btn-link text-light p-0"
                                            >
                                                <i className="bi bi-plus"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="col-6 col-md-2 text-end">
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="btn btn-outline-danger border-0"
                                        >
                                            <i className="bi bi-trash-fill"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="col-lg-4">
                        <div className="card product-card p-4 border-0 shadow-lg sticky-top" style={{ top: '100px' }}>
                            <h4 className="text-light mb-4 fw-bold">Order Summary</h4>
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-white-50">Subtotal</span>
                                <span className="text-light">${totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-white-50">Shipping</span>
                                <span className="text-success fw-bold">FREE</span>
                            </div>
                            <hr className="border-secondary opacity-25 my-4" />
                            <div className="d-flex justify-content-between mb-4">
                                <span className="text-light fw-bold fs-5">Total</span>
                                <span className="primary-text fw-bold fs-4">${totalPrice.toFixed(2)}</span>
                            </div>
                            <button onClick={handleCheckout} className="btn btn-primary-custom w-100 py-3 fw-bold">
                                Proceed to Checkout
                            </button>
                            <div className="mt-4 text-center">
                                <img src="https://help.zazzle.com/hc/article_attachments/360010513393/Logos-01.png" alt="Payment Methods" className="img-fluid opacity-50" style={{ maxHeight: '20px', filter: 'grayscale(1) invert(1)' }} />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </motion.div>
    );
};

export default Cart;
