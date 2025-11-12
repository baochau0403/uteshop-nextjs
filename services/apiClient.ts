// import axios from "axios";

// const apiClient = axios.create({
//   baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api",
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // 🧩 Tự động thêm token vào header nếu có
// apiClient.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export default apiClient;
