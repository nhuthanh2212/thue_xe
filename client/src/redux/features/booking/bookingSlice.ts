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

export interface ICar {
  carName: string;
  car_slug: string;
  thumbnail: string;
}

export interface IBooking {
  id: string;
  car_id: string;
  start_date: string;
  end_date: string;
  address: string;
  status: number;
  total_amount: number;
  deposit: number;
  giucho: number;
  Car: ICar; 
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
  success: boolean;
}

const initialState: BookingState = {
  bookingInfo: null,
  userBookings: [],
  loading: false,
  error: null,
  success: false,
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
        axiosErr.response?.data?.message || "Lấy danh sách đặt xe thất bại"
      );
    }
  }
);

export const getNhanXeByUser = createAsyncThunk<
  GetBooking,
  string,
  { rejectValue: string }
>(
  "booking/getNhanXeByUser",
  async (user_id: string, { rejectWithValue }) => {
    try {
      const res = await BookingAPI.getNhanXeByUser(user_id); // <-- đúng API
      return res;
    } catch (err) {
      const axiosErr = err as AxiosError<{ message: string }>;
      return rejectWithValue(
        axiosErr.response?.data?.message || "Lấy danh sách đặt xe thất bại"
      );
    }
  }
);

export const createBookingAfterPayment = createAsyncThunk(
  "booking/createBookingAfterPayment",
  async (payload: { orderId: string; extraData: string, email: string}, { rejectWithValue }) => {
    try {
      const res = await BookingAPI.createBooking(payload);
      return res.booking; // hoặc res.data.booking tùy backend
    } catch (err) {
      const axiosErr = err as AxiosError<{ message: string }>;
      return rejectWithValue(
        axiosErr.response?.data?.message || "Đặt xe thất bại"
      );
    }
  }
);

export const submitRating = createAsyncThunk(
  "rating/submitRating",
  async (
    data: { user_id: string; car_id: string; rating: number; comment: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await BookingAPI.submitRating( data);
      return res;
    } catch (err) {
      const axiosErr = err as AxiosError<{ message: string }>;
      return rejectWithValue(
        axiosErr.response?.data?.message || "Đánh giá thất bại"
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
    resetRatingState: (state) => {
      state.success = false;
      state.error = null;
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
    builder
      .addCase(getNhanXeByUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getNhanXeByUser.fulfilled, (state, action) => {
        state.loading = false;
        state.userBookings = action.payload.data; // ← dữ liệu trả về
      })
      .addCase(getNhanXeByUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Lỗi khi tải danh sách xe chờ nhận";
      });
    builder
      .addCase(createBookingAfterPayment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createBookingAfterPayment.fulfilled, (state, action) => {
        state.loading = false;
        state.userBookings.push(action.payload);
      })
      .addCase(createBookingAfterPayment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string || "Lỗi không xác định";
      });

    builder
      .addCase(submitRating.pending, (state) => {
        state.loading = true;
      })
      .addCase(submitRating.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(submitRating.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { saveBookingInfo, clearBooking, resetRatingState } = bookingSlice.actions;
export default bookingSlice.reducer;
