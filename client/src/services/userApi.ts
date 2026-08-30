import { getToken } from "./authApi";

const API_URL = "http://localhost:5000/api";

export interface CRMUser {
  id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string;
}

export interface CreateSalesRepInput {
  name: string;
  email: string;
  password: string;
}

export const getUsers = async (): Promise<CRMUser[]> => {
  const token = getToken();

  const response = await fetch(`${API_URL}/users`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to load users");
  }

  return result.data;
};

export const createSalesRep = async (
  data: CreateSalesRepInput,
): Promise<CRMUser> => {
  const token = getToken();

  const response = await fetch(
    `${API_URL}/users/sales-reps`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Failed to create sales representative",
    );
  }

  return result.data;
};