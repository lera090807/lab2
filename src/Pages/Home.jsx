import React from 'react';
import { useTheme } from '../Context/TemaContext';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const { temnayaTema } = useTheme();
  const navigate = useNavigate();

  const pereytiVKatalog = () => {
    navigate('/katalog');
  };

  const pageClass = temnayaTema ? 'page-container temnaya' : 'page-container svetlaya';

  return (
    <div className={pageClass}>
      <div className="hero-section">
        <h1>Добро пожаловать в menchechem3</h1>
        <p>Официальный мерч Егора Крида - только оригинальная продукция</p>
        <button 
          className="cta-button"
          onClick={pereytiVKatalog}
        >
          Смотреть каталог
        </button>
      </div>
      
      <div className="features">
        <div className="feature">
          <h3>Новинки сезона</h3>
          <p>Самые свежие коллекции</p>
        </div>
        <div className="feature">
          <h3>Официальный мерч</h3>
          <p>Гарантия подлинности</p>
        </div>
        <div className="feature">
          <h3>Быстрая доставка</h3>
          <p>По всей России</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
