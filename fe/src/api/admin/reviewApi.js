import axios from "axios";

const BASE_URL = "http://127.0.0.1:3001";

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export const reviewApi = {
    getList: (page, limit, search) =>
        api.get("/admin/reviews", { params: { page, limit, search } }),

    getById: (MaSP, MaKH) => api.get(`/admin/reviews/${MaSP}/${MaKH}`),

    create: (data) => api.post("/admin/reviews", data),

    update: (MaSP, MaKH, data) => api.put(`/admin/reviews/${MaSP}/${MaKH}`, data),

    delete: (MaSP, MaKH) => api.delete(`/admin/reviews/${MaSP}/${MaKH}`),
};
