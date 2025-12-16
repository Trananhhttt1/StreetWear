import axios from "axios";

const BASE_URL = "http://localhost:3001";

// Instance có interceptor tự động gắn token
const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export const addressApi = {

    // Lấy toàn bộ địa chỉ của khách hàng
    getAll: () =>
        api.get(`/address`, {
            headers: { "Content-Type": "application/json" },
        }),

    // Thêm địa chỉ (POST /auth/address)
    create: (formData) =>
        api.post(`/address`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        }),

    // Đặt địa chỉ mặc định (PUT /auth/address/default/:id)
    setDefault: (id) =>
        api.put(`/address/default/${id}`, null, {
            headers: { "Content-Type": "multipart/form-data" },
        }),

    // Xóa địa chỉ (DELETE /auth/address/:id)
    delete: (id) =>
        api.delete(`/address/${id}`, {
            headers: { "Content-Type": "application/json" },
        }),
};
