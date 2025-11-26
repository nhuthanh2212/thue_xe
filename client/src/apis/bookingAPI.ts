import axios from "axios";
import type { IBooking } from "../redux/features/booking/bookingSlice";

const BASE_URL = "http://localhost:3000";

interface CreateBookingResponse {
  success: boolean;
  booking: IBooking;
  payment?: {
    id: string;
    status: number;
    method: number;
  };
}
export const BookingAPI = {
  getBookingByUser: async (user_id: string): Promise<{ success: boolean; data: IBooking[] }> => {
    const response = await axios.get(`${BASE_URL}/booking/booking`, {
      params: { user_id }, // gửi query đúng chuẩn
    });
    return response.data;
  },
  getNhanXeByUser: async (user_id: string): Promise<{ success: boolean; data: IBooking[] }> => {
    const response = await axios.get(`${BASE_URL}/booking/nhan-xe`, {
      params: { user_id }, // gửi query đúng chuẩn
    });
    return response.data;
  },
  createBooking: async (payload: { orderId: string; extraData: string, email: string }): Promise<CreateBookingResponse> => {
    const response = await axios.post(`${BASE_URL}/booking/booking-success`, payload);
    return response.data;
  },
  submitRating: async (data: { user_id: string; car_id: string; rating: number; comment: string }) => {
    const response = await axios.post(`${BASE_URL}/booking/rating-comment`, data);
    return response.data;
  },
};
