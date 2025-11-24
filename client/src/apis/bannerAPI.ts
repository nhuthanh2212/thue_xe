import axios from "axios";

const BASE_URL = "http://localhost:3000";

export const bannerAPI = {
    getAllBanner: async () => {
      const response = await axios.get(`${BASE_URL}/banners`);
      return response.data;
  },
}