import React from 'react';
import { useTheme } from '../../Context/TemaContext';
import { useNavigate } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ 
  nazvanieTovara, 
  cenaTovara, 
  imageUrl, 
  razmery,
  onDobavitVKorzinu 
}) => {
  const { temnayaTema } = useTheme();
  const navigate = useNavigate();

  const obrabotatDobavlenie = () => {
    onDobavitVKorzinu();
    setTimeout(() => {
      navigate('/korzina');
    }, 500);
  };

  const cardClass = temnayaTema ? 'product-card temnaya' : 'product-card svetlaya';

  return (
    <div className={cardClass}>
      <div className="product-image">
        <img src={imageUrl} alt={nazvanieTovara} />
      </div>
      
      <div className="product-info">
        <h3 className="product-category">Размеры</h3>
        
        {razmery && (
          <div className="product-specs">
            <span className="spec-item">{razmery}</span>
            <span className="spec-divider">……</span>
          </div>
        )}
        
        <h2 className="product-title">{nazvanieTovara}</h2>
        <p className="product-price">{cenaTovara.toLocaleString()} ₽</p>
        
        <div className="product-actions">
          <button 
            className="add-to-cart-btn"
            onClick={obrabotatDobavlenie}
          >
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
