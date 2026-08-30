const API_URL = "http://localhost:5000/api";

export type OpportunityStage =
  | "QUALIFICATION"
  | "PROPOSAL"
  | "NEGOTIATION"
  | "WON"
  | "LOST";

export interface OpportunityCustomer {
  id: string;
  companyName: string;
  contactName: string;
  email?: string | null;
  phone?: string | null;
}

export interface OpportunityUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface Opportunity {
  id: string;
  title: string;
  value: number;
  stage: OpportunityStage;
  probability: number;
  expectedCloseDate?: string | null;
  notes?: string | null;

  customerId: string;
  assignedToId?: string | null;

  customer: OpportunityCustomer;

  assignedTo?: OpportunityUser | null;

  createdAt?: string;
  updatedAt?: string;
}

export interface OpportunityInput {
  title: string;
  value: number;
  stage?: OpportunityStage;
  probability?: number;
  expectedCloseDate?: string;
  notes?: string;
  customerId: string;
  assignedToId?: string;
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

export async function getOpportunities(): Promise<
  Opportunity[]
> {
  const result = await request<{
    success: boolean;
    data: Opportunity[];
  }>("/opportunities");

  return result.data;
}

export async function getOpportunity(
  id: string,
): Promise<Opportunity> {
  const result = await request<{
    success: boolean;
    data: Opportunity;
  }>(`/opportunities/${id}`);

  return result.data;
}

export async function createOpportunity(
  data: OpportunityInput,
): Promise<Opportunity> {
  const result = await request<{
    success: boolean;
    data: Opportunity;
  }>("/opportunities", {
    method: "POST",
    body: JSON.stringify(data),
  });

  return result.data;
}

export async function updateOpportunity(
  id: string,
  data: Partial<OpportunityInput>,
): Promise<Opportunity> {
  const result = await request<{
    success: boolean;
    data: Opportunity;
  }>(`/opportunities/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });

  return result.data;
}

export async function deleteOpportunity(
  id: string,
): Promise<void> {
  await request(
    `/opportunities/${id}`,
    {
      method: "DELETE",
    },
  );
}