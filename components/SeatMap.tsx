'use client';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addBooking } from '@/store/bookingSlice';
import { RootState } from '@/store/store';

const seats = Array.from({ length: 40 }, (_, i) => i + 1);

export default function SeatMap() {
  const [selectedSeat, setSelectedSeat] = useState<number | null>(null);
  const [duration, setDuration] = useState(2);
  const [message, setMessage] = useState('');
  const dispatch = useDispatch();
  const bookings = useSelector((state: RootState) => state.bookings.bookings);
  const isOccupied = (seatId: number) => bookings.some((b) => b.seatId === seatId);

  const bookSeat = () => {
    if (!selectedSeat) return;
    dispatch(addBooking({ seatId: selectedSeat, time: new Date().toISOString(), duration }));
    setMessage(`Место ${selectedSeat} забронировано на ${duration} часа`);
    setTimeout(() => setMessage(''), 3000);
    setSelectedSeat(null);
  };

  return (
    <div style={{ paddingTop: '100px', paddingBottom: '48px', paddingLeft: '24px', paddingRight: '24px' }}>
      <h2 className="neon-text" style={{ fontSize: '48px', fontWeight: 'bold', textAlign: 'center', marginBottom: '48px' }}>Выбери свой трон</h2>
      {message && <div className="toast">{message}</div>}
      <div className="seats-grid">
        {seats.map((seat) => (
          <button
            key={seat}
            onClick={() => !isOccupied(seat) && setSelectedSeat(seat)}
            className={`seat ${isOccupied(seat) ? 'seat-occupied' : selectedSeat === seat ? 'seat-selected' : 'seat-free'}`}
          >
            {seat}
          </button>
        ))}
      </div>
      {selectedSeat && (
        <div className="modal">
          <h3 style={{ fontSize: '24px', marginBottom: '16px' }}>Место {selectedSeat}</h3>
          <select value={duration} onChange={(e) => setDuration(Number(e.target.value))}>
            {[1, 2, 3, 4, 5].map((h) => (
              <option key={h} value={h}>{h} часа</option>
            ))}
          </select>
          <button className="btn-primary" style={{ width: '100%' }} onClick={bookSeat}>
            Забронировать
          </button>
        </div>
      )}
    </div>
  );
}