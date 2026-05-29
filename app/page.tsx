'use client';
import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Cart from '@/components/Cart';

export default function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      <div
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(to bottom right, black, #3b0764, black)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(#ff00ff 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            opacity: 0.3,
          }}
        />
        <div style={{ textAlign: 'center', zIndex: 10 }}>
          <h1
            className="neon-text"
            style={{ fontSize: '72px', fontWeight: 900, marginBottom: '16px' }}
          >
            NEON PANG
          </h1>
          <p style={{ fontSize: '24px', color: '#06b6d4', marginBottom: '48px' }}>
            SEOUL STYLE PC BANG • KITCHEN 24/7
          </p>
          <div style={{ display: 'flex', gap: '24px', justifyContent: 'center' }}>
            <Link href="/seats">
              <button className="btn-primary">ЗАБРОНИРОВАТЬ МЕСТО</button>
            </Link>
            <Link href="/menu">
              <button className="btn-outline">ОТКРЫТЬ МЕНЮ</button>
            </Link>
          </div>
        </div>
      </div>
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}