import { configureStore } from '@reduxjs/toolkit';
import personReducer from './personSlice'; 
import apiReducer from './apiSlice';

export const store = configureStore({
  reducer: {
    person: personReducer,
    apiData: apiReducer,
  },
  
});


// RootState extrae el tipo del estado global
export type RootState = ReturnType<typeof store.getState>;

// AppDispatch extrae el tipo de la función de despacho del store
export type AppDispatch = typeof store.dispatch;