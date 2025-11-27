import { toast } from "react-toastify";
import { createSlice, type PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { cateAPI } from "../../../apis/cateAPI";
import type { AxiosError } from "axios";

export interface Icate {
  id: string;
  title: string;
}

interface IState {
  cateList: Icate[];
  error: string | null;
  loading: boolean;
}

const initialState: IState = {
  cateList: [],
  loading: false,
  error: null,
};

// Fetch all
export const fetchAllCate = createAsyncThunk(
  "cate/fetchAllCate",
  async (_, { rejectWithValue }) => {
    try {
      const res = await cateAPI.getAllCate();
      return res;
    } catch (err) {
      const axiosErr = err as AxiosError<{ message: string }>;
      return rejectWithValue(axiosErr.response?.data?.message || "Lấy danh mục thất bại");
    }
  }
);

// Create
export const createCate = createAsyncThunk(
  "cate/createCate",
  async (title: string, { rejectWithValue }) => {
    try {
      const res = await cateAPI.createCate(title);
      return res;
    } catch (err) {
      const axiosErr = err as AxiosError<{ message: string }>;
      return rejectWithValue(axiosErr.response?.data?.message || "Thêm danh mục thất bại");
    }
  }
);

// Update
export const updateCate = createAsyncThunk(
  "cate/updateCate",
  async (payload: { id: string; title: string }, { rejectWithValue }) => {
    try {
      const res = await cateAPI.updateCate(payload.id, payload.title);
      return res;
    } catch (err) {
      const axiosErr = err as AxiosError<{ message: string }>;
      return rejectWithValue(axiosErr.response?.data?.message || "Cập nhật danh mục thất bại");
    }
  }
);

// Delete
export const deleteCate = createAsyncThunk(
  "cate/deleteCate",
  async (id: string, { rejectWithValue }) => {
    try {
      await cateAPI.deleteCate(id);
      return id;
    } catch (err) {
      const axiosErr = err as AxiosError<{ message: string }>;
      return rejectWithValue(axiosErr.response?.data?.message || "Xóa danh mục thất bại");
    }
  }
);

const cateSlice = createSlice({
  name: "category",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchAllCate.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllCate.fulfilled, (state, action: PayloadAction<Icate[]>) => {
        state.cateList = action.payload;
        state.loading = false;
      })
      .addCase(fetchAllCate.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        toast.error(state.error);
      })
      // Create
      .addCase(createCate.fulfilled, (state, action) => {
        state.cateList.push(action.payload);
        toast.success("Thêm danh mục thành công!");
      })
      .addCase(createCate.rejected, (_, action) => {
        toast.error(action.payload as string);
      })
      // Update
      .addCase(updateCate.fulfilled, (state, action) => {
        const index = state.cateList.findIndex(c => c.id === action.payload.id);
        if (index !== -1) state.cateList[index] = action.payload;
        toast.success("Cập nhật danh mục thành công!");
      })
      .addCase(updateCate.rejected, (_, action) => {
        toast.error(action.payload as string);
      })
      // Delete
      .addCase(deleteCate.fulfilled, (state, action) => {
        state.cateList = state.cateList.filter(u => u.id !== action.payload);
        toast.success("Xóa danh mục thành công!");
      })
      .addCase(deleteCate.rejected, (_, action) => {
        toast.error(action.payload as string);
      });
  },
});

export default cateSlice.reducer;
