const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface ApiRequestOptions extends RequestInit {
  requireAuth?: boolean;
}

// Token management
let authToken: string | null = null;

export const setAuthToken = (token: string | null) => {
  authToken = token;
  if (token) {
    localStorage.setItem("auth_token", token);
  } else {
    localStorage.removeItem("auth_token");
  }
};

export const getAuthToken = (): string | null => {
  if (authToken) return authToken;

  if (typeof window !== "undefined") {
    authToken = localStorage.getItem("auth_token");
  }

  return authToken;
};

export async function apiRequest(
  endpoint: string,
  options: ApiRequestOptions = {}
) {
  const { requireAuth = false, ...fetchOptions } = options;

  const url = `${API_BASE_URL}${endpoint}`;

  // Set default headers
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...fetchOptions.headers,
  };

  // Add JWT token if authentication is required
  if (requireAuth) {
    const token = getAuthToken();
    if (token) {
      (headers as Record<string, string>).Authorization = `Bearer ${token}`;
    } else {
      throw new Error("Authentication required but no token found");
    }
  }

  const response = await fetch(url, {
    ...fetchOptions,
    headers,
  });

  if (!response.ok) {
    const error = await response
      .json()
      .catch(() => ({ message: "Unknown error" }));

    // If unauthorized, clear the token
    if (response.status === 401 || response.status === 403) {
      setAuthToken(null);
    }

    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// Convenience methods
export const api = {
  get: (endpoint: string, requireAuth = false) =>
    apiRequest(endpoint, { method: "GET", requireAuth }),

  post: (endpoint: string, data: unknown, requireAuth = false) =>
    apiRequest(endpoint, {
      method: "POST",
      body: JSON.stringify(data),
      requireAuth,
    }),

  put: (endpoint: string, data: unknown, requireAuth = false) =>
    apiRequest(endpoint, {
      method: "PUT",
      body: JSON.stringify(data),
      requireAuth,
    }),

  delete: (endpoint: string, requireAuth = false) =>
    apiRequest(endpoint, { method: "DELETE", requireAuth }),

  // Authentication methods
  login: async (email: string, password: string) => {
    const response = await apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    if (response.token) {
      setAuthToken(response.token);
    }

    return response;
  },

  register: async (email: string, password: string, name: string) => {
    const response = await apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password, name }),
    });

    if (response.token) {
      setAuthToken(response.token);
    }

    return response;
  },

  logout: () => {
    setAuthToken(null);
  },

  getProfile: () => apiRequest("/auth/profile", { requireAuth: true }),
};
