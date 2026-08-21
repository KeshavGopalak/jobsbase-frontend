export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:9000";

export const authHeaders = (headers = {}) => ({
  ...headers,
  Authorization: `Bearer ${localStorage.getItem("authToken") || ""}`,
});

export const apiFetch = (path, options = {}) => fetch(`${API_URL}${path}`, {
  ...options,
  headers: authHeaders(options.headers),
});
