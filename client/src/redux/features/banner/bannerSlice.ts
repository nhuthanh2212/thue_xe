import { toast } from "react-toastify";

import { createSlice, type PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { bannerAPI } from "../../../apis/bannerAPI";
import type { AxiosError } from "axios";

export interface IBanner {

  id: string;
  title: string;
  
  thumbnail: string;
 
}

 interface IState  {
    bannerList: IBanner[];
    error: string | null;
    
    loading: boolean;
    
}


const initialState: IState = {
    bannerList: [],
    loading: false,
    error: null,
};



export const fetchAllBanner = createAsyncThunk(
  "banner/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      return await bannerAPI.getAllBanner();
    } catch (err) {
        const axiosErr = err as AxiosError<{ message: string }>;
        return rejectWithValue(axiosErr.response?.data?.message || "Lấy Danh Sách Banner Thất Bại");
    }
  }
);

export const createBanner = createAsyncThunk(
  "banner/create",
  async (formData: FormData, { rejectWithValue }) => {
    try {
      return await bannerAPI.createBanner(formData);
    } catch (err) {
        const axiosErr = err as AxiosError<{ message: string }>;
        return rejectWithValue(axiosErr.response?.data?.message || "Thêm Banner thất bại");
    }
  }
);

// Cập nhật banner (có ảnh)
export const updateBanner = createAsyncThunk(
  "banner/update",
  async ({ id, formData }: { id: string; formData: FormData }, { rejectWithValue }) => {
    try {
      return await bannerAPI.updateBanner(id, formData);
    } catch (err) {
        const axiosErr = err as AxiosError<{ message: string }>;
        return rejectWithValue(axiosErr.response?.data?.message || "Cập nhật banner thất bại");
    }
  }
);

// Xóa banner
export const deleteBanner = createAsyncThunk(
  "banner/delete",
  async (id: string, { rejectWithValue }) => {
    try {
      return await bannerAPI.deleteBranner(id);
    } catch (err) {
        const axiosErr = err as AxiosError<{ message: string }>;
        return rejectWithValue(axiosErr.response?.data?.message || "Xóa banner thất bại");
    }
  }
);


const bannerSlice = createSlice({
  name: "banner",
  initialState,
  reducers: {
  },
  extraReducers: (builder) => {
        builder.addCase(
            fetchAllBanner.fulfilled,
            (state: IState, action: PayloadAction<IBanner[]>) => {
                state.bannerList = action.payload;
                state.loading = false;
            }
        );
        builder.addCase(fetchAllBanner.rejected, (state: IState, action) => {
            state.loading = false;
            state.error = action.payload as string;
            toast.error(state.error);
            
            }
        );
        builder.addCase(fetchAllBanner.pending, (state: IState) => {
            state.loading = true;
            }
        );

        builder.addCase(createBanner.fulfilled, (state, action) => {
            state.bannerList.push(action.payload.data);
            toast.success("Thêm banner thành công!");
        })
        .addCase(createBanner.rejected, (_, action) => {
              toast.error(action.payload as string);
        });
      
        builder.addCase(updateBanner.fulfilled, (state, action) => {
            const updated = action.payload.data;
            state.bannerList = state.bannerList.map((item) =>
                item.id === updated.id ? updated : item
            );
            toast.success("Cập Nhật banner thành công!");
        })
        .addCase(updateBanner.rejected, (_, action) => {
              toast.error(action.payload as string);
        });
     
        builder.addCase(deleteBanner.fulfilled, (state, action) => {
            const id = action.payload.id;
            state.bannerList = state.bannerList.filter((item) => item.id !== id);
            toast.success("Xóa banner thành công!");
          })
        .addCase(deleteBanner.rejected, (_, action) => {
              toast.error(action.payload as string);
        });
    },
});

export default bannerSlice.reducer;
