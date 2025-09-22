import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, incrementQuantity, decrementQuantity } from './redux/cartSlice';
import { Link } from 'react-router-dom';
import './ShoppingCartPage.css'; // We'll create this file next

function ShoppingCartPage() {
  const cartItems = useSelector(state => state.cart.items);
  const totalItems = useSelector(state => state.cart.totalItems);
  const dispatch = useDispatch();

  const handleIncrease = (item) => {
    dispatch(incrementQuantity(item));
  };

  const handleDecrease = (item) => {
    dispatch(decrementQuantity(item));
  };

  const handleDelete = (item) => {
    dispatch(removeItem(item));
  };

  const calculateTotalCost = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  return (
    <div className="shopping-cart-page">
      <h1>Shopping Cart</h1>
      <p>Total Items in Cart: {totalItems}</p>
      <p>Total Cost: ${calculateTotalCost()}</p>

      <div className="cart-items-container">
        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cartItems.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-thumbnail" />
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p>Unit Price: ${item.price.toFixed(2)}</p>
                <div className="item-controls">
                  <button onClick={() => handleDecrease(item)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleIncrease(item)}>+</button>
                </div>
                <button onClick={() => handleDelete(item)} className="delete-button">Delete</button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="cart-actions">
        <button onClick={() => alert('Coming Soon!')} className="checkout-button">Checkout</button>
        <Link to="/products">
          <button className="continue-shopping-button">Continue Shopping</button>
        </Link>
      </div>
    </div>
  );
}

export default ShoppingCartPage;