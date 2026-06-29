import axios from "axios";

const API_BASE_URL = "http://172.20.10.2:8000/api/v1";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});
