import axios from "axios";

const BASE_URL = "http://127.0.0.1:3001";

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export const promotionApi = {
    getList: (page, limit, search) =>
        api.get("/admin/promotions", { params: { page, limit, search } }),

    getById: (id) => api.get(`/admin/promotions/${id}`),

    getAll: () => api.get("/admin/promotions/all"),

    create: (data) => api.post("/admin/promotions", data),

    update: (id, data) => api.put(`/admin/promotions/${id}`, data),

    delete: (id) => api.delete(`/admin/promotions/${id}`),
};
