// src/utils/csvHelper.ts
import Papa from "papaparse";
import type { Lead, LeadInput } from "../services/leadApi";

export const exportLeadsToCSV = (leads: Lead[]) => {
  const data = leads.map((lead) => ({
    "Company Name": lead.companyName,
    "Contact Name": lead.contactName,
    Email: lead.email || "",
    Phone: lead.phone || "",
    Source: lead.source,
    Status: lead.status,
    Notes: lead.notes || "",
    "Created At": new Date(lead.createdAt).toLocaleDateString(),
  }));

  const csv = Papa.unparse(data);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `leads_export_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const parseLeadsCSV = (file: File): Promise<LeadInput[]> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const parsed: LeadInput[] = results.data.map((row: any) => ({
            companyName: row["Company Name"] || row.companyName || "",
            contactName: row["Contact Name"] || row.contactName || "",
            email: row.Email || row.email || "",
            phone: row.Phone || row.phone || "",
            source: (row.Source || row.source || "OTHER").toUpperCase(),
            notes: row.Notes || row.notes || "",
          }));
          resolve(parsed.filter((item) => item.companyName && item.contactName));
        } catch (err) {
          reject(new Error("Failed to parse CSV layout"));
        }
      },
      error: (error) => reject(error),
    });
  });
};