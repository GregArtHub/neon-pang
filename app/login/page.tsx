'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import Cart from '@/components/Cart';

export default function LoginPage() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const savedUser = localStorage.getItem('neon_pang_user');
    const savedPassword = localStorage.getItem('neon_pang_password');
    if (!savedUser) { setError('Пользователь не найден'); return; }
    const userData = JSON.parse(savedUser);
    if (userData.email !== email) { setError('Email не найден'); return; }
    if (savedPassword !== password) { setError('Неверный пароль'); return; }
    userData.isLoggedIn = true;
    localStorage.setItem('neon_pang_user', JSON.stringify(userData));
    setSuccess('Вход выполнен!');
    setTimeout(() => (window.location.href = '/'), 1500);
  };

  return (
    <>
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, black, #3b0764, black)', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '80px' }}>
        <div className="form-container">
          <h1 className="neon-text" style={{ fontSize: '32px', textAlign: 'center', marginBottom: '24px' }}>Вход</h1>
          {error && <div style={{ background: '#ef4444', padding: '12px', borderRadius: '8px', marginBottom: '16px', textAlign: 'center' }}>{error}</div>}
          {success && <div style={{ background: '#22c55e', padding: '12px', borderRadius: '8px', marginBottom: '16px', textAlign: 'center' }}>{success}</div>}
          <form onSubmit={handleSubmit}>
            <label className="form-label">Email</label>
            <input type="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <label className="form-label">Пароль</label>
            <input type="password" className="form-input" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>Войти</button>
          </form>
          <div style={{ textAlign: 'center', marginTop: '16px' }}>
            <Link href="/register" style={{ color: '#06b6d4' }}>Нет аккаунта? Зарегистрироваться</Link>
          </div>
        </div>
      </div>
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}