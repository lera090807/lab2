import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const initialState = {
  tovari: [],
  obshayaSumma: 0,
};

const DOBAVIT = 'DOBAVIT_V_KORZINU';
const UDALIT = 'UDALIT_IZ_KORZINY';
const IZMENIT = 'IZMENIT_KOLICHESTVO';
const SBROSIT = 'OCHISTIT_KORZINU';

const cartReducer = (state, action) => {
  if (action.type === DOBAVIT) {
    const tovar = action.payload;
    const noviySpisok = [...state.tovari];
    const index = noviySpisok.findIndex((item) => item.id === tovar.id);

    if (index >= 0) {
      //! товар уже есть, увеличиваем количество
      const stariyTovar = noviySpisok[index];
      const noviyTovar = { ...stariyTovar };
      noviyTovar.kolichestvo = stariyTovar.kolichestvo + 1;
      noviySpisok[index] = noviyTovar;
    } else {
      noviySpisok.push({ ...tovar, kolichestvo: 1 });
    }
    //! считаем сумму вручную
    let sum = 0;
    for (let i = 0; i < noviySpisok.length; i++) {
      sum = sum + noviySpisok[i].cena * noviySpisok[i].kolichestvo;
    }

    return { tovari: noviySpisok, obshayaSumma: sum };
  }

  if (action.type === IZMENIT) {
    const { id, kolichestvo } = action.payload;
    const noviySpisok = state.tovari.map((item) => {
      if (item.id !== id) {
        return item;
      }
      const novoeKolichestvo = Number(kolichestvo);
      const finalKolichestvo = novoeKolichestvo < 1 ? 1 : novoeKolichestvo;
      return { ...item, kolichestvo: finalKolichestvo };
    });

    let sum = 0;
    noviySpisok.forEach((item) => {
      sum = sum + item.cena * item.kolichestvo;
    });

    return { tovari: noviySpisok, obshayaSumma: sum };
  }

  if (action.type === UDALIT) {
    const noviySpisok = state.tovari.filter((item) => {
      return item.id !== action.payload;
    });
    
    let sum = 0;
    for (let i = 0; i < noviySpisok.length; i++) {
      sum += noviySpisok[i].cena * noviySpisok[i].kolichestvo;
    }

    return { tovari: noviySpisok, obshayaSumma: sum };
  }

  if (action.type === SBROSIT) {
    return initialState;
  }

  return state;
};

const initFromStorage = (initial) => {
  try {
    const saved = localStorage.getItem('cart');
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed;
    }
  } catch (e) {
    console.log('проблема с localStorage');
  }
  return initial;
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState, initFromStorage);

  const dobavitVKorzinu = (tovar) => {
    dispatch({ type: DOBAVIT, payload: tovar });
  };
  
  const udalitIzKorziny = (id) => {
    dispatch({ type: UDALIT, payload: id });
  };
  
  const ochistitKorzinu = () => {
    dispatch({ type: SBROSIT });
  };
  
  const izmenitKolichestvo = (id, kolichestvo) => {
    dispatch({ type: IZMENIT, payload: { id, kolichestvo } });
  };

  const value = {
    tovari: state.tovari,
    obshayaSumma: state.obshayaSumma,
    dobavitVKorzinu,
    udalitIzKorziny,
    ochistitKorzinu,
    izmenitKolichestvo,
  };

  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(state));
    } catch (e) {
    }
  }, [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart должен использоваться внутри CartProvider');
  }
  return context;
};
