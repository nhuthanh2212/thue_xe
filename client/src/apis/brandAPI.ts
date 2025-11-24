import axios  from "axios";


const BASE_URL = "http://localhost:3000";

export const brandAPI = {
    getAllBanner: async () => {
      const response = await axios.get(`${BASE_URL}/brands`);
      return response.data;
  },
}
 