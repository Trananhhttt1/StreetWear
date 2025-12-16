import axios from "axios";

const api = axios.create({ baseURL: "http://127.0.0.1:3001" });
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export const imageApi = {
    getList: (page, limit, search) =>
        api.get("/admin/images", { params: { page, limit, search } }),

    create: (data) =>
        api.post("/admin/images", data, {
            headers: { "Content-Type": "multipart/form-data" },
        }),

    delete: (id) => api.delete(`/admin/images/${id}`),
};
