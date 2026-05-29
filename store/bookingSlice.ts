import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Booking {
  seatId: number;
  time: string;
  duration: number;
}

const bookingSlice = createSlice({
  name: 'bookings',
  initialState: { bookings: [] as Booking[] },
  reducers: {
    addBooking: (state, action: PayloadAction<Booking>) => {
      state.bookings.push(action.payload);
    },
  },
});

export const { addBooking } = bookingSlice.actions;
export default bookingSlice.reducer;