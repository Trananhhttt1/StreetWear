import axios from "axios";

const BASE_URL = "http://127.0.0.1:3001";

const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const reviewApi = {
  // tạo đánh giá
  create: (data) => api.post(`/reviews/create`, data),

  // lấy danh sách đánh giá theo sản phẩm
  getByProduct: (MaSP) => api.get(`/reviews/product/${MaSP}`),

  // lấy danh sách đánh giá của chính user
  getMyReviews: () => api.get(`/reviews/me`),
};
