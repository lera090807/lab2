import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const getInitialTheme = () => {
    try {
      const saved = localStorage.getItem('tema');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
    }
    return false; 
  };

  const [temnayaTema, setTemnayaTema] = useState(getInitialTheme);

  useEffect(() => {
    document.body.classList.remove('temnaya');
    document.body.classList.remove('svetlaya');
    
    if (temnayaTema) {
      document.body.classList.add('temnaya');
    } else {
      document.body.classList.add('svetlaya');
    }
  
    try {
      localStorage.setItem('tema', JSON.stringify(temnayaTema));
    } catch (error) {
      console.log('не удалось сохранить тему');
    }
  }, [temnayaTema]);

  const pereklyuchitTemu = () => {
    setTemnayaTema((prev) => {
      const novayaTema = !prev;
      return novayaTema;
    });
  };

  return (
    <ThemeContext.Provider value={{ temnayaTema, pereklyuchitTemu }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme должен использоваться внутри ThemeProvider');
  }
  return context;
};
