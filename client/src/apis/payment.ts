import axios from "axios";
import type { BookingInfo } from "../redux/features/booking/bookingSlice";

const BASE_URL = "http://localhost:3000";

export interface CreatePaymentResponse {
  
  orderId: string;
  payUrl: string;
 
  qrCodeUrl: string;
  deeplink: string;
}

export const PaymentAPI = {
  createPaymentMomo: async (bookingInfo: BookingInfo): Promise<CreatePaymentResponse> => {
    const response = await axios.post<CreatePaymentResponse>(
      `${BASE_URL}/booking/create-payment-momo`,
      bookingInfo,
      { headers: { "Content-Type": "application/json" } }
    );
    return response.data;
  },
};
