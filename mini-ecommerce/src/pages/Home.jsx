import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './Home.css';

const Home = ({ navigate }) => {
  return (
    <div className="container">
      {/* --- INICIO DEL BANNER AJUSTADO --- */}
      <div className="hero-banner">
        <img 
          src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2000" 
          alt="Banner de libros" 
          className="banner-img" 
        />
      </div>
      {/* --- FIN DEL BANNER --- */}

      <h2 className="page-title">Nuestros Productos :)</h2>
      <div className="product-list">
        {products.map(product => (
          // Pasar 'navigate' y el 'product' al ProductCard
          <ProductCard key={product.id} product={product} navigate={navigate} /> 
        ))}
      </div>
    </div>
  );
};

export default Home;