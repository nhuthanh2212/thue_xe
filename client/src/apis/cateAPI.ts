import axios from "axios";

const BASE_URL = "http://localhost:3000";

export const cateAPI = {
    getAllCate: async () => {
        const response = await axios.get(`${BASE_URL}/categories`);
        return response.data;
    },
    createCate: async (title: string) => {
        const response = await axios.post(`${BASE_URL}/categories/`,{title});
        return response.data;
    },
    updateCate: async (id: string, title: string) => {
        const response = await axios.put(`${BASE_URL}/categories/${id}`,{title});
        return response.data;
    },
    deleteCate: async (id: string) => {
        const response = await axios.delete(`${BASE_URL}/categories/${id}`);
        return response.data;
    },
}