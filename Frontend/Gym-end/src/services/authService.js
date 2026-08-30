/** Auth API: login, current owner, profile, password. */
import { api } from "./api.js";

export const authService = {
  login: (email, password) => api.post("/auth/login", { email, password }),
  me: () => api.get("/auth/me"),
  updateProfile: (payload) => api.put("/auth/profile", payload),
  updatePassword: (payload) => api.put("/auth/password", payload),
};
