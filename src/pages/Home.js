import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { FaTruck, FaUndo, FaStar, FaShieldAlt } from 'react-icons/fa';
import './Home.css';
import { useNavigate } from 'react-router-dom';
const Home = ({ onAddToCart }) => {
  const [filter, setFilter] = useState('All');

  const navigate = useNavigate();

  useEffect(() => {
    const user=localStorage.getItem('user');
    console.log(user);
    if(!user){
      navigate('/login');
    }
    else{
      navigate('/');
    }
  },[]);
  const categories = ['All', ...new Set(products.map(p => p.category))];
  
  const filteredProducts = filter === 'All' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <div className="home">
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Discover Your Perfect Look</h1>
            <p>Premium eyewear designed for style, comfort, and clarity. Explore our exclusive collection.</p>
            <button className="hero-button" onClick={() => document.getElementById('products').scrollIntoView({ behavior: 'smooth' })}>
              Shop Now
            </button>
          </div>
          <div className="hero-image">
            <img 
              src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&h=600&fit=crop" 
              alt="Premium Eyewear Collection"
            />
          </div>
        </div>
      </section>

      <section id="products" className="products-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Collection</h2>
            
            <div className="filter-buttons">
              {categories.map(category => (
                <button
                  key={category}
                  className={`filter-btn ${filter === category ? 'active' : ''}`}
                  onClick={() => setFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <FaTruck className="feature-icon" />
              <h3>Free Shipping</h3>
              <p>On orders over $100</p>
            </div>
            <div className="feature-card">
              <FaUndo className="feature-icon" />
              <h3>Easy Returns</h3>
              <p>30-day return policy</p>
            </div>
            <div className="feature-card">
              <FaStar className="feature-icon" />
              <h3>Premium Quality</h3>
              <p>Handcrafted excellence</p>
            </div>
            <div className="feature-card">
              <FaShieldAlt className="feature-icon" />
              <h3>Warranty</h3>
              <p>1-year guarantee</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
