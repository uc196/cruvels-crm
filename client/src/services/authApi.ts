const API_URL = "http://localhost:5000/api";

export interface User {
  id: string;
  name: string;
  email: string;
  role?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export async function loginUser(
  data: LoginInput,
): Promise<User> {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Login failed",
    );
  }

  const token = result.data?.token;

  if (!token) {
    throw new Error(
      "Login succeeded but no token was returned",
    );
  }

  localStorage.setItem("token", token);

  return result.data.user;
}

export async function registerUser(
  data: RegisterInput,
): Promise<User> {
  const response = await fetch(
    `${API_URL}/auth/register`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Registration failed",
    );
  }

  const token = result.data?.token;

  if (!token) {
    throw new Error(
      "Registration succeeded but no token was returned",
    );
  }

  localStorage.setItem("token", token);

  return result.data.user;
}

export function logoutUser() {
  localStorage.removeItem("token");
}

export function getToken() {
  return localStorage.getItem("token");
}