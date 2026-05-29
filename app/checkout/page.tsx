'use client';
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store/store';
import { clearCart } from '@/store/cartSlice';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { ArrowLeft, CreditCard, Wallet } from 'lucide-react';

export default function CheckoutPage() {
  const cart = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      dispatch(clearCart());
      window.location.href = '/order-success';
    }, 2000);
  };

  if (cart.length === 0) {
    return (
      <>
        <Navbar />
        <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0a0a0a, #1a0a2e)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '80px', marginBottom: '20px' }}>🛒</div>
            <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '16px' }}>Корзина пуста</h1>
            <Link href="/menu">
              <button className="btn-primary">В меню</button>
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0a0a0a, #1a0a2e)', paddingTop: '100px', paddingBottom: '60px', paddingLeft: '24px', paddingRight: '24px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <Link href="/menu" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#06b6d4', marginBottom: '30px', textDecoration: 'none' }}>
            <ArrowLeft size={20} /> Назад в меню
          </Link>

          <h1 className="neon-text" style={{ fontSize: '42px', fontWeight: 'bold', textAlign: 'center', marginBottom: '40px' }}>Оформление заказа</h1>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
            {/* Левая колонка - заказ */}
            <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '24px', padding: '24px', border: '1px solid rgba(6,182,212,0.3)' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>Ваш заказ</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                {cart.map((item) => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <span>{item.name} × {item.quantity}</span>
                    <span style={{ color: '#06b6d4', fontWeight: 'bold' }}>{item.price * item.quantity} ₽</span>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: '1px solid rgba(6,182,212,0.3)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', fontSize: '20px', fontWeight: 'bold' }}>
                <span>Итого ({itemCount} товаров):</span>
                <span style={{ color: '#06b6d4' }}>{total} ₽</span>
              </div>
            </div>

            {/* Правая колонка - оплата */}
            <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '24px', padding: '24px', border: '1px solid rgba(6,182,212,0.3)' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CreditCard size={24} /> Способ оплаты
              </h2>

              <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                <button
                  onClick={() => setPaymentMethod('card')}
                  style={{
                    flex: 1,
                    padding: '12px',
                    borderRadius: '12px',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    background: paymentMethod === 'card' ? 'linear-gradient(135deg, #ec4899, #06b6d4)' : 'rgba(255,255,255,0.1)',
                    color: 'white',
                  }}
                >
                  💳 Карта
                </button>
                <button
                  onClick={() => setPaymentMethod('cash')}
                  style={{
                    flex: 1,
                    padding: '12px',
                    borderRadius: '12px',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    background: paymentMethod === 'cash' ? 'linear-gradient(135deg, #ec4899, #06b6d4)' : 'rgba(255,255,255,0.1)',
                    color: 'white',
                  }}
                >
                  💵 Наличные
                </button>
              </div>

              {paymentMethod === 'card' ? (
                <form onSubmit={handlePayment}>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#9ca3af' }}>Номер карты</label>
                    <input
                      type="text"
                      placeholder="0000 0000 0000 0000"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      required
                      style={{
                        width: '100%',
                        padding: '14px',
                        borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'rgba(0,0,0,0.5)',
                        color: 'white',
                        fontSize: '16px',
                      }}
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', color: '#9ca3af' }}>Срок</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        required
                        style={{
                          width: '100%',
                          padding: '14px',
                          borderRadius: '12px',
                          border: '1px solid rgba(255,255,255,0.2)',
                          background: 'rgba(0,0,0,0.5)',
                          color: 'white',
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', color: '#9ca3af' }}>CVV</label>
                      <input
                        type="password"
                        placeholder="123"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        required
                        style={{
                          width: '100%',
                          padding: '14px',
                          borderRadius: '12px',
                          border: '1px solid rgba(255,255,255,0.2)',
                          background: 'rgba(0,0,0,0.5)',
                          color: 'white',
                        }}
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={isProcessing}
                    style={{
                      width: '100%',
                      padding: '16px',
                      background: 'linear-gradient(135deg, #22c55e, #06b6d4)',
                      border: 'none',
                      borderRadius: '16px',
                      color: 'white',
                      fontWeight: 'bold',
                      fontSize: '18px',
                      cursor: 'pointer',
                      opacity: isProcessing ? 0.7 : 1,
                    }}
                  >
                    {isProcessing ? 'Обработка...' : `Оплатить ${total} ₽`}
                  </button>
                </form>
              ) : (
                <div style={{ textAlign: 'center' }}>
                  <Wallet size={48} style={{ margin: '0 auto 16px', color: '#06b6d4' }} />
                  <p style={{ marginBottom: '24px', color: '#9ca3af' }}>Вы выбрали оплату наличными</p>
                  <button
                    onClick={() => {
                      setIsProcessing(true);
                      setTimeout(() => {
                        setIsProcessing(false);
                        dispatch(clearCart());
                        window.location.href = '/order-success';
                      }, 1500);
                    }}
                    style={{
                      width: '100%',
                      padding: '16px',
                      background: 'linear-gradient(135deg, #22c55e, #06b6d4)',
                      border: 'none',
                      borderRadius: '16px',
                      color: 'white',
                      fontWeight: 'bold',
                      fontSize: '18px',
                      cursor: 'pointer',
                    }}
                  >
                    Подтвердить заказ
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}