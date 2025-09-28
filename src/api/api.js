import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000", // ده عنوان الـ json-server
});

// لو فيه توكن متسجل نحطه في الهيدر
const token = localStorage.getItem("token");
if (token) {
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

api.interceptors.request.use((config) => {
  const t = localStorage.getItem("token");
  if (t) config.headers.Authorization = `Bearer ${t}`;
  return config;
});

export default api;
