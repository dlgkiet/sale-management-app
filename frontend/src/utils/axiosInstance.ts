import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://localhost:7058/api',
  timeout: 10000, // Timeout 10 giây
  headers: { 'Content-Type': 'application/json' },
});

// // Interceptor cho request
// axiosInstance.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token'); // Ví dụ: lấy token từ localStorage
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // Interceptor cho response
// axiosInstance.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     console.error('API Error:', error);
//     if (error.response?.status === 401) {
//       // Xử lý khi token hết hạn (ví dụ: redirect đến login)
//       window.location.href = '/login';
//     }
//     return Promise.reject(error);
//   }
// );

export default axiosInstance;