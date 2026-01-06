// pages/ProductDetail.jsx
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

const ProductDetail = ({ product, navigate }) => {
  const { addToCart } = useCart();

  // Si no hay producto, regresamos a home automáticamente para evitar errores
  if (!product) {
    return (
      <div className="product-detail-page">
        <button onClick={() => navigate('home')} className="back-link-btn">
          ← Volver a la tienda
        </button>
        <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Selecciona un producto de la tienda.</h2>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <div className="detail-container-card">
        
        {/* Columna Izquierda: Imagen en grande */}
        <div className="detail-image-section">
          <img src={product.image} alt={product.name} className="img-large" />
        </div>
        
        {/* Columna Derecha: Información y Compra */}
        <div className="detail-info-section">
          <button className="back-link-btn" onClick={() => navigate('home')}>
            ← Volver a Inicio
          </button>

          <h1 className="detail-title">{product.name}</h1>
          <p className="detail-price">${product.price.toFixed(2)}</p>
          
          <div className="divider"></div>

          <h3 className="detail-subtitle">Descripción del Producto</h3>
          <p className="detail-description">
            {product.description || `Libro ${product.name}.`}
            <br/><br/>
            Este es un espacio para una descripción más larga y detallada del producto, 
            incluyendo especificaciones técnicas, materiales y guía de cuidados.
          </p>
          
          <button 
            onClick={() => addToCart(product)} 
            className="add-to-cart-big-btn"
          >
            Añadir al Carrito
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;