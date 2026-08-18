import axios from 'axios';

const API = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}`,
  timeout: 15000,
});

// Attach JWT
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('bikeservice_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401
API.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('bikeservice_token');
      localStorage.removeItem('bikeservice_user');
      // Carry the page they were on so login can send them back. The service
      // cart lives in its own localStorage key and is deliberately preserved.
      const here = window.location.pathname + window.location.search;
      const target = here && here !== '/login'
        ? `/login?redirect=${encodeURIComponent(here)}`
        : '/login';
      if (window.location.pathname !== '/login') window.location.href = target;
    }
    return Promise.reject(error);
  }
);

export default API;
