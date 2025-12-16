import axios from "axios";

const BASE_URL = "http://localhost:3001/wishlist";

const api = axios.create({
    baseURL: BASE_URL,
});

// tự động gắn token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export const wishlistApi = {
    getAll: () => api.get("/list"),
    add: (MaSP) => api.post("/add", { MaSP }),
    remove: (MaSP) => api.delete("/delete", { data: { MaSP } }),
};
