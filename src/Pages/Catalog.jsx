import React from 'react';
import { useTheme } from '../Context/TemaContext';
import { useCart } from '../Context/CartContext';
import ProductCard from '../components/ProductCard/ProductCard';
import tovar1 from '../assets/images/tovar1.png';
import tovar2 from '../assets/images/tovar2.png';
import tovar3 from '../assets/images/tovar3.png';
import tovar5 from '../assets/images/tovar5.png';
import tovar6 from '../assets/images/tovar6.png';
import tovar7 from '../assets/images/tovar7.png';

const Catalog = () => {
  const { temnayaTema } = useTheme();
  const { dobavitVKorzinu } = useCart();

  const tovari = [
    {
      id: 1,
      nazvanie: "SPORT POLO T-SHIRT ",
      cena: 4490,
      imageUrl: tovar1,
      razmery: "XS S M L"
    },
    {
      id: 2,
      nazvanie: "SPORT POLO T-SHIRT BLACK", 
      cena: 4490,
      imageUrl: tovar2,
      razmery: "XS S M L"
    },
    {
      id: 3,
      nazvanie: "CARGO JEANS",
      cena: 7799,
      imageUrl: tovar3,
      razmery: "XS S M L"
    },
    {
      id: 4,
      nazvanie: "CAMO JEANS",
      cena: 14000,
      imageUrl: tovar5,
      razmery: "S M L XL"
    },
    {
      id: 5, 
      nazvanie: "333 SET",
      cena: 5000,
      imageUrl: tovar6,
      razmery: "ONE SIZE"
    },
    {
      id: 6,
      nazvanie: "WOMEN POLO",
      cena: 7600, 
      imageUrl: tovar7,
      razmery: "M L XL"
    }
  ];

  const pageClass = temnayaTema ? 'page-container temnaya' : 'page-container svetlaya';

  return (
    <div className={pageClass}>
      <div className="catalog-header">
        <h1>Каталог товаров</h1>
        <p>Официальный мерч Егора Крида - {tovari.length} товаров</p>
      </div>
      
      <div className="products-grid">
        {tovari.map((tovar) => {
          const dobavitTovar = () => {
            dobavitVKorzinu(tovar);
          };
          
          return (
            <ProductCard 
              key={tovar.id}
              nazvanieTovara={tovar.nazvanie}
              cenaTovara={tovar.cena}
              imageUrl={tovar.imageUrl}
              razmery={tovar.razmery}
              onDobavitVKorzinu={dobavitTovar}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Catalog;
