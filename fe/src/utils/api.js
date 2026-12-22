// fe/src/utils/api.js
import axios from "axios";

// ========================================
// ✅ BASE URL – Reads from .env
// ========================================
export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5003";

// Create Axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Get JWT token
const getToken = () => localStorage.getItem("token");

// Auto-inject token
apiClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ============================================================================
// ⭐ WELLNESS
// ============================================================================
export const getWellnessHistory = async (limit = 30) => {
  const res = await apiClient.get(`/api/wellness?limit=${limit}`);
  return res.data;
};

export const saveWellnessData = async (data) => {
  const res = await apiClient.post("/api/wellness", data);
  return res.data;
};

// ============================================================================
// ⭐ ANALYTICS
// ============================================================================
export const getWeeklyAnalytics = async () => {
  const res = await apiClient.get("/api/analytics/weekly");
  return res.data;
};

export const getMonthlyAnalytics = async () => {
  const res = await apiClient.get("/api/analytics/monthly");
  return res.data;
};

export const getAdminAnalytics = async () => {
  const res = await apiClient.get("/api/analytics/admin");
  return res.data;
};

// ============================================================================
// ⭐ ADMIN
// ============================================================================
export const getAllUsers = async (filters = {}) => {
  const res = await apiClient.get("/api/admin/users", { params: filters });
  return res.data;
};

export const updateUser = async (userId, updates) => {
  const res = await apiClient.put(`/api/admin/users/${userId}`, updates);
  return res.data;
};

export const createPrompt = async (data) => {
  const res = await apiClient.post("/api/admin/prompts", data);
  return res.data;
};

export const getAllPrompts = async () => {
  const res = await apiClient.get("/api/admin/prompts");
  return res.data;
};

export const deletePrompt = async (id) => {
  const res = await apiClient.delete(`/api/admin/prompts/${id}`);
  return res.data;
};

export const sendBroadcast = async (data) => {
  const res = await apiClient.post("/api/admin/broadcast", data);
  return res.data;
};

export const getAlerts = async () => {
  const res = await apiClient.get("/api/admin/alerts");
  return res.data;
};

export const resolveAlert = async (id) => {
  const res = await apiClient.put(`/api/admin/alerts/${id}/resolve`);
  return res.data;
};

// ============================================================================
// ⭐ THERAPIST
// ============================================================================
export const getAssignedPatients = async () => {
  const res = await apiClient.get("/api/therapist/patients");
  return res.data;
};

// Export axios instance
export default apiClient;
