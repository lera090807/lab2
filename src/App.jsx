import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from "./Context/CartContext";
import { ThemeProvider } from "./Context/TemaContext";
import Header from "./components/Header/Header";
import Cart from "./components/Cart/Cart";
import Home from "./Pages/Home";
import Catalog from "./Pages/Catalog";
import Dashboard from "./Pages/Panel";
import { useTheme } from "./Context/TemaContext";
import './App.css';

const AppContent = () => {
  const { temnayaTema } = useTheme();
  
  const appClass = temnayaTema ? 'app temnaya' : 'app svetlaya';
  
  const NotFoundPage = () => {
    const pageClass = temnayaTema ? 'page-container temnaya' : 'page-container svetlaya';
    return (
      <div className={pageClass}>
        <h2>Страница не найдена</h2>
        <p>Такой страницы не существует</p>
      </div>
    );
  };

  return (
    <div className={appClass}>
      <Header />
      
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/katalog" element={<Catalog />} />
          <Route path="/korzina" element={<Cart />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <ThemeProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </ThemeProvider>
    </Router>
  );
};

export default App;
