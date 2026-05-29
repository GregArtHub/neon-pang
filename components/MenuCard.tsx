'use client';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '@/store/cartSlice';
import { RootState } from '@/store/store';
import { useState } from 'react';

export default function MenuCard({ item, onAddToCart, onFirstAdd }: { item: any; onAddToCart?: () => void; onFirstAdd?: () => void }) {
  const dispatch = useDispatch();
  const [message, setMessage] = useState('');
  const cartItemsCount = useSelector((state: RootState) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  const handleAddToCart = () => {
    const wasEmpty = cartItemsCount === 0;
    
    dispatch(addToCart({ 
      id: item.id, 
      name: item.name, 
      price: item.price, 
      quantity: 1 
    }));
    
    setMessage(`✅ ${item.name} добавлен в корзину`);
    setTimeout(() => setMessage(''), 2000);
    
    if (wasEmpty && onFirstAdd) {
      onFirstAdd();
    } else if (onAddToCart) {
      onAddToCart();
    }
  };

  return (
    <>
      {message && <div className="toast">{message}</div>}
      <div className="menu-card" style={{ 
        background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.borderColor = '#06b6d4';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = '#3f3f46';
      }}>
        <div className="menu-card-image" style={{ fontSize: '72px', background: 'linear-gradient(135deg, #6b21a5, #be185d)' }}>
          {item.emoji || '🍜'}
        </div>
        <h3 className="menu-card-title">{item.name}</h3>
        <p className="menu-card-desc">{item.desc}</p>
        <div className="menu-card-footer">
          <span className="menu-card-price">{item.price} ₽</span>
          <button
            className="btn-primary"
            style={{ padding: '8px 24px', fontSize: '14px' }}
            onClick={handleAddToCart}
          >
            В корзину
          </button>
        </div>
      </div>
    </>
  );
}