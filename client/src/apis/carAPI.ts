import axios from "axios"
import qs from "qs";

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
          // => categories=c1&categories=c2
      });
      return response.data;
  },
  getCarBySlug: async ({ slug, _page = 1, _limit = 5 }: { slug: string; _page?: number; _limit?: number }) => {
      const response = await axios.get(`${BASE_URL}/cars/chi-tiet-xe/${slug}`, {
          params: { _page, _limit } // Axios tự encode query string
      });
      return response.data;
  }

}