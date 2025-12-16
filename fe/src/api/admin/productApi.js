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

export const productApi = {
    getList: (page, limit, search) =>
        api.get("/admin/products", { params: { page, limit, search } }),
    
    getAll: () => api.get("/admin/products/all"),

    getById: (id) => api.get(`/admin/products/${id}`),

    create: (data) =>
        api.post("/admin/products", toFormData(data), {
            headers: { "Content-Type": "multipart/form-data" },
        }),

    update: (id, data) =>
        api.put(`/admin/products/${id}`, toFormData(data), {
            headers: { "Content-Type": "multipart/form-data" },
        }),

    delete: (id) => api.delete(`/admin/products/${id}`),
};
