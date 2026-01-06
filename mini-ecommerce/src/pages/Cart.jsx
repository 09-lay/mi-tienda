import React, { useState } from 'react'; 
import { useCart } from '../context/CartContext';
import './Cart.css';

// --- COMPONENTE DE PAGO ACTUALIZADO A EFECTIVO ---
const PaymentForm = ({ total, onConfirm, onCancel }) => {
  return (
    <div className="payment-container" style={{ 
      padding: '30px', 
      background: '#78229dff', 
      borderRadius: '15px', 
      marginTop: '20px', 
      boxShadow: '0 4px 15px rgba(228, 146, 248, 0.1)',
      textAlign: 'center' 
    }}>
      <div style={{ fontSize: '50px', marginBottom: '10px' }}>💵</div>
      <h3 style={{ color: '#fdf8f8ff' }}>Pago en Efectivo</h3>
      
      <div style={{ margin: '20px 0', padding: '15px', background: '#f8f4ff', borderRadius: '10px', border: '1px dashed #a855f7' }}>
        <p style={{ margin: '5px 0', color: '#0f0f0fff' }}>Total a pagar en ventanilla:</p>
        <p style={{ fontWeight: 'bold', fontSize: '1.8rem', color: '#a855f7', margin: '0' }}>
          ${total.toFixed(2)}
        </p>
      </div>

      <p style={{ fontSize: '0.9rem', color: '#ffffffff', marginBottom: '25px', lineHeight: '1.4' }}>
        Al confirmar, se generará una orden de compra. Podrás realizar tu pago en cualquier sucursal física o al recibir tu pedido.
      </p>

      <form onSubmit={(e) => { e.preventDefault(); onConfirm(); }} className="payment-form">
        <button type="submit" className="btn-checkout" style={{ width: '100%', padding: '15px', fontSize: '1.1rem' }}>
          Confirmar Pedido en Efectivo
        </button>
        
        <button 
          type="button" 
          onClick={onCancel} 
          style={{ 
            width: '100%', 
            marginTop: '15px', 
            background: 'none', 
            border: 'none', 
            color: '#dbbff5ff', 
            cursor: 'pointer', 
            textDecoration: 'underline',
            fontWeight: '500' 
          }}
        >
          Volver a revisar carrito
        </button>
      </form>
    </div>
  );
};

const Cart = ({ navigate }) => {
  const { cart, removeFromCart, total, clearCart, updateQuantity } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);

  const handleCheckout = () => {
    if (cart.length > 0) {
      setShowCheckout(true);
    } else {
      alert('Tu carrito está vacío.');
    }
  };

  const confirmPurchase = () => {
    clearCart();
    alert('¡Pedido registrado! Presenta tu nombre en caja para realizar el pago en efectivo.');
    setShowCheckout(false);
    navigate('home');
  };

  if (cart.length === 0 && !showCheckout) {
    return (
      <div className="cart-empty-container">
        <div className="empty-content">
          <span className="empty-icon">🛒</span>
          <h2>Tu carrito está vacío</h2>
          <p>¡Parece que aún no has añadido nada a tu bolsa!</p>
          <button className="btn-continue" onClick={() => navigate('home')}>
            Ir a la tienda
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page-container">
      <h1 className="cart-title">{showCheckout ? "Finalizar Pedido" : "Tu Carrito de Compras"}</h1>
      
      <div className="cart-layout">
        {showCheckout ? (
          <div className="cart-items-list">
             <PaymentForm 
              total={total} 
              onConfirm={confirmPurchase} 
              onCancel={() => setShowCheckout(false)} 
            />
          </div>
        ) : (
          <div className="cart-items-list">
            {cart.map((item) => (
              <div key={item.id} className="cart-item-card">
                <img src={item.image} alt={item.name} className="item-image" />
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="item-price">${item.price.toFixed(2)}</p>
                  <div className="item-controls">
                    <div className="quantity-selector">
                      <button onClick={() => updateQuantity?.(item.id, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity?.(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <button className="btn-remove" onClick={() => removeFromCart(item.id)}>
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="cart-summary-card">
          <h3>Resumen del pedido</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Envío</span>
            <span className="free-shipping">Gratis</span>
          </div>
          <hr />
          <div className="summary-row total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          {!showCheckout && (
            <button className="btn-checkout" onClick={handleCheckout}>
              Proceder al Pago
            </button>
          )}
          <button className="btn-link" onClick={() => navigate('home')} style={{ width: '100%', background: 'none', border: 'none', marginTop: '10px', cursor: 'pointer', color: '#667' }}>
            Seguir comprando
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;