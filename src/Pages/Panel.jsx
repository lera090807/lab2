import React, { useState } from 'react';
import { useTheme } from '../Context/TemaContext';
import { useCart } from '../Context/CartContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { temnayaTema } = useTheme();
  const { tovari, obshayaSumma } = useCart();
  const navigate = useNavigate();
  const [avtorizovan, setAvtorizovan] = useState(false);
  
  const [nomerZakaza, setNomerZakaza] = useState(null);

  const vipolnitVhod = () => {
    setAvtorizovan(true);
    
    if (!nomerZakaza) {
      const sluchaynyiNomer = Math.floor(Math.random() * 1000) + 1000;
      setNomerZakaza(sluchaynyiNomer);
    }
    
    setTimeout(() => {
      navigate('/dashboard');
    }, 1000);
  };

  const pageClass = temnayaTema ? 'page-container temnaya' : 'page-container svetlaya';

  if (!avtorizovan) {
    return (
      <div className={pageClass}>
        <div className="auth-section">
          <h2>Вход в личный кабинет</h2>
          <p>Войдите чтобы увидеть историю заказов</p>
          <button 
            className="login-button"
            onClick={vipolnitVhod}
          >
            Войти в систему
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={pageClass}>
      <div className="dashboard-header">
        <h1>Личный кабинет</h1>
        <p>Добро пожаловать в ваш профиль!</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Товаров в корзине</h3>
          <p>{tovari.length} шт.</p>
        </div>
        <div className="stat-card">
          <h3>Общая сумма</h3>
          <p>{obshayaSumma.toLocaleString()} ₽</p>
        </div>
        <div className="stat-card">
          <h3>Последний заказ</h3>
          <p>№{nomerZakaza || 'нет данных'}</p>
        </div>
      </div>

      <div className="dashboard-actions">
        <button 
          className="action-button"
          onClick={() => navigate('/katalog')}
        >
          Продолжить покупки
        </button>
        <button 
          className="action-button"
          onClick={() => navigate('/korzina')}
        >
          Перейти в корзину
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
