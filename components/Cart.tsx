'use client';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store/store';
import { removeFromCart, updateQuantity } from '@/store/cartSlice';
import Link from 'next/link';
import { ShoppingBag, X, Minus, Plus, Trash2, ArrowRight } from 'lucide-react';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Cart({ isOpen, onClose }: CartProps) {
  const cart = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) {
      dispatch(removeFromCart(id));
    } else {
      dispatch(updateQuantity({ id, quantity }));
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        right: 0,
        height: '100%',
        width: '100%',
        maxWidth: '420px',
        background: 'linear-gradient(135deg, #1a1a2e, #0f0f1a)',
        boxShadow: '-5px 0 30px rgba(0,0,0,0.5)',
        zIndex: 1000,
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.3s ease-out',
        display: 'flex',
        flexDirection: 'column',
        pointerEvents: 'auto',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 24px',
          borderBottom: '1px solid rgba(6, 182, 212, 0.3)',
        }}
      >
        <h2 style={{ fontSize: '24px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShoppingBag size={24} color="#06b6d4" />
          <span className="neon-text">Корзина</span>
          <span style={{ fontSize: '14px', color: '#9ca3af' }}>({itemCount})</span>
        </h2>
        <button
          onClick={onClose}
          style={{
            background: 'rgba(255,255,255,0.1)',
            border: 'none',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={20} color="white" />
        </button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>🛒</div>
            <p style={{ color: '#9ca3af', fontSize: '18px' }}>Корзина пуста</p>
            <button
              onClick={onClose}
              style={{
                marginTop: '20px',
                background: 'none',
                border: 'none',
                color: '#06b6d4',
                cursor: 'pointer',
              }}
            >
              Продолжить покупки
            </button>
          </div>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              style={{
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '16px',
                padding: '16px',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div>
                  <h3 style={{ fontWeight: 'bold', fontSize: '18px' }}>{item.name}</h3>
                  <p style={{ color: '#06b6d4', fontWeight: 'bold' }}>{item.price} ₽</p>
                </div>
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  <Trash2 size={18} />
                </button>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <button
                    onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.1)',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Minus size={14} />
                  </button>
                  <span style={{ fontWeight: 'bold', width: '30px', textAlign: 'center', fontSize: '18px' }}>{item.quantity}</span>
                  <button
                    onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.1)',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <p style={{ fontWeight: 'bold', fontSize: '18px' }}>{item.price * item.quantity} ₽</p>
              </div>
            </div>
          ))
        )}
      </div>

      {cart.length > 0 && (
        <div style={{ borderTop: '1px solid rgba(6,182,212,0.3)', padding: '20px 24px', background: 'rgba(0,0,0,0.3)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#9ca3af' }}>
            <span>Товаров ({itemCount})</span>
            <span>{total} ₽</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>
            <span>Итого:</span>
            <span style={{ color: '#06b6d4' }}>{total} ₽</span>
          </div>
          <Link href="/checkout" onClick={onClose}>
            <button
              style={{
                width: '100%',
                padding: '16px',
                background: 'linear-gradient(135deg, #ec4899, #06b6d4)',
                border: 'none',
                borderRadius: '16px',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '18px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'transform 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              Перейти к оформлению
              <ArrowRight size={20} />
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}