import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../api/axios';

// Get all properties
export const getAllProperties = createAsyncThunk(
  'properties/getAll',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const queryString = new URLSearchParams(
        Object.entries(filters).filter(([_, value]) => value !== '')
      ).toString();
      
      const response = await axios.get(`/properties?${queryString}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch properties');
    }
  }
);

// Get property by ID
export const getPropertyById = createAsyncThunk(
  'properties/getById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`/properties/${id}`);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Property not found');
    }
  }
);

const propertySlice = createSlice({
  name: 'properties',
  initialState: {
    properties: [],
    currentProperty: null,
    pagination: null,
    loading: false,
    error: null,
    filters: {
      city: '',
      minPrice: '',
      maxPrice: '',
      configuration: '',
      propertyType: '',
      search: '',
      page: 1,
      limit: 12,
    },
  },
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = {
        city: '',
        minPrice: '',
        maxPrice: '',
        configuration: '',
        propertyType: '',
        search: '',
        page: 1,
        limit: 12,
      };
    },
    clearCurrentProperty: (state) => {
      state.currentProperty = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get all properties
      .addCase(getAllProperties.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllProperties.fulfilled, (state, action) => {
        state.loading = false;
        state.properties = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(getAllProperties.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Get property by ID
      .addCase(getPropertyById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPropertyById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProperty = action.payload;
      })
      .addCase(getPropertyById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setFilters, clearFilters, clearCurrentProperty } = propertySlice.actions;
export default propertySlice.reducer;