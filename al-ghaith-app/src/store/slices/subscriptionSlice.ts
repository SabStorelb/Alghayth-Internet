import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Subscription {
  id: string;
  packageName: string;
  speed: string;
  price: number;
  renewalDate: string;
  autoRenew: boolean;
}

interface SubscriptionState {
  current: Subscription | null;
  isLoading: boolean;
}

const initialState: SubscriptionState = {
  current: {
    id: '1',
    packageName: '50 Mbps Package',
    speed: '50 Mbps',
    price: 50,
    renewalDate: '2026-01-01',
    autoRenew: true,
  },
  isLoading: false,
};

const subscriptionSlice = createSlice({
  name: 'subscription',
  initialState,
  reducers: {
    setSubscription: (state, action: PayloadAction<Subscription>) => {
      state.current = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    toggleAutoRenew: (state) => {
      if (state.current) {
        state.current.autoRenew = !state.current.autoRenew;
      }
    },
  },
});

export const { setSubscription, setLoading, toggleAutoRenew } = subscriptionSlice.actions;
export default subscriptionSlice.reducer;
