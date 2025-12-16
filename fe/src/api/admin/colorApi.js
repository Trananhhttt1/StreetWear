import axios from "axios";

const BASE_URL = "http://127.0.0.1:3001";

// Instance có interceptor tự động gắn token
const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

const toFormData = (data) => {
    const formData = new FormData();
    Object.entries(data || {}).forEach(([key, value]) => {
        if (value === null || value === undefined) return;

        // hỗ trợ cả File và Antd Upload object
        if (value?.originFileObj instanceof File) {
            formData.append(key, value.originFileObj);
        } else if (value instanceof File) {
            formData.append(key, value);
        } else {
            formData.append(key, value);
        }
    });
    return formData;
};

export const colorApi = {
    getList: (page, limit, search) =>
        api.get("/admin/colors", { params: { page, limit, search } }),

    getById: (id) => api.get(`/admin/colors/${id}`),

    getAll: () => api.get("/admin/colors/all"),

    create: (data) =>
        api.post("/admin/colors", toFormData(data), {
            headers: { "Content-Type": "multipart/form-data" },
        }),

    update: (id, data) =>
        api.put(`/admin/colors/${id}`, toFormData(data), {
            headers: { "Content-Type": "multipart/form-data" },
        }),

    delete: (id) => api.delete(`/admin/colors/${id}`),
};
