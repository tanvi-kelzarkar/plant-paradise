import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import './Header.css';

function Header() {
  const totalItems = useSelector(state => state.cart.totalItems);

  return (
    <header className="main-header">
      <nav>
        <Link to="/" className="site-title">
          Verdant Ventures
        </Link>
        <div className="nav-links">
          <Link to="/products">Shop</Link>
          <Link to="/cart">
            <FaShoppingCart className="cart-icon" />
            <span className="cart-count">{totalItems}</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Header;