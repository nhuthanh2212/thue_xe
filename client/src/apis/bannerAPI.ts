import axios from "axios";

const BASE_URL = "http://localhost:3000";

export const bannerAPI = {
  getAllBanner: async () => {
      const response = await axios.get(`${BASE_URL}/banners`);
      return response.data;
  },
  createBanner: async (formdata: FormData) => {
      const response = await axios.post(`${BASE_URL}/banners/`,formdata);
      return response.data;
  },
  updateBanner: async (id: string, formData: FormData) => {
      const response = await axios.put(`${BASE_URL}/banners/${id}`, formData);
      return response.data;
  },
  deleteBranner: async (id: string) => {
      const response = await axios.delete(`${BASE_URL}/banners/${id}`);
      return response.data;
  },
}