// components/Footer.jsx
import React from 'react';
import './Footer.css'; // Importa estilos específicos

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} Mini E-commerce. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;