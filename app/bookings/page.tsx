'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import Cart from '@/components/Cart';

export default function BookingsPage() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const bookings = useSelector((state: RootState) => state.bookings.bookings);

  return (
    <>
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      <div style={{ paddingTop: '100px', paddingLeft: '24px', paddingRight: '24px', maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="neon-text" style={{ fontSize: '36px', fontWeight: 'bold', textAlign: 'center', marginBottom: '40px' }}>Мои бронирования</h1>
        {bookings.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#9ca3af' }}>Нет бронирований</p>
        ) : (
          bookings.map((b, i) => (
            <div key={i} style={{ background: '#18181b', border: '1px solid #06b6d4', padding: '20px', borderRadius: '16px', marginBottom: '16px' }}>
              <p style={{ fontSize: '20px' }}>Место <span style={{ color: '#06b6d4' }}>#{b.seatId}</span></p>
              <p>Время: {new Date(b.time).toLocaleString('ru-RU')}</p>
              <p>Длительность: {b.duration} часа</p>
            </div>
          ))
        )}
      </div>
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}