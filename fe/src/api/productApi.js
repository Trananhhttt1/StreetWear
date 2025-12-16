import axios from "axios";

const API_URL = "http://localhost:3001/products";

export const productApi = {
    getHome: () => axios.get(`${API_URL}/home`),
    getByCategory: (id) => axios.get(`${API_URL}/category/${id}`),
    getDetail: (id) => axios.get(`${API_URL}/detail/${id}`),
    search: (keyword) => axios.get(`${API_URL}/search?q=${keyword}`),
    related: (id) => axios.get(`${API_URL}/related/${id}`),
    new: () => axios.get(`${API_URL}/new`),
    discount: () => axios.get(`${API_URL}/discount`),
};
