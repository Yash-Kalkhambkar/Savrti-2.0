const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

// Mock user ID for non-authenticated mode
const MOCK_USER_ID = 1;

type FetchOptions = RequestInit & {
  requiresAuth?: boolean;
};

export async function apiFetch<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
  const { requiresAuth = false, ...init } = options;
  const headers = new Headers(init.headers || {});
  headers.set('Content-Type', 'application/json');

  // Add userId parameter to requests that need it
  let url = `${API_BASE}${endpoint}`;
  if (init.method && ['POST', 'PUT', 'DELETE', 'PATCH'].includes(init.method)) {
    const separator = url.includes('?') ? '&' : '?';
    url = `${url}${separator}userId=${MOCK_USER_ID}`;
  }

  const response = await fetch(url, {
    ...init,
    headers,
  });

  if (!response.ok) {
    let errorMsg = 'An error occurred';
    try {
      const errorData = await response.json();
      errorMsg = errorData.message || response.statusText;
    } catch (e) {
      errorMsg = response.statusText;
    }
    throw new Error(errorMsg);
  }

  if (response.status === 204) {
    return {} as T;
  }

  return response.json();
}

export { MOCK_USER_ID };
