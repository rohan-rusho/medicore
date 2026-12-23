const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export interface UserResponse {
  id: string;
  fullName: string;
  email: string;
  role: string;
}

export interface AuthResponse {
  accessToken: string;
  tokenType: string;
  expiresInMinutes: number;
  user: UserResponse;
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = typeof window !== "undefined" ? localStorage.getItem("medicore_token") : null;
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {}),
    },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const message = body?.messages?.join(", ") ?? `Request failed (${response.status})`;
    throw new Error(message);
  }
  return response.json() as Promise<T>;
}

export async function login(email: string, password: string): Promise<AuthResponse> {
  const auth = await request<AuthResponse>("/api/v1/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  localStorage.setItem("medicore_token", auth.accessToken);
  localStorage.setItem("medicore_user", JSON.stringify(auth.user));
  return auth;
}

export async function register(
  fullName: string,
  email: string,
  password: string
): Promise<AuthResponse> {
  const auth = await request<AuthResponse>("/api/v1/auth/register", {
    method: "POST",
    body: JSON.stringify({ fullName, email, password }),
  });
  localStorage.setItem("medicore_token", auth.accessToken);
  localStorage.setItem("medicore_user", JSON.stringify(auth.user));
  return auth;
}

export function currentUser(): UserResponse | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("medicore_user");
  return raw ? (JSON.parse(raw) as UserResponse) : null;
}

export function logout() {
  localStorage.removeItem("medicore_token");
  localStorage.removeItem("medicore_user");
}
