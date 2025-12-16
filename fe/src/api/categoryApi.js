import axios from "axios";

const BASE_URL = "http://127.0.0.1:3001";

export const categoryApi = {
  getAll: () => axios.get(`${BASE_URL}/categories/all`)
};
