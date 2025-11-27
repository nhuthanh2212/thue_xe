import axios from "axios";

const BASE_URL = "http://localhost:3000";

export const ReportAPI = {
    fetchReport: async (params?: { type?: string; year?: number; month?: number; day?: string; fromDate?: string; toDate?: string;
    }) => {
      const response = await axios.get(`${BASE_URL}/report/report/`, { params });
      return response.data;
    },
    countCar: async() => {
      const response = await axios.get(`${BASE_URL}/report/count/`);
      return response.data;
    }
}