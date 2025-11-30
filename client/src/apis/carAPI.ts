import axios from "axios"
import qs from "qs";
import type { ApiResponse, ICar } from "../redux/features/AdminCar/ManageCarSlice";

const BASE_URL = "http://localhost:3000";

export const CarAPI = {
    getAllCar: async (params: Record<string, string | number | Array<string | number>> = {}) => {
      const response = await axios.get(`${BASE_URL}/cars`,{params: params});
      return response.data.data;
  },
    getTopCar: async (params: Record<string, string | number | Array<string | number>> = {}) => {
      const response = await axios.get(`${BASE_URL}/cars/top-car`, { params: params});
      return response.data.data;
    },
    getSearchCar: async (params = {}) => {
      const response = await axios.get(`${BASE_URL}/cars/tim-xe`, {
        params: params,
        paramsSerializer: (params) =>
          qs.stringify(params, { arrayFormat: "repeat" }) 
        
      });
      return response.data;
  },
  getCarBySlug: async ({ slug, _page = 1, _limit = 5 }: { slug: string; _page?: number; _limit?: number }) => {
      const response = await axios.get(`${BASE_URL}/cars/chi-tiet-xe/${slug}`, {
          params: { _page, _limit } 
      });
      return response.data;
  },

  getAllCarAdmin: async (): Promise<ApiResponse<ICar[]>> => {
    const res = await axios.get(`${BASE_URL}/cars/listCar`);
    return res.data;
  },

  createCar: async (formData: FormData): Promise<ApiResponse<ICar>> => {
    const res = await axios.post(`${BASE_URL}/cars`, formData);
    return res.data;
  },

  updateCar: async (
    id: string,
    formData: FormData
  ): Promise<ApiResponse<ICar>> => {
    const res = await axios.put(`${BASE_URL}/cars/${id}`, formData);
    return res.data;
  },

  deleteCar: async (id: string): Promise<ApiResponse<ICar>> => {
    const res = await axios.delete(`${BASE_URL}/cars/${id}`);
    return res.data;
  },

}