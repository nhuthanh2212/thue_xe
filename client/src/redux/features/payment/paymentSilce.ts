import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import type { AxiosError } from "axios";

import { PaymentAPI, type CreatePaymentResponse } from "../../../apis/payment";
import type { BookingInfo } from "../booking/bookingSlice";
import { toast } from "react-toastify";

export interface PaymentState {
  loading: boolean;
  payUrl: string | null;
  qrCodeUrl: string | null;
  deeplink: string | null;
  bookingId: string | null;
  error: string | null;
}

const initialState: PaymentState = {
  loading: false,
  payUrl: null,
  qrCodeUrl: null,
  deeplink: null,
  bookingId: null,
  error: null,
};

export const createBookingPayment = createAsyncThunk<
  CreatePaymentResponse,
  BookingInfo,
  { rejectValue: string }
>("payment/createBookingPayment", async (bookingInfo, { rejectWithValue }) => {
  try {
    return await PaymentAPI.bookingWithPayment(bookingInfo);
  } catch (err: unknown) {
    const axiosErr = err as AxiosError<{ message: string }>;
    return rejectWithValue(axiosErr.response?.data?.message || "Loi Loading Car");
  }
});

const paymentSlice = createSlice({
  name: "payment",
  initialState,
  reducers: {
    resetPayment(state) {
      state.payUrl = null;
      state.bookingId = null;
      state.qrCodeUrl = null;
      state.deeplink = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(createBookingPayment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createBookingPayment.fulfilled, (state, action: PayloadAction<CreatePaymentResponse>) => {
        state.loading = false;
        state.payUrl = action.payload.payUrl;
        state.qrCodeUrl = action.payload.qrCodeUrl;
        state.deeplink = action.payload.deeplink;
        state.bookingId = action.payload.bookingId;

      })
      .addCase(createBookingPayment.rejected, (state, action: PayloadAction<string | undefined>) => {
        state.loading = false;
        state.error = action.payload as string;
        toast.error(state.error);
      });
  },
});

export const { resetPayment } = paymentSlice.actions;
export default paymentSlice.reducer;
