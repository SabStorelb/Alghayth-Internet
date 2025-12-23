import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface LoyaltyReward {
  id: string;
  title: string;
  description: string;
  pointsRequired: number;
  image: string;
}

interface LoyaltyState {
  points: number;
  rewards: LoyaltyReward[];
  isLoading: boolean;
}

const initialState: LoyaltyState = {
  points: 250,
  rewards: [],
  isLoading: false,
};

const loyaltySlice = createSlice({
  name: 'loyalty',
  initialState,
  reducers: {
    setPoints: (state, action: PayloadAction<number>) => {
      state.points = action.payload;
    },
    addPoints: (state, action: PayloadAction<number>) => {
      state.points += action.payload;
    },
    redeemReward: (state, action: PayloadAction<number>) => {
      state.points -= action.payload;
    },
    setRewards: (state, action: PayloadAction<LoyaltyReward[]>) => {
      state.rewards = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const { setPoints, addPoints, redeemReward, setRewards, setLoading } = loyaltySlice.actions;
export default loyaltySlice.reducer;
