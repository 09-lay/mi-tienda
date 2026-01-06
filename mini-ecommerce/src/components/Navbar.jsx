// components/Navbar.jsx
import React from 'react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = ({ navigate }) => { 
  const { cart } = useCart();
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <a href="#" onClick={(e) => { e.preventDefault(); navigate('home'); }} className="navbar-logo">Mini-Shop</a>
        <div className="navbar-links">
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('home'); }}>Inicio</a>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('frameworks'); }}>Frameworks</a>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('metodologias'); }}>Metodologías</a>
          
          {/* Apartado de Reels */}
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('reels'); }}>Reels</a>
          
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('cart'); }} className="cart-link">
            Carrito ({cartItemCount})
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;