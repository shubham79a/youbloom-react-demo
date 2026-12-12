const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://jsonplaceholder.typicode.com";

export function getApiBaseUrl() {
  return API_BASE_URL;
}
