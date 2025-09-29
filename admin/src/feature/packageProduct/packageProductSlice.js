import { createSlice, createAsyncThunk, createAction } from "@reduxjs/toolkit";
import packageProductService from "./packageProductService";

export const addPackage = createAsyncThunk(
  "package/add-package",
  async (data, thunkAPI) => {
    try {
      return await packageProductService.createPackage(data);
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const getAllPackage = createAsyncThunk(
  "package/get-all-package",
  async (_, thunkAPI) => {
    try {
      return await packageProductService.getAllPackage();
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const getPackage = createAsyncThunk(
  "package/get-package",
  async (id, thunkAPI) => {
    try {
      return await packageProductService.getPackage(id);
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

// Thunk để cập nhật số lượng
export const updateQuantity = createAsyncThunk(
  "package/updateQuantity",
  async ({ packageId, historyId, newQuantity }, thunkAPI) => {
    try {
      return await packageProductService.updateQuantity(
        packageId,
        historyId,
        newQuantity
      );
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

// Thunk để xóa mục lịch sử
export const deleteHistoryItem = createAsyncThunk(
  "package/deleteHistoryItem",
  async ({ packageId, historyId }, thunkAPI) => {
    try {
      return await packageProductService.deleteHistoryItem(
        packageId,
        historyId
      );
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const resetState = createAction("Reset_all");

const initialState = {
  packages: [],
  APackage: "",
  createPackage: "",
  isError: false,
  isLoading: false,
  isSuccess: false,
  message: "",
  history: [],
};

export const brandSlice = createSlice({
  name: "package",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Các case cho các action
    builder
      .addCase(addPackage.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addPackage.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.message = "Create package successfully";
        state.createPackage = action.payload;
      })
      .addCase(addPackage.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.error.message;
      });

    builder
      .addCase(getAllPackage.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllPackage.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.packages = action.payload;
      })
      .addCase(getAllPackage.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.error.message;
      });

    builder
      .addCase(getPackage.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getPackage.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.APackage = action.payload;
        state.history = action.payload.packageProduct.history;
        state.packages = action.payload.packageProduct;
      })
      .addCase(getPackage.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.error.message;
      });

    // Case cho updateQuantity
    builder
      .addCase(updateQuantity.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateQuantity.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.message = "Update quantity successfully";
        state.APackage = action.payload;
      })
      .addCase(updateQuantity.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.error.message;
      });

    // Case cho deleteHistoryItem
    builder
      .addCase(deleteHistoryItem.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteHistoryItem.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.message = "Delete history item successfully";
        state.history = action.payload.packageProduct.history;
      })
      .addCase(deleteHistoryItem.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
        state.message = action.error.message;
      });

    builder.addCase(resetState, () => initialState);
  },
});

export default brandSlice.reducer;
