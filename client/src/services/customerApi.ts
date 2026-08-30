const API_URL = "http://localhost:5000/api";

export interface AssignedUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface ConvertedLead {
  id: string;
  companyName: string;
  contactName: string;
  source: string;
  status: string;
}

export interface Customer {
  id: string;
  companyName: string;
  contactName: string;
  email?: string | null;
  phone?: string | null;
  industry?: string | null;
  address?: string | null;
  notes?: string | null;
  assignedToId?: string | null;
  assignedTo?: AssignedUser | null;
  leadId?: string | null;
  lead?: ConvertedLead | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface CustomerInput {
  companyName: string;
  contactName: string;
  email?: string;
  phone?: string;
  industry?: string;
  address?: string;
  notes?: string;
  assignedToId?: string;
  leadId?: string;
}

function getToken() {
  return localStorage.getItem("token");
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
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

  return result;
}

export async function getCustomers(): Promise<Customer[]> {
  const result = await request<{
    success: boolean;
    data: Customer[];
  }>("/customers");

  return result.data;
}

export async function getCustomer(id: string): Promise<Customer> {
  const result = await request<{
    success: boolean;
    data: Customer;
  }>(`/customers/${id}`);

  return result.data;
}

export async function createCustomer(
  data: CustomerInput
): Promise<Customer> {
  const result = await request<{
    success: boolean;
    data: Customer;
  }>("/customers", {
    method: "POST",
    body: JSON.stringify(data),
  });

  return result.data;
}

export async function updateCustomer(
  id: string,
  data: Partial<CustomerInput>
): Promise<Customer> {
  const result = await request<{
    success: boolean;
    data: Customer;
  }>(`/customers/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });

  return result.data;
}

export async function deleteCustomer(id: string): Promise<void> {
  await request(`/customers/${id}`, {
    method: "DELETE",
  });
}