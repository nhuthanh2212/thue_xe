import axios  from "axios";


const BASE_URL = "http://localhost:3000";

export const brandAPI = {
    getAllBrand: async () => {
      const response = await axios.get(`${BASE_URL}/brands`);
      return response.data;
  },
    createBrand: async (formdata: FormData) => {
      const response = await axios.post(`${BASE_URL}/brands/`, formdata);
      return response.data;
  },
    updateBrand: async (id: string, formdata: FormData) => {
      const response = await axios.put(`${BASE_URL}/brands/${id}`, formdata);
      return response.data;
  },
    deleteBrand: async (id:string) => {
      const response = await axios.delete(`${BASE_URL}/brands/${id}`);
      return response.data;
  },
}
 