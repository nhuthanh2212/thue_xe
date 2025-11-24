import { createSlice, type PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { BookingAPI } from "../../../apis/bookingAPI";
import type { AxiosError } from "axios";

export interface BookingInfo {
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  days: number;
  total: number;
  address: string;
  carId?: string;
  carName?: string;
  pricePerDay: number;
  thumbnail?: string;
  carSlug?: string;
  vat: number;
  totalWithVat: number;
  deposit: number;
  giuCho: number;
}

export interface IBooking {
  id: string;
  start_date: string;
  end_date: string;
  address: string;
  status: number;
  total_amount: number;
  deposit: number;
  giucho: number;
}

interface GetBooking {
  success: boolean;
  data: IBooking[];
}

export interface BookingState {
  bookingInfo: BookingInfo | null;
  userBookings: IBooking[];
  loading: boolean;
  error: string | null;
}

const initialState: BookingState = {
  bookingInfo: null,
  userBookings: [],
  loading: false,
  error: null,
};


export const getBooking = createAsyncThunk<
  GetBooking,
  string,
  { rejectValue: string }
>(
  "booking/getBookingByUser",
  async (user_id: string, { rejectWithValue }) => {
    try {
      const res = await BookingAPI.getBookingByUser(user_id); // <-- đúng API
      return res;
    } catch (err) {
      const axiosErr = err as AxiosError<{ message: string }>;
      return rejectWithValue(
        axiosErr.response?.data?.message || "Lấy danh sách booking thất bại"
      );
    }
  }
);

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    saveBookingInfo: (state, action: PayloadAction<BookingInfo>) => {
      state.bookingInfo = action.payload;
    },
    clearBooking: (state) => {
      state.bookingInfo = null;
      state.userBookings = [];
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getBooking.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getBooking.fulfilled, (state, action) => {
        state.loading = false;
        state.userBookings = action.payload.data;
      })
      .addCase(getBooking.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Lỗi không xác định";
      });
  },
});

export const { saveBookingInfo, clearBooking } = bookingSlice.actions;
export default bookingSlice.reducer;
