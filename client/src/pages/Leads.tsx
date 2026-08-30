import React, { useEffect, useMemo, useState } from "react";
import Papa from "papaparse";
import {
  convertLead,
  createLead,
  deleteLead,
  getLeads,
  updateLead,
  type Lead,
  type LeadInput,
  type LeadSource,
  type LeadStatus,
} from "../services/leadApi";

import { LeadFilters } from "../components/leads/LeadFilters";
import { LeadModal } from "../components/leads/LeadModal";
import { LeadStats } from "../components/leads/LeadStats";
import { LeadTable } from "../components/leads/LeadTable";

const emptyForm: LeadInput = {
  companyName: "",
  contactName: "",
  email: "",
  phone: "",
  source: "OTHER",
  notes: "",
  assignedToId: "",
};

const statuses: LeadStatus[] = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "UNQUALIFIED",
  "CONVERTED",
];

const sources: LeadSource[] = [
  "WEBSITE",
  "REFERRAL",
  "SOCIAL_MEDIA",
  "COLD_CALL",
  "EMAIL",
  "OTHER",
];

function formatStatus(status: LeadStatus) {
  return status.replace("_", " ");
}

function formatSource(source: LeadSource) {
  return source.replace("_", " ");
}

function statusClass(status: LeadStatus) {
  switch (status) {
    case "NEW":
      return "bg-blue-50 text-blue-700";
    case "CONTACTED":
      return "bg-yellow-50 text-yellow-700";
    case "QUALIFIED":
      return "bg-green-50 text-green-700";
    case "UNQUALIFIED":
      return "bg-slate-100 text-slate-600";
    case "CONVERTED":
      return "bg-indigo-50 text-indigo-700";
    default:
      return "bg-slate-100 text-slate-600";
  }
}

export default function Leads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<LeadStatus | "">("");
  const [sourceFilter, setSourceFilter] = useState<LeadSource | "">("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [form, setForm] = useState<LeadInput>(emptyForm);

  const loadLeads = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getLeads();
      setLeads(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load leads");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const filteredLeads = useMemo(() => {
    const query = search.toLowerCase().trim();
    return leads.filter((lead) => {
      const matchesSearch =
        !query ||
        [
          lead.companyName,
          lead.contactName,
          lead.email,
          lead.phone,
          lead.source,
          lead.status,
        ]
          .filter(Boolean)
          .some((val) => String(val).toLowerCase().includes(query));

      const matchesStatus = !statusFilter || lead.status === statusFilter;
      const matchesSource = !sourceFilter || lead.source === sourceFilter;

      return matchesSearch && matchesStatus && matchesSource;
    });
  }, [leads, search, statusFilter, sourceFilter]);

  const statistics = useMemo(() => {
    return {
      total: leads.length,
      newLeads: leads.filter((l) => l.status === "NEW").length,
      contacted: leads.filter((l) => l.status === "CONTACTED").length,
      qualified: leads.filter((l) => l.status === "QUALIFIED").length,
      converted: leads.filter((l) => l.status === "CONVERTED").length,
    };
  }, [leads]);

  const openCreateModal = () => {
    setEditingLead(null);
    setForm(emptyForm);
    setError("");
    setModalOpen(true);
  };

  const openEditModal = (lead: Lead) => {
    setEditingLead(lead);
    setForm({
      companyName: lead.companyName,
      contactName: lead.contactName,
      email: lead.email || "",
      phone: lead.phone || "",
      source: lead.source,
      notes: lead.notes || "",
      assignedToId: lead.assignedToId || "",
    });
    setError("");
    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;
    setModalOpen(false);
    setEditingLead(null);
    setForm(emptyForm);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (form.companyName.trim().length < 2) {
      setError("Company name must be at least 2 characters.");
      return;
    }
    if (form.contactName.trim().length < 2) {
      setError("Contact name must be at least 2 characters.");
      return;
    }

    try {
      setSaving(true);
      const cleanVal = (v?: string) =>
        v && v.trim() !== "" ? v.trim() : undefined;

      if (editingLead) {
        const updated = await updateLead(editingLead.id, {
          companyName: form.companyName.trim(),
          contactName: form.contactName.trim(),
          email: cleanVal(form.email),
          phone: cleanVal(form.phone),
          source: form.source,
          notes: cleanVal(form.notes),
          assignedToId: cleanVal(form.assignedToId) ?? null,
        });

        setLeads((current) =>
          current.map((item) => (item.id === updated.id ? updated : item))
        );
      } else {
        const created = await createLead({
          companyName: form.companyName.trim(),
          contactName: form.contactName.trim(),
          email: cleanVal(form.email),
          phone: cleanVal(form.phone),
          source: form.source,
          notes: cleanVal(form.notes),
          assignedToId: cleanVal(form.assignedToId),
        });

        setLeads((current) => [created, ...current]);
      }
      closeModal();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save lead");
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (lead: Lead, status: LeadStatus) => {
    if (lead.status === status) return;
    try {
      setError("");
      const updated = await updateLead(lead.id, { status });
      setLeads((current) =>
        current.map((item) => (item.id === updated.id ? updated : item))
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to update lead status"
      );
    }
  };

  const handleConvert = async (lead: Lead) => {
    if (!window.confirm(`Convert "${lead.companyName}" to a Customer?`))
      return;
    try {
      setError("");
      const updated = await convertLead(lead.id);
      setLeads((current) =>
        current.map((item) => (item.id === updated.id ? updated : item))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to convert lead");
    }
  };

  const handleDelete = async (lead: Lead) => {
    if (
      !window.confirm(
        `Delete ${lead.companyName}? This action cannot be undone.`
      )
    )
      return;
    try {
      setError("");
      await deleteLead(lead.id);
      setLeads((current) => current.filter((item) => item.id !== lead.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete lead");
    }
  };

  // --- CSV Export Logic ---
  const handleExportCSV = () => {
    const exportData = filteredLeads.map((lead) => ({
      "Company Name": lead.companyName,
      "Contact Name": lead.contactName,
      Email: lead.email || "",
      Phone: lead.phone || "",
      Source: lead.source,
      Status: lead.status,
      Notes: lead.notes || "",
      "Created Date": new Date(lead.createdAt).toLocaleDateString(),
    }));

    const csv = Papa.unparse(exportData);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute(
      "download",
      `leads_export_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --- CSV Import Logic ---
  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSaving(true);
    setError("");

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          let count = 0;
          for (const row of results.data as any[]) {
            const companyName = row["Company Name"] || row.companyName;
            const contactName = row["Contact Name"] || row.contactName;

            if (companyName && contactName) {
              const created = await createLead({
                companyName: String(companyName).trim(),
                contactName: String(contactName).trim(),
                email: row.Email || row.email || undefined,
                phone: row.Phone || row.phone || undefined,
                source: (row.Source || row.source || "OTHER").toUpperCase(),
                notes: row.Notes || row.notes || undefined,
              });
              setLeads((current) => [created, ...current]);
              count++;
            }
          }
          if (count === 0) {
            setError("No valid leads found in CSV file.");
          }
        } catch (err) {
          setError(
            err instanceof Error ? err.message : "Failed to import CSV entries"
          );
        } finally {
          setSaving(false);
          e.target.value = "";
        }
      },
      error: (parseErr) => {
        setError(`CSV parse error: ${parseErr.message}`);
        setSaving(false);
        e.target.value = "";
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Leads</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage prospects and track their progress.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportCSV}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            Export CSV
          </button>

          <label className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50">
            Import CSV
            <input
              type="file"
              accept=".csv"
              onChange={handleImportCSV}
              className="hidden"
            />
          </label>

          <button
            type="button"
            onClick={openCreateModal}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            + Add Lead
          </button>
        </div>
      </div>

      <LeadStats stats={statistics} />

      <LeadFilters
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        sourceFilter={sourceFilter}
        onSourceFilterChange={setSourceFilter}
        statuses={statuses}
        sources={sources}
        formatStatus={formatStatus}
        formatSource={formatSource}
      />

      {error && !modalOpen && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <LeadTable
        leads={filteredLeads}
        loading={loading}
        statuses={statuses}
        onEdit={openEditModal}
        onDelete={handleDelete}
        onStatusChange={handleStatusChange}
        onConvert={handleConvert}
        formatStatus={formatStatus}
        formatSource={formatSource}
        statusClass={statusClass}
      />

      <LeadModal
        isOpen={modalOpen}
        editingLead={editingLead}
        form={form}
        sources={sources}
        saving={saving}
        error={error}
        onClose={closeModal}
        onChange={handleChange}
        onSubmit={handleSubmit}
        formatSource={formatSource}
      />
    </div>
  );
}