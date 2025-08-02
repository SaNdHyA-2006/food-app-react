import React, { useState } from 'react';
import './HomePage.css';

import { useNavigate } from 'react-router-dom';

const items = [
  { name: 'Burger', price: 150 },
  { name: 'Pizza', price: 200 },
  { name: 'Pasta', price: 180 },
  { name: 'Salad', price: 120 },
];

function Home() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const goToCart = () => {
    localStorage.setItem('cartItems', JSON.stringify(cart));
    navigate('/cart');
  };

  return (
    <div className="home-container">
      <h2>Home</h2>
      <p>user@example.com</p>
      <h3>Food Items</h3>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            🍽️ {item.name} - ₹{item.price}
            <button onClick={() => addToCart(item)}>Add</button>
          </li>
        ))}
      </ul>
      <button onClick={goToCart}>Go to Cart</button>
    </div>
  );
}

export default Home;
