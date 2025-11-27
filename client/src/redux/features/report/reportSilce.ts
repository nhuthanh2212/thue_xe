import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { ReportAPI } from "../../../apis/reportAPI";
import type { AxiosError } from "axios";


interface IReport {
  day?: string;
  month?: number;
  year?: number;
  bookingCount: number;
  totalRevenue: number;
  
  fromDate?: string; 
  toDate?: string;   
}

interface IState {
  data: IReport[];
  error: string | null;
  loading: boolean;
  totalCar: number;
  totalUser: number;
  totalPayment: number;
}

const initialState: IState = {
  data: [],
  loading: false,
  error: null,
  totalCar: 0,
  totalUser: 0,
  totalPayment: 0,
};

export const fetchReport = createAsyncThunk(
  "report/fetchReport",
  async (
    { type, year, month, day, fromDate, toDate }: 
      { type?: "day" | "month" | "year"; year?: number; month?: number; day?: string; fromDate?: string; toDate?: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await ReportAPI.fetchReport({ type, year, month, day, fromDate, toDate });
      if (!res.success) throw new Error("Lỗi khi lấy báo cáo");
      return res.data;
    } catch (err: unknown) {
      const axiosErr = err as AxiosError<{ message: string }>;
      return rejectWithValue(axiosErr.response?.data?.message || "Loi Loading Car");
    }
  }
);

//count car user 
export const countCar = createAsyncThunk(
  "report/countCar",
  async (_, { rejectWithValue }) => {
    try {
      const res = await ReportAPI.countCar(); 
      return res.data;  // { totalCar, totalUser }
    } catch (err) {
      const axiosErr = err as AxiosError<{ message: string }>;
      return rejectWithValue(axiosErr.response?.data || "Loi Loading Car");
    }
  }
);

const reportSlice = createSlice({
  name: "report",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchReport.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchReport.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload; 
      })
      .addCase(fetchReport.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
    builder
      .addCase(countCar.pending, (state) => {
        state.loading = true;
      })
      .addCase(countCar.fulfilled, (state, action) => {
        state.loading = false;
        state.totalCar = action.payload.totalCar;
        state.totalUser = action.payload.totalUser;
        state.totalPayment = action.payload.totalPayment;
      })
      .addCase(countCar.rejected, (state) => {
        state.loading = false;
      });
    },
});

export default reportSlice.reducer;
