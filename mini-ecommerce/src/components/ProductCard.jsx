// components/ProductCard.jsx
// Ya no es necesario 'import React from 'react';'
import { useCart } from '../context/CartContext';
import './ProductCard.css';

// --- CÓDIGO AÑADIDO: Importar la función toast ---
import { toast } from 'react-toastify'; 
// -------------------------------------------------

// Recibe 'navigate' como prop
const ProductCard = ({ product, navigate }) => { 
  const { addToCart } = useCart();

  // --- CÓDIGO MODIFICADO: Nueva función para manejar el clic ---
  const handleAddToCart = () => {
    // 1. Añadir el producto al carrito
    addToCart(product);

    // 2. Mostrar la notificación de éxito
    toast.success(` ${product.name} se agregó al carrito.`, {
      position: "bottom-right",
      autoClose: 3000,
    });
  };
  // ---------------------------------------------------------------

  return (
    <div className="product-card">
      {/* Enlace simulado a detalle */}
      <img 
        src={product.image} 
        alt={product.name} 
        className="product-image" 
        onClick={() => navigate('detail')} 
        style={{ cursor: 'pointer' }} // Estilo para indicar que es clickeable
      />
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <p className="product-description">{product.description}</p>
        <button 
          onClick={handleAddToCart} // <-- SE CAMBIÓ AQUÍ para usar la función
          className="add-to-cart-btn"
        >
          Añadir al Carrito
        </button>
      </div>
    </div>
  );
};

export default ProductCard;