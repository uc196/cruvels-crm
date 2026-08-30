// src/services/DashboardApi.ts

const API_URL = "http://localhost:5000/api";

export interface DashboardActivity {
  id: string;
  type: string;
  title?: string | null;       // Added to fix property 'title' error
  subject?: string | null;
  description?: string | null;
  createdAt: string;

  user?: {
    id: string;
    name: string;
    email: string;
  } | null;

  lead?: {
    id: string;
    companyName: string;
  } | null;

  customer?: {
    id: string;
    companyName: string;
  } | null;

  opportunity?: {
    id: string;
    title: string;
  } | null;
}

export interface DashboardData {
  leads: {
    total: number;
    new: number;
    qualified: number;
    converted: number;
    conversionRate: number;
  };

  customers: {
    total: number;
  };

  opportunities: {
    total: number;
    open: number;
    won: number;
    lost: number;
  };

  pipeline: {
    value: number;
    wonValue: number;
  };

  activities?: {               // Added to fix property 'activities' error
    pending: number;
    completed: number;
    total: number;
  };

  recentActivities: DashboardActivity[];
}

export async function getDashboard(): Promise<DashboardData> {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/dashboard`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to load dashboard");
  }

  return result.data;
}