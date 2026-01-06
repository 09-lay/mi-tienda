import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const navigate = useNavigate();
  // Estado simple para mostrar un mensaje de éxito después de confirmar
  const [pedidoConfirmado, setPedidoConfirmado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Aquí podrías agregar lógica para enviar el pedido a tu base de datos
    setPedidoConfirmado(true);
    
    alert('¡Referencia generada! Tienes 24 horas para realizar tu pago.');
  };

  if (pedidoConfirmado) {
    return (
      <div className="checkout-container" style={{ textAlign: 'center', padding: '50px' }}>
        <h2>¡Gracias por tu compra!</h2>
        <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '10px', margin: '20px 0' }}>
          <p>Tu número de referencia es:</p>
          <h1 style={{ color: '#a855f7' }}>REF-2026-MINI</h1>
        </div>
        <button onClick={() => navigate('/')} className="confirm-btn">
          Volver a la tienda
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h2>Finalizar Pedido</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="payment-method" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '40px', marginBottom: '10px' }}>💵</div>
          <h3>Método de Pago: Efectivo</h3>
          
          <p style={{ color: '#666', fontSize: '14px', marginBottom: '20px' }}>
            Al confirmar, se generará un ticket con el que podrás pagar en cualquier 
            tienda autorizada o directamente en sucursal.
          </p>

          <div style={{ 
            border: '1px solid #ddd', 
            padding: '15px', 
            borderRadius: '8px', 
            marginBottom: '20px',
            backgroundColor: '#fafafa' 
          }}>
            <strong>Total a pagar:</strong>
            <p style={{ fontSize: '24px', margin: '5px 0', color: '#a855f7' }}>$1,150.55</p>
          </div>

          <button type="submit" className="confirm-btn" style={{ width: '100%' }}>
            Confirmar y Generar Ticket
          </button>
          
          <button 
            type="button" 
            onClick={() => navigate('/cart')} 
            style={{ 
              marginTop: '15px', 
              background: 'none', 
              border: 'none', 
              color: '#888', 
              cursor: 'pointer' 
            }}
          >
            Cancelar y volver al carrito
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;