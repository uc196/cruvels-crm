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
  leadId?: string | null;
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