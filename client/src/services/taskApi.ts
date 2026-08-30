const API_URL = "http://localhost:5000/api";

export type TaskStatus =
  | "TODO"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

export type TaskPriority =
  | "LOW"
  | "MEDIUM"
  | "HIGH"
  | "URGENT";

export interface TaskUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface TaskLead {
  id: string;
  companyName: string;
  contactName: string;
  email?: string | null;
  phone?: string | null;
}

export interface TaskCustomer {
  id: string;
  companyName: string;
  contactName: string;
  email?: string | null;
  phone?: string | null;
}

export interface TaskOpportunity {
  id: string;
  title: string;
  value: number;
  stage: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string | null;
  completedAt?: string | null;

  userId: string;
  assignedToId?: string | null;

  leadId?: string | null;
  customerId?: string | null;
  opportunityId?: string | null;

  user?: TaskUser;
  assignedTo?: TaskUser | null;

  lead?: TaskLead | null;
  customer?: TaskCustomer | null;
  opportunity?: TaskOpportunity | null;

  createdAt?: string;
  updatedAt?: string;
}

export interface TaskInput {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string;
  assignedToId?: string;
  leadId?: string;
  customerId?: string;
  opportunityId?: string;
}

export interface TaskQuery {
  status?: TaskStatus;
  priority?: TaskPriority;
  assignedToId?: string;
  leadId?: string;
  customerId?: string;
  opportunityId?: string;
  search?: string;
}

function getToken() {
  return localStorage.getItem("token");
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getToken();

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Something went wrong");
  }

  // Handle both { success: true, data: T } wrappers and direct T responses
  return result && typeof result === "object" && "data" in result
    ? result.data
    : result;
}

// Clean optional empty strings/nulls so invalid foreign key parameters are omitted
function sanitizeInput(data: Partial<TaskInput>): Record<string, unknown> {
  const cleaned: Record<string, unknown> = {};

  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined && value !== "" && value !== null) {
      cleaned[key] = value;
    }
  });

  return cleaned;
}

export async function getTasks(query?: TaskQuery): Promise<Task[]> {
  const params = new URLSearchParams();

  if (query) {
    Object.entries(query).forEach(([key, val]) => {
      if (val) params.set(key, val);
    });
  }

  const queryString = params.toString();
  const data = await request<Task[]>(
    `/tasks${queryString ? `?${queryString}` : ""}`,
  );

  return Array.isArray(data) ? data : [];
}

export async function getTask(id: string): Promise<Task> {
  return request<Task>(`/tasks/${id}`);
}

export async function createTask(data: TaskInput): Promise<Task> {
  return request<Task>("/tasks", {
    method: "POST",
    body: JSON.stringify(sanitizeInput(data)),
  });
}

export async function updateTask(
  id: string,
  data: Partial<TaskInput>,
): Promise<Task> {
  return request<Task>(`/tasks/${id}`, {
    method: "PATCH",
    body: JSON.stringify(sanitizeInput(data)),
  });
}

export async function deleteTask(id: string): Promise<void> {
  await request(`/tasks/${id}`, {
    method: "DELETE",
  });
}