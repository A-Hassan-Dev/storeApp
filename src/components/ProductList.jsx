import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useProducts } from '../context/ProductContext';
import { PulseLoader } from 'react-spinners';
import { motion } from 'framer-motion';

const ProductList = () => {
    const {
        products,
        categories,
        selectedCategory,
        setSelectedCategory,
        searchTerm,
        addToCart,
        loading,
        error
    } = useProducts();

    if (loading) return (
        <div className="spinner-container">
            <PulseLoader color="#5551FF" size={15} />
        </div>
    );
    if (error) return <div className="text-center text-danger my-5">{error}</div>;

    const filteredProducts = products.filter(product => {
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
        const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="py-4">
            <Helmet>
                <title>Store | FakeStore</title>
                <meta name="description" content="Browse our wide selection of premium products at FakeStore." />
            </Helmet>

            <div className="d-flex flex-wrap justify-content-between align-items-center mb-5 gap-3 border-bottom border-white border-opacity-10 pb-4">
                <div>
                    <h2 className="fw-bold mb-0 text-white display-6">Our Collection</h2>
                    <p className="text-white-50 mb-0">Browse through our curated catalog.</p>
                </div>
                <div className="d-flex flex-wrap gap-2">
                    <button
                        className={`category-filter ${selectedCategory === 'all' ? 'active' : ''}`}
                        onClick={() => setSelectedCategory('all')}
                    >
                        All
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={`category-filter ${selectedCategory === cat ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="row g-4">
                {filteredProducts.map((product) => (
                    <motion.div
                        className="col-12 col-sm-6 col-lg-4 col-xl-4"
                        key={product.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4 }}
                    >
                        <div className="card product-card shadow-sm h-100 ">
                            <div className="card-img-container bordering">
                                <img src={product.image} className="img-fluid" alt={product.title} style={{ maxHeight: '150px' }} />
                            </div>
                            <div className="card-body p-4 d-flex flex-column">
                                <h6 className="text-white-50 text-uppercase x-small fw-bold mb-2">{product.category}</h6>
                                <h5 className="card-title text-white text-truncate mb-3 fs-6 fw-bold">{product.title}</h5>
                                <div className="mt-auto d-flex justify-content-between align-items-center">
                                    <p className="primary-text fw-bold mb-0 fs-5">${product.price}</p>
                                    <div className="d-flex gap-2">
                                        <Link to={`/product/${product.id}`} className="btn btn-outline-light border-0 py-2 px-3">
                                            <i className="bi bi-eye"></i>
                                        </Link>
                                        <button onClick={() => addToCart(product)} className="btn btn-primary-custom py-2 px-3">
                                            <i className="bi bi-cart-plus"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
                {filteredProducts.length === 0 && (
                    <div className="col-12 text-center py-5">
                        <h4 className="text-white-50">No products found matching your criteria.</h4>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductList;
