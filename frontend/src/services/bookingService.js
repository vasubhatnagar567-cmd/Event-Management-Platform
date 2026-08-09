import api from "./api";
export const bookingService = {
  create: body => api.post("/bookings", body),
  mine: () => api.get("/bookings/my-bookings"),
  get: id => api.get(`/bookings/${id}`),
  cancel: id => api.put(`/bookings/${id}/cancel`)
};
