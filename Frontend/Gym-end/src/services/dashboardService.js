/** Dashboard overview: stats, charts, recent members, due fees. */
import { api } from "./api.js";

export const dashboardService = {
  overview: (month) => api.get("/dashboard", { params: { month } }),
};
