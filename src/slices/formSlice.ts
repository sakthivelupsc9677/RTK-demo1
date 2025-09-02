// slices/formSlice.ts
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

type FormState = { name: string; email: string };

const formSlice = createSlice({
  name: 'form',
  initialState: { name: '', email: '' } as FormState,
  reducers: {
    updateField: (state, action: PayloadAction<{ field: string; value: string }>) => {
      (state as any)[action.payload.field] = action.payload.value;
    },
  },
});

export const { updateField } = formSlice.actions;
export default formSlice.reducer;
