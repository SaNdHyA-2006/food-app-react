import React, { useEffect, useState } from 'react';
import './CartPage.css';

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('cartItems')) || [];
    setCartItems(items);
  }, []);

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const placeOrder = async () => {
    // Show alert
    alert(`Your total amount is ₹${total}`);

    // Ask for email via prompt
    const email = prompt('Please enter your email to confirm the order:', 'user@example.com');

    if (!email) {
      alert('Email is required to place the order.');
      return;
    }

    // Ask for confirmation
    const isConfirmed = confirm('Do you really want to place the order?');

    if (!isConfirmed) {
      alert('Order canceled.');
      return;
    }

    // Send to backend
    try {
      const response = await fetch('http://localhost:5000/api/place-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: email,
          items: cartItems
        })
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message || 'Order placed successfully!');
        localStorage.removeItem('cartItems');
        setCartItems([]);
      } else {
        alert('Order failed: ' + data.error);
      }
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  return (
    <div className="cart-container">
      <h2>Cart</h2>
      <ul>
        {cartItems.map((item, index) => (
          <li key={index}>
            🍔 {item.name} - ₹{item.price}
          </li>
        ))}
      </ul>
      <h3>Total: ₹{total}</h3>
      <button onClick={placeOrder} disabled={cartItems.length === 0}>
        Place Order
      </button>
    </div>
  );
}

export default Cart;
