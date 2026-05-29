'use client';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import Navbar from '@/components/Navbar';
import MenuCard from '@/components/MenuCard';
import Cart from '@/components/Cart';

const menuItems = [
  // Горячие блюда
  { id: 1, name: 'Острый рамен', price: 450, desc: 'Свинина, яйцо, кимчи', category: 'Горячие блюда', emoji: '🍜' },
  { id: 2, name: 'Бибимбап', price: 520, desc: 'Говядина, овощи, яйцо', category: 'Горячие блюда', emoji: '🍚' },
  { id: 3, name: 'Кимчи Чигэ', price: 480, desc: 'Острый суп с тофу', category: 'Горячие блюда', emoji: '🥘' },
  { id: 4, name: 'Ттокпокки', price: 350, desc: 'Острые рисовые клецки', category: 'Горячие блюда', emoji: '🍡' },
  
  // Закуски
  { id: 5, name: 'Чикен Яннём', price: 390, desc: 'Сладко-острый цыпленок', category: 'Закуски', emoji: '🍗' },
  { id: 6, name: 'Кимбап', price: 320, desc: 'Корейские роллы', category: 'Закуски', emoji: '🍙' },
  { id: 7, name: 'Пянсе', price: 280, desc: 'Паровые пирожки с мясом', category: 'Закуски', emoji: '🥟' },
  { id: 8, name: 'Чикен-вингс', price: 350, desc: 'Острые куриные крылья', category: 'Закуски', emoji: '🍗' },
  
  // Напитки
  { id: 9, name: 'Молочный чай', price: 220, desc: 'С тапиокой, классический', category: 'Напитки', emoji: '🧋' },
  { id: 10, name: 'Корейский лимонад', price: 180, desc: 'Освежающий, со вкусом юдзу', category: 'Напитки', emoji: '🥤' },
  { id: 11, name: 'Соджу', price: 350, desc: 'Корейская водка', category: 'Напитки', emoji: '🥃' },
  { id: 12, name: 'Рисовый напиток', price: 200, desc: 'Традиционный сладкий', category: 'Напитки', emoji: '🍵' },
  
  // Десерты
  { id: 13, name: 'Хоттеок', price: 250, desc: 'Корейский блинчик с корицей', category: 'Десерты', emoji: '🥞' },
  { id: 14, name: 'Патибису', price: 300, desc: 'Десерт с красной фасолью', category: 'Десерты', emoji: '🍰' },
  { id: 15, name: 'Мороженое', price: 150, desc: 'Ванильное / Шоколадное', category: 'Десерты', emoji: '🍦' },
  { id: 16, name: 'Чхве', price: 280, desc: 'Фруктовый салат', category: 'Десерты', emoji: '🥗' },
];

export default function MenuPage() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const cartItemsCount = useSelector((state: RootState) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  const handleFirstAdd = () => {
    setIsCartOpen(true);
  };

  const handleAddToCart = () => {
    // Ничего не делаем, просто заглушка
  };

  // Группировка товаров по категориям
  const categories = [...new Set(menuItems.map(item => item.category))];

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      <div style={{ paddingTop: '100px', paddingBottom: '48px', paddingLeft: '24px', paddingRight: 'calc(24px + 420px)', maxWidth: 'calc(1400px + 420px)', margin: '0 auto' }}>
        <h1 className="neon-text" style={{ fontSize: '48px', fontWeight: 'bold', textAlign: 'center', marginBottom: '16px' }}>МЕНЮ NEON PANG</h1>
        <p style={{ textAlign: 'center', color: '#9ca3af', marginBottom: '48px', fontSize: '18px' }}>
          Аутентичная корейская кухня 24/7
        </p>

        {categories.map((category) => (
          <div key={category} style={{ marginBottom: '48px' }}>
            <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#06b6d4', marginBottom: '24px', borderLeft: '4px solid #06b6d4', paddingLeft: '16px' }}>
              {category}
            </h2>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(4, 1fr)', 
              gap: '24px',
              '@media (max-width: 1200px)': {
                gridTemplateColumns: 'repeat(3, 1fr)'
              },
              '@media (max-width: 900px)': {
                gridTemplateColumns: 'repeat(2, 1fr)'
              },
              '@media (max-width: 600px)': {
                gridTemplateColumns: 'repeat(1, 1fr)'
              }
            }}>
              {menuItems.filter(item => item.category === category).map((item) => (
                <MenuCard 
                  key={item.id} 
                  item={item} 
                  onAddToCart={handleAddToCart}
                  onFirstAdd={handleFirstAdd}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}