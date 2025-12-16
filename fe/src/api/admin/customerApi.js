import axios from "axios";

const BASE_URL = "http://127.0.0.1:3001";

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export const customerApi = {
    getList: (page, limit, search) =>
        api.get("/admin/customers", { params: { page, limit, search } }),

    getById: (id) => api.get(`/admin/customers/${id}`),

    create: (data) => api.post("/admin/customers", data),

    update: (id, data) => api.put(`/admin/customers/${id}`, data),

    toggleStatus: (id, TrangThai) => api.put(`/admin/customers/${id}/status`, { TrangThai }),

    delete: (id) => api.delete(`/admin/customers/${id}`),
};
