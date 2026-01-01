import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Online, Offline } from 'react-detect-offline';
import { ProductProvider } from './context/ProductContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProductList from './components/ProductList';
import Home from './components/Home';
import ProductDetails from './components/ProductDetails';
import Cart from './components/Cart';
import About from './components/About';
import Contact from './components/Contact';
import NotFound from './components/NotFound';

function App() {
    return (
        <ProductProvider>
            <Router>
                <div className="d-flex flex-column min-vh-100">
                    <Navbar />

                    <div className="offline-badge">
                        <Offline>
                            <div className="alert alert-danger shadow-lg" role="alert">
                                <i className="bi bi-wifi-off me-2"></i>
                                You are offline! Please check your connection.
                            </div>
                        </Offline>
                    </div>

                    <main className="flex-grow-1 container py-4">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/products" element={<ProductList />} />
                            <Route path="/product/:id" element={<ProductDetails />} />
                            <Route path="/cart" element={<Cart />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </main>

                    <Footer />
                </div>
            </Router>
        </ProductProvider>
    );
}

export default App;
