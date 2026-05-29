'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import SeatMap from '@/components/SeatMap';
import Cart from '@/components/Cart';

export default function SeatsPage() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      <SeatMap />
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}