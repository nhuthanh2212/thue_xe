
import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import { CarAPI } from "../../../apis/carAPI";
import type { AxiosError } from "axios";
import { toast } from "react-toastify";


export interface ICarImage {
  id: string;
  thumbnail: string;
}

export interface ICar {
  slug: string;
  id: string ;
  carName: string;
  content: string;
  description: string;
  price: number;
  socho: number;
  thumbnail: string;
  loaiXe: number;
  nhienLieu: number;
  cateID: number | string;
  brandID: number | string;
  status?: number;
  CarImages?: ICarImage[];
  Category?: {
    id: string,
    title: string,
  }
  Brand?: {
    id: string,
    title: string,
  }
  
}

interface IState {
  carList: ICar[];
  loading: boolean;
  error: string | null;
}

const initialState: IState = {
  carList: [],
  loading: false,
  error: null,
};


export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}


// GET ALL CAR
export const fetchAllCar = createAsyncThunk<
  ICar[],
  void,
  { rejectValue: string }
>("car/fetchAllCar", async (_, { rejectWithValue }) => {
  try {
    const res = await CarAPI.getAllCarAdmin();
    return res.data;
  } catch (err) {
    const e = err as AxiosError<{ message: string }>;
    return rejectWithValue(e.response?.data?.message || "Không thể tải danh sách xe");
  }
});

// CREATE
export const createCar = createAsyncThunk<
  ICar,
  FormData,
  { rejectValue: string }
>("car/create", async (data, { rejectWithValue }) => {
  try {
    const res = await CarAPI.createCar(data);
    return res.data;
  } catch (err) {
    const e = err as AxiosError<{ message: string }>;
    return rejectWithValue(e.response?.data?.message || "Thêm xe thất bại");
  }
});

// UPDATE
export const updateCar = createAsyncThunk<
  ICar,
  { id: string; data: FormData },
  { rejectValue: string }
>("car/update", async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await CarAPI.updateCar(id, data);
    return res.data;
  } catch (err) {
    const e = err as AxiosError<{ message: string }>;
    return rejectWithValue(e.response?.data?.message || "Cập nhật xe thất bại");
  }
});

// DELETE
export const deleteCar = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>("car/delete", async (id, { rejectWithValue }) => {
  try {
    await CarAPI.deleteCar(id);
    return id;
  } catch (err) {
    const e = err as AxiosError<{ message: string }>;
    return rejectWithValue(e.response?.data?.message || "Xóa xe thất bại");
  }
});


export const CarAdminSlice = createSlice({
  name: "car",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
   
    builder.addCase(fetchAllCar.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(
      fetchAllCar.fulfilled,
      (state, action: PayloadAction<ICar[]>) => {
        state.loading = false;
        state.carList = action.payload;
      }
    );

    builder.addCase(fetchAllCar.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || "Không thể tải danh sách xe";
      toast.error(state.error);
    });

    
    builder.addCase(createCar.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(createCar.fulfilled, (state, action) => {
      state.loading = false;
      state.carList.unshift(action.payload);
      toast.success("Thêm xe thành công!");
    });

    builder.addCase(createCar.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || "Thêm xe thất bại";
      toast.error(state.error);
    });

    
    builder.addCase(updateCar.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(updateCar.fulfilled, (state, action) => {
      state.loading = false;
      const index = state.carList.findIndex((car) => car.id === action.payload.id);
      if (index !== -1) state.carList[index] = action.payload;
      toast.success("Cập nhật xe thành công!");
    });

    builder.addCase(updateCar.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || "Cập nhật xe thất bại";
      toast.error(state.error);
    });

    
    builder.addCase(deleteCar.fulfilled, (state, action) => {
      state.carList = state.carList.filter((c) => c.id !== action.payload);
      toast.success("Xóa xe thành công!");
    });

    builder.addCase(deleteCar.rejected, (state, action) => {
      state.error = action.payload || "Xóa xe thất bại";
      toast.error(state.error);
    });
  },
});

export default CarAdminSlice.reducer;
