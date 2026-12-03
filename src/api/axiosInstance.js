import axios from "axios";

// 1. Create one Axios instance for the whole app.
//    The base URL comes from the .env file (environment variable).
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000, // stop waiting after 10 seconds
  headers: {
    "Content-Type": "application/json",
  },
});

// 2. REQUEST INTERCEPTOR
//    Runs before every request. We use it to add the Bearer token.
api.interceptors.request.use(
  (config) => {
    const token = import.meta.env.VITE_API_TOKEN;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// 3. RESPONSE INTERCEPTOR
//    Runs after every response. We turn errors into friendly messages.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // A cancelled request is not a real error, pass it through untouched.
    if (axios.isCancel(error)) {
      return Promise.reject(error);
    }

    let message = "Something went wrong. Please try again.";

    if (error.code === "ECONNABORTED") {
      message = "The request timed out. Please try again.";
    } else if (!error.response) {
      // No response at all = network failure or server is down
      message = "Network error. Please check your internet or make sure the API server is running.";
    } else if (error.response.status === 401) {
      message = "You are not authorized. Please log in again.";
    } else if (error.response.status === 404) {
      message = "The requested data was not found.";
    } else if (error.response.status >= 500) {
      message = "Server error. Please try again later.";
    }

    error.friendlyMessage = message;
    return Promise.reject(error);
  }
);

export default api;
