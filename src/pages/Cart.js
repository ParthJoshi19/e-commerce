import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Cart.css';

const Cart = ({ cartItems, onUpdateQuantity, onRemoveItem, onClearCart }) => {
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    setOrderConfirmed(true);
    if (onClearCart) {
      onClearCart();
    }
  };

  if (orderConfirmed) {
    const savedUser = localStorage.getItem('user');
    let userName = 'Guest';
    
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      if (userData.firstName && userData.lastName) {
        userName = `${userData.firstName} ${userData.lastName}`;
      } else if (userData.name) {
        userName = userData.name;
      }
    }

    return (
      <div className="cart-empty">
        <div className="container">
          <div className="order-confirmation">
            <div className="success-icon">✓</div>
            <h2>Order Confirmed!</h2>
            <p>Order for <strong>{userName}</strong> is confirmed and will arrive to you soon.</p>
            <Link to="/" className="continue-shopping-btn">Continue Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart-empty">
        <div className="container">
          <h2>Your Cart is Empty</h2>
          <p>Add some amazing eyewear to your cart!</p>
          <Link to="/" className="continue-shopping-btn">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="container">
        <h1 className="cart-title">Shopping Cart</h1>
        
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                
                <div className="cart-item-info">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-category">{item.category}</p>
                  <p className="cart-item-price">${item.price}</p>
                </div>

                <div className="cart-item-actions">
                  <div className="quantity-control">
                    <button 
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="quantity-btn"
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="quantity-btn"
                    >
                      +
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => onRemoveItem(item.id)}
                    className="remove-btn"
                  >
                    Remove
                  </button>
                </div>

                <div className="cart-item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2 className="summary-title">Order Summary</h2>
            
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            
            <div className="summary-row">
              <span>Shipping</span>
              <span>{total > 100 ? 'FREE' : '$10.00'}</span>
            </div>
            
            <div className="summary-row">
              <span>Tax</span>
              <span>${(total * 0.08).toFixed(2)}</span>
            </div>
            
            <div className="summary-divider"></div>
            
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>${(total + (total > 100 ? 0 : 10) + (total * 0.08)).toFixed(2)}</span>
            </div>

            <button className="checkout-btn" onClick={handleCheckout}>Proceed to Checkout</button>
            
            <Link to="/" className="continue-shopping-link">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
