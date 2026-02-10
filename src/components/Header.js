import React from 'react';
import { Link } from 'react-router-dom';
import { IoGlassesOutline } from 'react-icons/io5';
import './Header.css';
import { BiUser } from 'react-icons/bi';

const Header = ({ cartCount }) => {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <IoGlassesOutline className="logo-icon" />
          <span className="logo-text">OpticVision</span>
        </Link>
        
        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/cart" className="nav-link cart-link">
            Cart
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
          <Link to="/profile" className="nav-link"><BiUser className='text-white'/></Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
