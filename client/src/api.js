import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "/api";
const api = axios.create({
  baseURL,
});

export const getTracks = (params = {}) => api.get("/tracks", { params });
export const getTrack = (id) => api.get(`/tracks/${id}`);
export const createTrack = (data) => api.post("/tracks", data);
export const updateTrack = (id, data) => api.put(`/tracks/${id}`, data);
export const deleteTrack = (id) => api.delete(`/tracks/${id}`);

export default api;
