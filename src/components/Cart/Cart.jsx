import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../Context/CartContext';
import { useTheme } from '../../Context/TemaContext';
import './Cart.css';

const Cart = () => {
  const {
    tovari,
    obshayaSumma,
    udalitIzKorziny,
    ochistitKorzinu,
    izmenitKolichestvo,
  } = useCart();
  const { temnayaTema } = useTheme();
  const [showAuth, setShowAuth] = useState(false);
  const navigate = useNavigate();

  const handleQtyChange = (id, value) => {
    const num = Number(value);
    const finalValue = Math.max(1, num || 1);
    izmenitKolichestvo(id, finalValue);
  };
  
  const handleAuth = () => {
    setShowAuth(false);
    navigate('/dashboard');
  };

  const cartClass = temnayaTema ? 'cart-container temnaya' : 'cart-container svetlaya';
  
  const inputStyles = {
    width: 60,
    textAlign: 'center',
    borderRadius: 6,
    padding: '6px 8px',
    background: 'transparent',
    border: '1px solid rgba(255,255,255,0.2)',
    color: 'inherit',
  };

  if (tovari.length === 0) {
    return (
      <div className={cartClass}>
        <h2>Корзина</h2>
        <div className="pustaya-korzina">
          <p>Ваша корзина пуста</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cartClass}>
      <div className="cart-header">
        <h2>Корзина</h2>
        <button className="ochistit-korzinu-btn" onClick={ochistitKorzinu}>
          Очистить корзину
        </button>
      </div>

      <div className="cart-items">
        {tovari.map((tovar) => {
          const summaZaTovar = tovar.cena * tovar.kolichestvo;
          
          return (
            <div key={tovar.id} className="cart-item">
              <div className="item-info">
                <h3 className="item-nazvanie">{tovar.nazvanie}</h3>
                <p className="item-cena">{tovar.cena.toLocaleString()} ₽</p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  className="udalit-btn"
                  onClick={() => handleQtyChange(tovar.id, tovar.kolichestvo - 1)}
                >
                  −
                </button>
                <input
                  type="number"
                  value={tovar.kolichestvo}
                  min="1"
                  onChange={(e) => handleQtyChange(tovar.id, e.target.value)}
                  style={inputStyles}
                />
                <button
                  className="udalit-btn"
                  onClick={() => handleQtyChange(tovar.id, tovar.kolichestvo + 1)}
                >
                  +
                </button>
              </div>

              <div className="item-summa">
                {summaZaTovar.toLocaleString()} ₽
              </div>

              <button
                className="udalit-btn"
                onClick={() => udalitIzKorziny(tovar.id)}
              >
                Удалить
              </button>
            </div>
          );
        })}
      </div>

      <div className="cart-footer">
        <div className="obshaya-summa">
          <strong>Итого: {obshayaSumma.toLocaleString()} ₽</strong>
        </div>
        <button
          className="oformit-zakaz-btn"
          onClick={() => setShowAuth(true)}
        >
          Оформить заказ
        </button>
      </div>

      {showAuth && (
        <div className="auth-modal-overlay">
          <div className="auth-modal">
            <h2>Авторизация / Регистрация</h2>
            <input className="auth-input" type="email" placeholder="Email" />
            <input
              className="auth-input"
              type="password"
              placeholder="Пароль"
            />
            <div className="auth-buttons">
              <button className="login-button" onClick={handleAuth}>
                Войти
              </button>
              <button className="login-button" onClick={handleAuth}>
                Регистрация
              </button>
            </div>
            <button
              className="udalit-btn"
              style={{ marginTop: 12 }}
              onClick={() => setShowAuth(false)}
            >
              Закрыть
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
