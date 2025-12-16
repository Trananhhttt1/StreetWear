import axios from "axios";

const BASE_URL = "http://127.0.0.1:3001";

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export const sizeApi = {
    getList: (page, limit, search) =>
        api.get("/admin/sizes", { params: { page, limit, search } }),

    getById: (id) => api.get(`/admin/sizes/${id}`),

    getAll: () => api.get("/admin/sizes/all"),

    create: (data) => api.post("/admin/sizes", data),

    update: (id, data) => api.put(`/admin/sizes/${id}`, data),

    delete: (id) => api.delete(`/admin/sizes/${id}`),
};
