/** Auth API: login, current owner, profile, password. */
import { api } from "./api.js";

export const authService = {
  // login: (email, password) => api.post("/auth/login", { email, password }),
  login: (email, password) => {
    console.log("🔥 FRONTEND LOGIN REQUEST");
    console.log("API BASE URL:", api.defaults.baseURL);

    return api.post("/auth/login", { email, password });
  },
  forgotPassword: (email, password) => {
    console.log("🔥 FRONTEND FORGOT PASSWORD REQUEST");
    console.log("API BASE URL:", api.defaults.baseURL);

    return api.post("/auth/forgot-password", { email, password });
  },
  me: () => api.get("/auth/me"),
  updateProfile: (payload) => api.put("/auth/profile", payload),
  updatePassword: (payload) => api.put("/auth/password", payload),
};
