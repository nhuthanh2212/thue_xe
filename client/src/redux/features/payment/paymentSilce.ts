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
  orderId: string | null;
  error: string | null;
}

const initialState: PaymentState = {
  loading: false,
  payUrl: null,
  qrCodeUrl: null,
  deeplink: null,
  orderId: null,
  error: null,
};

export const createPayMentMomo = createAsyncThunk<
  CreatePaymentResponse,
  BookingInfo,
  { rejectValue: string }
>("payment/createPayMentMomo", async (bookingInfo, { rejectWithValue }) => {
  try {
    return await PaymentAPI.createPaymentMomo(bookingInfo);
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
      state.orderId = null;
      state.qrCodeUrl = null;
      state.deeplink = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(createPayMentMomo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createPayMentMomo.fulfilled, (state, action: PayloadAction<CreatePaymentResponse>) => {
        state.loading = false;
        state.payUrl = action.payload.payUrl;
        state.qrCodeUrl = action.payload.qrCodeUrl;
        state.deeplink = action.payload.deeplink;
        state.orderId = action.payload.orderId;

      })
      .addCase(createPayMentMomo.rejected, (state, action: PayloadAction<string | undefined>) => {
        state.loading = false;
        state.error = action.payload as string;
        toast.error(state.error);
      });
  },
});

export const { resetPayment } = paymentSlice.actions;
export default paymentSlice.reducer;
