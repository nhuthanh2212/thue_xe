import axios from "axios";
import type { IBooking } from "../redux/features/booking/bookingSlice";

const BASE_URL = "http://localhost:3000";

export const BookingAPI = {
  getBookingByUser: async (user_id: string): Promise<{ success: boolean; data: IBooking[] }> => {
    const response = await axios.get(`${BASE_URL}/booking/booking`, {
      params: { user_id }, // gửi query đúng chuẩn
    });
    return response.data;
  },
};
