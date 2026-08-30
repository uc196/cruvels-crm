const API_URL = "http://localhost:5000/api";

export type ActivityType =
  | "CALL"
  | "EMAIL"
  | "MEETING"
  | "FOLLOW_UP"
  | "NOTE";

export interface ActivityUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface ActivityLead {
  id: string;
  companyName: string;
  contactName: string;
  email?: string | null;
  phone?: string | null;
}

export interface ActivityCustomer {
  id: string;
  companyName: string;
  contactName: string;
  email?: string | null;
  phone?: string | null;
}

export interface ActivityOpportunity {
  id: string;
  title: string;
  value: number;
  stage: string;
}

export interface Activity {
  id: string;
  type: ActivityType;
  title: string;
  description?: string | null;
  dueDate?: string | null;
  completed: boolean;

  userId: string;

  leadId?: string | null;
  customerId?: string | null;
  opportunityId?: string | null;

  user?: ActivityUser;

  lead?: ActivityLead | null;
  customer?: ActivityCustomer | null;
  opportunity?: ActivityOpportunity | null;

  createdAt?: string;
  updatedAt?: string;
}

export interface ActivityInput {
  type: ActivityType;
  title: string;
  description?: string;
  dueDate?: string;
  completed?: boolean;

  leadId?: string;
  customerId?: string;
  opportunityId?: string;
}

function getToken() {
  return localStorage.getItem("token");
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getToken();

  const response = await fetch(
    `${API_URL}${endpoint}`,
    {
      ...options,
      headers: {
        "Content-Type": "application/json",

        ...(token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {}),

        ...(options.headers || {}),
      },
    },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Something went wrong",
    );
  }

  return result;
}

export async function getActivities(): Promise<Activity[]> {
  const result = await request<{
    success: boolean;
    data: Activity[];
  }>("/activities");

  return result.data;
}

export async function getActivity(
  id: string,
): Promise<Activity> {
  const result = await request<{
    success: boolean;
    data: Activity;
  }>(`/activities/${id}`);

  return result.data;
}

export async function createActivity(
  data: ActivityInput,
): Promise<Activity> {
  const result = await request<{
    success: boolean;
    data: Activity;
  }>("/activities", {
    method: "POST",
    body: JSON.stringify(data),
  });

  return result.data;
}

export async function updateActivity(
  id: string,
  data: Partial<ActivityInput>,
): Promise<Activity> {
  const result = await request<{
    success: boolean;
    data: Activity;
  }>(`/activities/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });

  return result.data;
}

export async function deleteActivity(
  id: string,
): Promise<void> {
  await request(
    `/activities/${id}`,
    {
      method: "DELETE",
    },
  );
}