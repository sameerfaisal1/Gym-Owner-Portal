/** Member API: list, get, create, update, delete. */
import { api } from "./api.js";

export const memberService = {
  list: (params) => api.get("/members", { params }),
  get: (id) => api.get(`/members/${id}`),
  create: (payload) => api.post("/members", payload),
  update: (id, payload) => api.put(`/members/${id}`, payload),
  remove: (id) => api.delete(`/members/${id}`),
};
