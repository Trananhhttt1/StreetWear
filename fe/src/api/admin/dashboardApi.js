import axios from "axios";

const BASE_URL = "http://127.0.0.1:3001";
const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export const dashboardApi = {
    // Có thể truyền thêm query params để lọc theo khoảng thời gian
    // Ví dụ: { startDate: "2025-01-01", endDate: "2025-01-31" }
    getSummary: (params) => api.get("/admin/dashboard", { params }),
    getMonthDetail: (month) => api.get(`/admin/dashboard/month/${month}`),
};
