import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useProducts } from '../context/ProductContext';
import axios from 'axios';
import Swal from 'sweetalert2';
import { PulseLoader } from 'react-spinners';
import { motion } from 'framer-motion';

const ProductDetails = () => {
    const { id } = useParams();
    const { addToCart } = useProducts();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
                setProduct(response.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        addToCart(product);
        Swal.fire({
            title: 'Success!',
            text: `${product.title} added to cart`,
            icon: 'success',
            confirmButtonColor: '#5551FF',
            background: '#121721',
            color: '#fff'
        });
    };

    if (loading) return (
        <div className="spinner-container">
            <PulseLoader color="#5551FF" size={15} />
        </div>
    );
    if (!product) return <div className="text-center my-5 text-light">Product not found</div>;

    return (
        <motion.div
            className="container py-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
        >
            <Helmet>
                <title>{product.title} | FakeStore</title>
                <meta name="description" content={product.description} />
            </Helmet>

            <div className="d-flex align-items-center mb-5">
                <Link to="/" className="btn btn-outline-light border-0 me-3">
                    <i className="bi bi-arrow-left fs-4"></i>
                </Link>
                <h4 className="fw-bold mb-0 text-light">Product Details</h4>
            </div>

            <div className="row g-5">
                <div className="col-lg-6">
                    <div className="details-image-container shadow-lg">
                        <img src={product.image} alt={product.title} className="img-fluid" style={{ maxHeight: '400px' }} />
                    </div>
                </div>
                <div className="col-lg-6">
                    <span className="text-primary text-uppercase small fw-bold mb-3 d-block">{product.category}</span>
                    <h1 className="display-5 fw-bold text-light mb-4">{product.title}</h1>

                    <div className="mb-4">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <i key={i} className={`bi bi-star-fill ${i < Math.floor(product.rating?.rate || 0) ? 'text-warning' : 'text-secondary opacity-25'} me-1`}></i>
                        ))}
                        <span className="ms-2 text-white-50 small">({product.rating?.count} Reviews)</span>
                    </div>

                    <p className="lead text-white-50 mb-5" style={{ fontSize: '1rem', lineHeight: '1.8' }}>{product.description}</p>

                    <div className="d-flex align-items-center justify-content-between mb-5">
                        <h2 className="display-6 fw-bold text-light mb-0">${product.price}</h2>
                        <button onClick={handleAddToCart} className="btn btn-primary-custom btn-lg px-5">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductDetails;
