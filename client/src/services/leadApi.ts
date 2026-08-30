const API_URL = "http://localhost:5000/api";

export type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "QUALIFIED"
  | "UNQUALIFIED"
  | "CONVERTED";

export type LeadSource =
  | "WEBSITE"
  | "REFERRAL"
  | "SOCIAL_MEDIA"
  | "COLD_CALL"
  | "EMAIL"
  | "OTHER";

export interface AssignedUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface Lead {
  id: string;
  companyName: string;
  contactName: string;
  email?: string | null;
  phone?: string | null;
  source: LeadSource;
  status: LeadStatus;
  notes?: string | null;
  assignedToId?: string | null;
  createdAt: string;
  updatedAt: string;

  assignedTo?: AssignedUser | null;
}

export interface LeadInput {
  companyName: string;
  contactName: string;
  email?: string;
  phone?: string;
  source?: LeadSource;
  notes?: string;
  assignedToId?: string;
}

export interface LeadUpdateInput {
  companyName?: string;
  contactName?: string;
  email?: string;
  phone?: string;
  source?: LeadSource;
  status?: LeadStatus;
  notes?: string;
  assignedToId?: string | null;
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
      result.message || "Something went wrong",
    );
  }

  return result;
}

export async function getLeads(params?: {
  status?: LeadStatus;
  source?: LeadSource;
  assignedToId?: string;
  search?: string;
}): Promise<Lead[]> {
  const searchParams = new URLSearchParams();

  if (params?.status) {
    searchParams.set("status", params.status);
  }

  if (params?.source) {
    searchParams.set("source", params.source);
  }

  if (params?.assignedToId) {
    searchParams.set(
      "assignedToId",
      params.assignedToId,
    );
  }

  if (params?.search) {
    searchParams.set("search", params.search);
  }

  const query = searchParams.toString();

  const result = await request<{
    success: boolean;
    data: Lead[];
  }>(
    `/leads${query ? `?${query}` : ""}`,
  );

  return result.data;
}

export async function getLead(
  id: string,
): Promise<Lead> {
  const result = await request<{
    success: boolean;
    data: Lead;
  }>(`/leads/${id}`);

  return result.data;
}

export async function createLead(
  data: LeadInput,
): Promise<Lead> {
  const result = await request<{
    success: boolean;
    data: Lead;
  }>("/leads", {
    method: "POST",
    body: JSON.stringify(data),
  });

  return result.data;
}

export async function updateLead(
  id: string,
  data: LeadUpdateInput,
): Promise<Lead> {
  const result = await request<{
    success: boolean;
    data: Lead;
  }>(`/leads/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });

  return result.data;
}

export async function deleteLead(
  id: string,
): Promise<void> {
  await request(`/leads/${id}`, {
    method: "DELETE",
  });
}

export async function convertLead(id: string): Promise<Lead> {
  const result = await request<{
    success: boolean;
    data: Lead;
  }>(`/leads/${id}/convert`, {
    method: "POST",
  });

  return result.data;
}