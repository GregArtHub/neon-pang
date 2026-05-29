'use client';
import Link from 'next/link';
import { Gamepad2, User, LogOut, ShoppingBag } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

export default function Navbar({ onCartClick }: { onCartClick?: () => void }) {
  const [userName, setUserName] = useState<string | null>(null);
  const cartItemsCount = useSelector((state: RootState) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  useEffect(() => {
    const saved = localStorage.getItem('neon_pang_user');
    if (saved) {
      const userData = JSON.parse(saved);
      if (userData.isLoggedIn) {
        setUserName(userData.name);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('neon_pang_user');
    localStorage.removeItem('neon_pang_password');
    setUserName(null);
    window.location.href = '/';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link href="/" className="navbar-logo">
          <Gamepad2 size={32} color="#06b6d4" />
          <span className="neon-text">NEON PANG</span>
        </Link>
        <div className="navbar-links">
          <Link href="/seats">Места</Link>
          <Link href="/menu">Меню</Link>
          <Link href="/bookings">Брони</Link>

          <button
            onClick={onCartClick}
            style={{ background: 'none', border: 'none', cursor: 'pointer', position: 'relative' }}
          >
            <ShoppingBag size={24} color="white" />
            {cartItemsCount > 0 && (
              <span style={{
                position: 'absolute',
                top: -8,
                right: -8,
                background: '#06b6d4',
                color: 'black',
                fontSize: '10px',
                fontWeight: 'bold',
                borderRadius: '50%',
                width: '18px',
                height: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {cartItemsCount}
              </span>
            )}
          </button>

          {userName ? (
            <>
              <span style={{ color: '#06b6d4' }}>{userName}</span>
              <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
                <LogOut size={20} />
              </button>
            </>
          ) : (
            <>
              <Link href="/login">Войти</Link>
              <Link href="/register">
                <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '14px' }}>
                  Регистрация
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}