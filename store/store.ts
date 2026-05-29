import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import bookingReducer from './bookingSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    bookings: bookingReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;