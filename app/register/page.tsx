'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import Cart from '@/components/Cart';

export default function RegisterPage() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 4) {
      setError('Пароль минимум 4 символа');
      return;
    }
    const userData = { id: Date.now().toString(), name, email, isLoggedIn: true };
    localStorage.setItem('neon_pang_user', JSON.stringify(userData));
    localStorage.setItem('neon_pang_password', password);
    setSuccess('Регистрация успешна!');
    setTimeout(() => (window.location.href = '/'), 1500);
  };

  return (
    <>
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, black, #3b0764, black)', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '80px' }}>
        <div className="form-container">
          <h1 className="neon-text" style={{ fontSize: '32px', textAlign: 'center', marginBottom: '24px' }}>Регистрация</h1>
          {error && <div style={{ background: '#ef4444', padding: '12px', borderRadius: '8px', marginBottom: '16px', textAlign: 'center' }}>{error}</div>}
          {success && <div style={{ background: '#22c55e', padding: '12px', borderRadius: '8px', marginBottom: '16px', textAlign: 'center' }}>{success}</div>}
          <form onSubmit={handleSubmit}>
            <label className="form-label">Имя</label>
            <input type="text" className="form-input" value={name} onChange={(e) => setName(e.target.value)} required />
            <label className="form-label">Email</label>
            <input type="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <label className="form-label">Пароль</label>
            <input type="password" className="form-input" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>Зарегистрироваться</button>
          </form>
          <div style={{ textAlign: 'center', marginTop: '16px' }}>
            <Link href="/login" style={{ color: '#06b6d4' }}>Уже есть аккаунт? Войти</Link>
          </div>
        </div>
      </div>
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}