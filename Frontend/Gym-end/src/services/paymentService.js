/** Payment API: monthly fees, paid/unpaid lists, record/update/delete. */
import { api } from "./api.js";

export const paymentService = {
  list: (params) => api.get("/payments", { params }),
  monthStatus: (month) => api.get("/payments/status", { params: { month } }),
  get: (id) => api.get(`/payments/${id}`),
  create: (payload) => api.post("/payments", payload),
  update: (id, payload) => api.put(`/payments/${id}`, payload),
  remove: (id) => api.delete(`/payments/${id}`),
};
