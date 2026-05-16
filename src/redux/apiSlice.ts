// src/redux/apiSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import { dependencies } from '../dependecies';

const { apiService } = dependencies;

export const fetchExternalUsers = createAsyncThunk('api/fetchUsers', async () => {
  return await apiService.getExternalUsers();
});

const apiSlice = createSlice({
  name: 'apiData',
  initialState: { data: [], loading: false },
  reducers: {
    clearData: (state) => { state.data = []; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchExternalUsers.pending, (state) => { state.loading = true; })
      .addCase(fetchExternalUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchExternalUsers.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { clearData } = apiSlice.actions;
export default apiSlice.reducer;