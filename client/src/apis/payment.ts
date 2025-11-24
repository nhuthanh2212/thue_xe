import axios from "axios";
import type { BookingInfo } from "../redux/features/booking/bookingSlice";

const BASE_URL = "http://localhost:3000";

export interface CreatePaymentResponse {
  success: boolean;
  paymentId: string;
  payUrl: string;
  bookingId: string;
  qrCodeUrl: string;
  deeplink: string;
}

export const PaymentAPI = {
  bookingWithPayment: async (bookingInfo: BookingInfo): Promise<CreatePaymentResponse> => {
    const response = await axios.post<CreatePaymentResponse>(
      `${BASE_URL}/booking/bookingPayment`,
      bookingInfo,
      { headers: { "Content-Type": "application/json" } }
    );
    return response.data;
  },
};
