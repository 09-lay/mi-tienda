import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Cart from './pages/Cart';
import ProductDetail from './pages/ProductDetail';
import Frameworks from './pages/Frameworks';
import Metodologias from './pages/Metodologias';
import Reels from './pages/Reels';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  const [page, setPage] = useState('home');
  // NUEVO: Estado para saber qué producto mostrar
  const [selectedProduct, setSelectedProduct] = useState(null);

  const navigate = (newPage, productData = null) => {
    if (productData) {
      setSelectedProduct(productData);
    }
    setPage(newPage);
  };

  const renderPage = () => {
    if (page === 'home') return <Home navigate={navigate} />;
    if (page === 'cart') return <Cart navigate={navigate} />;
    
    // CORRECCIÓN: Pasamos el producto seleccionado al detalle
    if (page === 'detail') return <ProductDetail product={selectedProduct} navigate={navigate} />;
    
    if (page === 'frameworks') return <Frameworks navigate={navigate} />;
    if (page === 'metodologias') return <Metodologias navigate={navigate} />;
    if (page === 'reels') return <Reels navigate={navigate} />;
    if (page === 'tiktoks') return <TikToks navigate={navigate} />;

    return <Home navigate={navigate} />;
  };

  return (
    <>
      <ToastContainer position="bottom-right" autoClose={3000} theme="light" />
      <Navbar navigate={navigate} />
      <main>
        {renderPage()}
      </main>
      <Footer />
    </>
  );
};

export default App;