import axios from "axios";

const BASE_URL = "http://127.0.0.1:3001";

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const promotionDetailApi = {
  // Danh sách chi tiết + tìm kiếm + phân trang
  getList: (page, limit, search) =>
    api.get("/admin/promotion-details", { params: { page, limit, search } }),

  // Lấy chi tiết 1 bản ghi theo cặp MaKM và MaSP
  getById: (MaKM, MaSP) => api.get(`/admin/promotion-details/${MaKM}/${MaSP}`),

  // Thêm mới liên kết sản phẩm - khuyến mãi
  create: (data) => api.post("/admin/promotion-details", data),

  // Xoá liên kết theo MaKM và MaSP
  delete: (MaKM, MaSP) => api.delete(`/admin/promotion-details/${MaKM}/${MaSP}`),
};
