/** Gym settings API used on the Settings page and in the sidebar brand. */
import { api } from "./api.js";

export const settingsService = {
  get: () => api.get("/settings"),
  update: (payload) => api.put("/settings", payload),
};
