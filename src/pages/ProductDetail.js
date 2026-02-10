import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import './ProductDetail.css';

const ProductDetail = ({ onAddToCart }) => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="not-found">
        <h2>Product not found</h2>
        <Link to="/" className="back-link">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="product-detail">
      <div className="container">
        <Link to="/" className="back-link">← Back to Products</Link>
        
        <div className="product-detail-content">
          <div className="product-detail-image">
            <img src={product.image} alt={product.name} />
            <div className="product-detail-category">{product.category}</div>
          </div>

          <div className="product-detail-info">
            <h1 className="product-detail-name">{product.name}</h1>
            <div className="product-detail-price">${product.price}</div>
            
            <p className="product-detail-description">{product.description}</p>

            <div className="product-features">
              <h3>Features</h3>
              <ul>
                {product.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>

            <button 
              className="add-to-cart-btn-large"
              onClick={() => {
                onAddToCart(product);
                alert('Added to cart!');
              }}
            >
              Add to Cart
            </button>

            <div className="product-info-box">
              <div className="info-item">
                <strong>Category:</strong> {product.category}
              </div>
              <div className="info-item">
                <strong>Material:</strong> Premium Acetate
              </div>
              <div className="info-item">
                <strong>Warranty:</strong> 1 Year
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
