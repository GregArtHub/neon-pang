'use client';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { CheckCircle } from 'lucide-react';

export default function OrderSuccessPage() {
  return (
    <>
      <Navbar />
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0a0a0a, #1a0a2e)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: '100px', height: '100px', background: 'linear-gradient(135deg, #22c55e, #06b6d4)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <CheckCircle size={50} color="white" />
          </div>
          <h1 className="neon-text" style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '16px' }}>Заказ оформлен!</h1>
          <p style={{ fontSize: '20px', color: '#9ca3af', marginBottom: '32px' }}>Спасибо за ваш заказ!</p>
          <Link href="/menu">
            <button className="btn-primary">Заказать ещё</button>
          </Link>
        </div>
      </div>
    </>
  );
}