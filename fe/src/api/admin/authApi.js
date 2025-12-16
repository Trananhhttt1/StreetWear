import axios from "axios";

const BASE_URL = "http://localhost:3001/admin/auth";

// Instance có interceptor tự động gắn token
const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

const authApi = {
    // Đăng nhập
    login: (formData) =>
        axios.post(`${BASE_URL}/login`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        }),

    // Đăng ký
    register: (formData) =>
        axios.post(`${BASE_URL}/register`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        }),

    // Lấy thông tin hồ sơ (GET /auth/profile)
    getProfile: () =>
        api.get(`${BASE_URL}/profile`, {
            headers: { "Content-Type": "multipart/form-data" },
        }),

    // Cập nhật hồ sơ (PUT /auth/profile)
    updateProfile: (formData) =>
        api.put(`${BASE_URL}/profile`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        }),

    // Đổi mật khẩu (PUT /auth/change-password)
    changePassword: (formData) =>
        api.put(`${BASE_URL}/change-password`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        }),

    // Đăng xuất (xóa token client-side)
    logout: () => {
        localStorage.removeItem("token");
        // Quay về trang đăng nhập
        window.location.href = "/auth";
    },
};

export default authApi;