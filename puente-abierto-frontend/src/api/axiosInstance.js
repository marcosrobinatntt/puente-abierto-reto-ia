import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:3000/api",
  timeout: 5000,
});

// For global logout control
let globalLogout = null;
export const setAxiosLogout = (logoutFn) => {
  globalLogout = logoutFn;
};

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        if (typeof globalLogout === "function") {
          globalLogout();
        }
        // Opcional: recarga para forzar UI logout
        window.location.reload();
      } else if (error.response.status === 403) {
        alert(
          error.response.data?.message ||
            "Acceso prohibido. No tienes permisos suficientes."
        );
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
