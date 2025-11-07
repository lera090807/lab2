import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../../Context/CartContext';
import { useTheme } from '../../Context/TemaContext';
import './Header.css';

const Header = () => {
  const { tovari, obshayaSumma } = useCart();
  const { temnayaTema, pereklyuchitTemu } = useTheme();
  const navigate = useNavigate();

  const pereytiVKorzinu = () => {
    navigate('/korzina');
  };

  const headerClass = temnayaTema ? 'header temnaya' : 'header svetlaya';
  const tekstTemy = temnayaTema ? 'Светлая' : 'Темная';
  
  const kolichestvoTovarov = tovari.length;

  return (
    <header className={headerClass}>
      <div className="header-container">
        <div className="logo">
          <h1>thechen2</h1>
          <p>Официальный мерч Егора Крида</p>
        </div>

        <nav className="nav-menu">
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            Главная
          </NavLink>
          <NavLink 
            to="/katalog" 
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            Каталог
          </NavLink>
          <NavLink 
            to="/korzina" 
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            Корзина ({kolichestvoTovarov})
          </NavLink>
          <NavLink 
            to="/dashboard" 
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            Личный кабинет
          </NavLink>
        </nav>

        <div className="header-actions">
          <div className="cart-info" onClick={pereytiVKorzinu}>
            <span className="cart-summa">{obshayaSumma.toLocaleString()} ₽</span>
            <span className="cart-count">({kolichestvoTovarov})</span>
          </div>

          <button 
            className="theme-toggle"
            onClick={pereklyuchitTemu}
          >
            {tekstTemy}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;