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
        if (Array.isArray(value)) {
            value.forEach((v) => formData.append(`${key}[]`, v));
        } else {
            formData.append(key, value);
        }
    });
    return formData;
};

export const categoryApi = {
    getList: (page, limit, search) => api.get(`${BASE_URL}/admin/categories`, { params: { page, limit, search } }),
    getAll: () => api.get(`${BASE_URL}/admin/categories/all`),
    getById: (id) => api.get(`${BASE_URL}/admin/categories/${id}`),
    create: (data) =>
        api.post(`${BASE_URL}/admin/categories`, toFormData(data), {
            headers: { "Content-Type": "multipart/form-data" },
        }),
    update: (id, data) =>
        api.put(`${BASE_URL}/admin/categories/${id}`, toFormData(data), {
            headers: { "Content-Type": "multipart/form-data" },
        }),

    delete: (id) => api.delete(`${BASE_URL}/admin/categories/${id}`),
};
