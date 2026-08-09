import api from "./api";

export const eventService = {
  list: (params) => api.get("/events", { params }),

  get: (id) => api.get(`/events/${id}`),

  create: (body) => api.post("/events", body),

  update: (id, body) => api.put(`/events/${id}`, body),

  remove: (id) => api.delete(`/events/${id}`),

  mine: () => api.get("/events/organizer/my-events"),
  dashboard: () => api.get("/events/organizer/dashboard"),

  attendees: (id) => api.get(`/events/${id}/attendees`),

  dashboard: () => api.get("/events/organizer/dashboard"),
};