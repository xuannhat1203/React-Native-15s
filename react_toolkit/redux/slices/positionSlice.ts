import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

export interface Position {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  address?: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

interface PositionState {
  positions: Position[];
  loading: boolean;
  error: string | null;
  selectedPosition: Position | null;
}

const initialState: PositionState = {
  positions: [],
  loading: false,
  error: null,
  selectedPosition: null,
};

// Async thunks
export const fetchPositions = createAsyncThunk(
  'positions/fetchPositions',
  async () => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    return [
      {
        id: '1',
        name: 'Hồ Gươm',
        latitude: 21.0285,
        longitude: 105.8542,
        address: 'Hoàn Kiếm, Hà Nội',
        description: 'Hồ nước nổi tiếng ở trung tâm Hà Nội',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: '2',
        name: 'Chợ Bến Thành',
        latitude: 10.7720,
        longitude: 106.6983,
        address: 'Quận 1, TP.HCM',
        description: 'Chợ nổi tiếng ở trung tâm TP.HCM',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];
  }
);

export const addPosition = createAsyncThunk(
  'positions/addPosition',
  async (position: Omit<Position, 'id' | 'createdAt' | 'updatedAt'>) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    const newPosition: Position = {
      ...position,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    return newPosition;
  }
);

export const updatePosition = createAsyncThunk(
  'positions/updatePosition',
  async (position: Position) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    const updatedPosition: Position = {
      ...position,
      updatedAt: new Date().toISOString(),
    };
    return updatedPosition;
  }
);

export const deletePosition = createAsyncThunk(
  'positions/deletePosition',
  async (id: string) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    return id;
  }
);

const positionSlice = createSlice({
  name: 'positions',
  initialState,
  reducers: {
    setSelectedPosition: (state, action: PayloadAction<Position | null>) => {
      state.selectedPosition = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch positions
      .addCase(fetchPositions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPositions.fulfilled, (state, action) => {
        state.loading = false;
        state.positions = action.payload;
      })
      .addCase(fetchPositions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch positions';
      })
      // Add position
      .addCase(addPosition.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addPosition.fulfilled, (state, action) => {
        state.loading = false;
        state.positions.push(action.payload);
      })
      .addCase(addPosition.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to add position';
      })
      // Update position
      .addCase(updatePosition.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updatePosition.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.positions.findIndex(p => p.id === action.payload.id);
        if (index !== -1) {
          state.positions[index] = action.payload;
        }
      })
      .addCase(updatePosition.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update position';
      })
      // Delete position
      .addCase(deletePosition.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deletePosition.fulfilled, (state, action) => {
        state.loading = false;
        state.positions = state.positions.filter(p => p.id !== action.payload);
      })
      .addCase(deletePosition.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to delete position';
      });
  },
});

export const { setSelectedPosition, clearError } = positionSlice.actions;
export default positionSlice.reducer;
