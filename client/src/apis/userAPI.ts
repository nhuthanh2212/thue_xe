import axios from "axios"



const BASE_URL = "http://localhost:3000";

export interface IUserProfile {
  id?: string;
  fullname: string;
  phone: string;
  address: string;
  cccd: string;
 
}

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
  getProfile: async (token: string): Promise<{ success: boolean; data: IUserProfile }> => {
    const response = await axios.get(`${BASE_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  createProfile: async (data: IUserProfile, token: string): Promise<{ success: boolean; data: IUserProfile }> => {
    const response = await axios.post(`${BASE_URL}/auth/createProfile`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  updateProfile: async (data: IUserProfile, token: string): Promise<{ success: boolean; data: IUserProfile }> => {
    const response = await axios.put(`${BASE_URL}/auth/putProfile`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },
}  