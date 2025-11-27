import axios from "axios"
import type{  IUserProfile, ApiResponse} from "../redux/features/user/userSlice";


const BASE_URL = "http://localhost:3000";



export const account = {
    loginUser: async ( credentials: { email: string; password: string}) => {
      const response = await axios.post(`${BASE_URL}/auth/login`, credentials);
      return response.data;
  },
  registerUser: async (userData: { email: string; password: string; confirmpassword: string}) => {
    const response = await axios.post(`${BASE_URL}/auth/register`, userData);
    return response.data;
  },
   verifyEmail: async (token: string) => {
    const response = await axios.get(`${BASE_URL}/auth/verify-email?token=${token}`);
    return response.data;
  },
  sendEmailOTP: async (userData: { email: string; }) => {
    const response = await axios.post(`${BASE_URL}/auth/sendEmail-OTP`, userData);
    return response.data;
  },
  resetPassword: async (userData: { email: string, otp: string; password: string; confirmpassword: string}) => {
    const response = await axios.post(`${BASE_URL}/auth/reset-password`, userData);
    return response.data;
  },
  getProfile: async (token: string): Promise<ApiResponse<IUserProfile>> => {
    const response = await axios.get(`${BASE_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  createProfile: async (formData: FormData, token: string): Promise<ApiResponse<IUserProfile>> => {
    const response = await axios.post(`${BASE_URL}/auth/createProfile`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data", 
  },
    });
    return response.data;
  },

  updateProfile: async (formData: FormData, token: string): Promise<ApiResponse<IUserProfile>> => {
    const response = await axios.put(`${BASE_URL}/auth/putProfile`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data", 
      },
    });
    return response.data;
  },
  getAlUserAdmin: async (): Promise<ApiResponse<IUserProfile[]>> => {
    const response = await axios.get(`${BASE_URL}/auth/getAllUser`);
    return response.data;
  },
  activeUser: async (id: string): Promise<ApiResponse<IUserProfile[]>> => {
    const response = await axios.put(`${BASE_URL}/auth/activeUser/${id}`);
    return response.data;
  },
  unActiveUser: async (id: string): Promise<ApiResponse<IUserProfile[]>> => {
    const response = await axios.put(`${BASE_URL}/auth/unActiveUser/${id}`);
    return response.data;
  },
  deleteUser: async (id: string): Promise<ApiResponse<IUserProfile[]>> => {
    const response = await axios.delete(`${BASE_URL}/auth/daleteUser/${id}`);
    return response.data;
  },
}  