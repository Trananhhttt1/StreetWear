import axios from "axios";

const BASE_URL = "http://localhost:3001/carts";

// Instance tự gắn token
const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const cartApi = {
  getAll: () => api.get("/list"),

  add: (data) => api.post("/add", data),

  updateQuantity: (MaSSM, SoLuongChonMua) =>
    api.put(`/update`, { MaSSM, SoLuongChonMua }),

  remove: (MaSSM) =>
    api.delete(`/delete`, { data: { MaSSM } }),

  // ===================================================
  //  SYNC GIỎ HÀNG GUEST → DB (sau khi đăng nhập)
  //  body: [{ MaSSM: 1, SoLuongChonMua: 2 }, ...]
  // ===================================================
  sync: (items) => api.post("/sync", items),
};
