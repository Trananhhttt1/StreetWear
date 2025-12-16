import axios from "axios";

const BASE_URL = "http://127.0.0.1:3001";

// Tạo instance tự động gắn token
const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const orderApi = {
  getAll: () => api.get(`/orders/list`),

  getDetail: (id) => api.get(`/orders/${id}`),

  // ===== ĐẶT HÀNG (COD hoặc VNPay) =====
  create: (data) => api.post(`/orders/create`, data),

  // ===== VNPay callback (frontend không cần gọi) =====
  vnpayReturn: (params) =>
    api.get(`/vnpay-return`, { params }),

  // ===== HỦY ĐƠN HÀNG =====
  cancel: (id) => api.put(`/orders/${id}/cancel`),
};
