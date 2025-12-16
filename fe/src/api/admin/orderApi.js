import axios from "axios";

const BASE_URL = "http://127.0.0.1:3001";

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export const orderApi = {
    getList: (page, limit, search) =>
        api.get("/admin/orders", { params: { page, limit, search } }),

    getById: (id) => api.get(`/admin/orders/${id}`),

    update: (id, data) => api.put(`/admin/orders/${id}`, data),

    updateStatus: (id, TrangThai) =>
        api.put(`/admin/orders/${id}/status`, { TrangThai }),

    delete: (id) => api.delete(`/admin/orders/${id}`),
};
