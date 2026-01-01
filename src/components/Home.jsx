import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useProducts } from '../context/ProductContext';
import { PulseLoader } from 'react-spinners';

const Home = () => {
    const { products, loading } = useProducts();

    const scrollToProducts = () => {
        const productSection = document.getElementById('featured-products');
        if (productSection) {
            productSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const featuredProducts = products.slice(0, 3);

    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero-section text-light mb-5 d-flex align-items-center" style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '85vh',
                borderRadius: '30px',
                margin: '1rem 0'
            }}>
                <div className="container px-5">
                    <motion.div
                        className="col-lg-7"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                    >
                        <span className="badge bg-primary px-3 py-2 rounded-pill mb-3">EXCLUSIVE COLLECTION</span>
                        <h1 className="display-1 fw-bold mb-4 text-white">Experience Fine <br />Retail Therapy</h1>
                        <p className="lead mb-5 text-white-50 fs-4">Discover the perfect blend of modern technology and timeless elegance in our curated collections.</p>
                        <div className="d-flex gap-3">
                            <button onClick={scrollToProducts} className="btn btn-primary-custom px-5 py-3 fs-5 shadow-lg">Shop Now <i className="bi bi-arrow-down-short ms-2"></i></button>
                            <Link to="/about" className="btn btn-outline-light px-5 py-3 fs-5 border-2">Our Story</Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Featured Categories/Benefits */}
            <section className="py-5">
                <div className="row g-4 text-center">
                    <div className="col-md-4">
                        <div className="p-4 rounded-4 bg-opacity-5 border border-white border-opacity-10 h-100 backdrop-blur" style={{ background: 'rgba(255, 255, 255, 0.03)' }}>
                            <i className="bi bi-truck fs-1 primary-text mb-3"></i>
                            <h4 className="text-white">Free Delivery</h4>
                            <p className="text-white-50">On all premium orders</p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="p-4 rounded-4 bg-opacity-5 border border-white border-opacity-10 h-100 backdrop-blur" style={{ background: 'rgba(255, 255, 255, 0.03)' }}>
                            <i className="bi bi-shield-check fs-1 primary-text mb-3"></i>
                            <h4 className="text-white">Authentic Only</h4>
                            <p className="text-white-50">Verified quality from top brands</p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="p-4 rounded-4 bg-opacity-5 border border-white border-opacity-10 h-100 backdrop-blur" style={{ background: 'rgba(255, 255, 255, 0.03)' }}>
                            <i className="bi bi-arrow-repeat fs-1 primary-text mb-3"></i>
                            <h4 className="text-white">Easy Exchange</h4>
                            <p className="text-white-50">Hassle-free 30-day returns</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Products Section */}
            <section id="featured-products" className="py-5 mt-5">
                <div className="d-flex justify-content-between align-items-end mb-5">
                    <div>
                        <h2 className="display-5 fw-bold text-white mb-2">Featured Products</h2>
                        <p className="text-white-50 mb-0">Our most popular items this week.</p>
                    </div>
                    <Link to="/products" className="btn btn-link text-primary text-decoration-none fw-bold">
                        View All Products <i className="bi bi-arrow-right ms-2"></i>
                    </Link>
                </div>

                {loading ? (
                    <div className="text-center py-5">
                        <PulseLoader color="#5551FF" size={15} />
                    </div>
                ) : (
                    <div className="row g-4">
                        {featuredProducts.map((product) => (
                            <div className="col-lg-4" key={product.id}>
                                <div className="card product-card h-100 border-0 shadow-sm overflow-hidden">
                                    <div className="card-img-container bg-white p-4" style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <img src={product.image} alt={product.title} className="img-fluid" style={{ maxHeight: '200px' }} />
                                    </div>
                                    <div className="card-body p-4 text-center">
                                        <span className="text-primary x-small fw-bold text-uppercase mb-2 d-xl-block">{product.category}</span>
                                        <h5 className="text-white text-truncate mb-3">{product.title}</h5>
                                        <p className="primary-text fw-bold fs-4 mb-4">${product.price}</p>
                                        <Link to={`/product/${product.id}`} className="btn btn-outline-primary border-2 w-100 py-2">View Details</Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Home;
