import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Person } from '../features/Person/domain/entities/Person';

import { dependencies } from '../dependecies';

interface PersonState {
  list: Person[];
  loading: boolean;
  error: string | null;
}

const initialState: PersonState = {
  list: [],
  loading: false,
  error: null,
};


const { personRepo } = dependencies;

//Acciones, llaman a la capa data y esperan respuesta para proseguir

export const fetchPersonsAction = createAsyncThunk(
  'person/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await personRepo.getAll();
    } catch (error) {
      return rejectWithValue('Error al obtener personas');
    }
  }
);

export const savePersonAction = createAsyncThunk(
  'person/save',
  async (person: Person, { rejectWithValue }) => {
    try {
      await personRepo.save(person);
      return person;
    } catch (error) {
      return rejectWithValue('Error al guardar');
    }
  }
);

export const updatePersonAction = createAsyncThunk(
  'person/update',
  async (person: Person, { rejectWithValue }) => {
    try {
      await personRepo.update(person);
      return person;
    } catch (error) {
      return rejectWithValue('Error al actualizar');
    }
  }
);

export const deletePersonAction = createAsyncThunk(
  'person/delete',
  async (id: string, { rejectWithValue }) => {
    try {
      await personRepo.delete(id);
      return id;
    } catch (error) {
      return rejectWithValue('Error al eliminar');
    }
  }
);

// --- 3. EL SLICE ---
const personSlice = createSlice({
  name: 'person',
  initialState,
  reducers: {
    clearPersonError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchPersonsAction.pending, (state) => { state.loading = true; })
      .addCase(fetchPersonsAction.fulfilled, (state, action: PayloadAction<Person[]>) => {
        state.loading = false;
        state.list = action.payload;
      })
      // Save
      .addCase(savePersonAction.fulfilled, (state, action: PayloadAction<Person>) => {
        state.list.push(action.payload);
      })
      // Update
      .addCase(updatePersonAction.fulfilled, (state, action: PayloadAction<Person>) => {
        const index = state.list.findIndex(p => p.id === action.payload.id);
        if (index !== -1) {
          state.list[index] = action.payload;
        }
      })
      // Delete
      .addCase(deletePersonAction.fulfilled, (state, action: PayloadAction<string>) => {
        state.list = state.list.filter(p => p.id !== action.payload);
      })
      // Manejo de Errores Global (Opcional)
      .addMatcher(
        (action) => action.type.endsWith('/rejected'),
        (state, action: any) => {
          state.loading = false;
          state.error = action.payload as string;
        }
      );
  },
});

export const { clearPersonError } = personSlice.actions;
export default personSlice.reducer;