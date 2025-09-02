// slices/userSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchUser = createAsyncThunk('user/fetch', async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users/1');
  return res.json();
});

const userSlice = createSlice({
  name: 'user',
  initialState: { data: null, status: 'idle' },
  reducers: {},
  extraReducers: builder => {
    builder.addCase(fetchUser.pending, (state) => { state.status = 'loading' });
    builder.addCase(fetchUser.fulfilled, (state, action) => {
      state.status = 'succeeded'; state.data = action.payload;
    });
    builder.addCase(fetchUser.rejected, (state) => { state.status = 'failed' });
  },
});

export default userSlice.reducer;
