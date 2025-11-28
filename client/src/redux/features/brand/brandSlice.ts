import { toast } from "react-toastify";

import { createSlice, type PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { brandAPI } from "../../../apis/brandAPI";
import type { AxiosError } from "axios";

export interface IBrand {

  id: string;
  title: string;
  
  thumbnail: string;
 
}

 interface IState  {
    brandList: IBrand[];
    error: string | null;
    isloading: boolean;
    
}


const initialState: IState = {
    brandList: [],
    isloading: false,
    error: null,
};



export const fetchAllBrand = createAsyncThunk(
  "brand/fetchAllBrand",
  async (_, { rejectWithValue }) => {
    try {
      return await brandAPI.getAllBrand();
    } catch (err) {
        const axiosErr = err as AxiosError<{ message: string }>;
        return rejectWithValue(axiosErr.response?.data?.message || "Lấy Danh Sách Hãng Xe Thất Bại");
    }
  }
);

export const createBrand = createAsyncThunk(
  "brand/create",
  async (formData: FormData, { rejectWithValue }) => {
    try {
      return await brandAPI.createBrand(formData);
    } catch (err) {
        const axiosErr = err as AxiosError<{ message: string }>;
        return rejectWithValue(axiosErr.response?.data?.message || "Thêm hãng xe thất bại");
    }
  }
);


export const updateBrand = createAsyncThunk(
  "brand/update",
  async ({ id, formData }: { id: string; formData: FormData }, { rejectWithValue }) => {
    try {
      return await brandAPI.updateBrand(id, formData);
    } catch (err) {
        const axiosErr = err as AxiosError<{ message: string }>;
        return rejectWithValue(axiosErr.response?.data?.message || "Cập nhật hãng xe thất bại");
    }
  }
);


export const deleteBrand = createAsyncThunk(
  "brand/delete",
  async (id: string, { rejectWithValue }) => {
    try {
      return await brandAPI.deleteBrand(id);
    } catch (err) {
        const axiosErr = err as AxiosError<{ message: string }>;
        return rejectWithValue(axiosErr.response?.data?.message || "Xóa hãng xe thất bại");
    }
  }
);

const brandSlice = createSlice({
  name: "brand",
  initialState,
  reducers: {
  },
  extraReducers: (builder) => {
        builder.addCase(
            fetchAllBrand.fulfilled,
            (state: IState, action: PayloadAction<IBrand[]>) => {
                state.brandList = action.payload;
                state.isloading = false;
            }
        );
        builder.addCase(fetchAllBrand.rejected, (state: IState, action) => {
            state.isloading = false;
            state.error = action.payload as string;
            toast.error(state.error);
            }
        );
        builder.addCase(fetchAllBrand.pending, (state: IState) => {
            state.isloading = true;
            }
        );

        builder.addCase(createBrand.fulfilled, (state, action) => {
            state.brandList.push(action.payload.data);
            toast.success("Thêm hãng xe thành công!");
        })
        .addCase(createBrand.rejected, (_, action) => {
            toast.error(action.payload as string);
        });
              
        builder.addCase(updateBrand.fulfilled, (state, action) => {
                const updated = action.payload.data;
                state.brandList = state.brandList.map((item) =>
                item.id === updated.id ? updated : item
            );
            toast.success("Cập Nhật hãng xe thành công!");
        })
        .addCase(updateBrand.rejected, (_, action) => {
            toast.error(action.payload as string);
        });
             
        builder.addCase(deleteBrand.fulfilled, (state, action) => {
            const id = action.payload.id;
            state.brandList = state.brandList.filter((item) => item.id !== id);
            toast.success("Xóa hãng xe thành công!");
        })
        .addCase(deleteBrand.rejected, (_, action) => {
            toast.error(action.payload as string);
        });
    },
});

export default brandSlice.reducer;
