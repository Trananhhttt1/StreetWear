import axios from "axios";

const BASE_URL = "http://127.0.0.1:3001";

export const colorApi = {
  getAll: () => axios.get(`${BASE_URL}/colors/all`)
};
