import { useEffect, useMemo, useState } from "react";
import {
  createActivity,
  deleteActivity,
  getActivities,
  updateActivity,
  type Activity,
  type ActivityInput,
  type ActivityType,
} from "../services/activityApi";

import { getLeads, type Lead } from "../services/leadApi";
import { getCustomers, type Customer } from "../services/customerApi";
import { getOpportunities, type Opportunity } from "../services/opportunityApi";

import ActivityTable from "../components/activities/ActivityTable";
import ActivityModal from "../components/activities/ActivityModal";

const emptyForm: ActivityInput = {
  type: "CALL",
  title: "",
  description: "",
  dueDate: "",
  completed: false,
  leadId: "",
  customerId: "",
  opportunityId: "",
};

const typeLabels: Record<ActivityType, string> = {
  CALL: "Call",
  EMAIL: "Email",
  MEETING: "Meeting",
  FOLLOW_UP: "Follow Up",
  NOTE: "Note",
};

export default function Activities() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<ActivityType | "">("");
  const [completedFilter, setCompletedFilter] = useState<"ALL" | "PENDING" | "COMPLETED">("ALL");
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ActivityInput>(emptyForm);

  useEffect(() => {
    loadAllData();
  }, []);

  async function loadAllData() {
    try {
      setLoading(true);
      setError("");

      const [actRes, leadRes, custRes, oppRes] = await Promise.allSettled([
        getActivities(),
        getLeads(),
        getCustomers(),
        getOpportunities(),
      ]);

      if (actRes.status === "fulfilled") setActivities(actRes.value || []);
      if (leadRes.status === "fulfilled") setLeads(leadRes.value || []);
      if (custRes.status === "fulfilled") setCustomers(custRes.value || []);
      if (oppRes.status === "fulfilled") setOpportunities(oppRes.value || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load activity data");
    } finally {
      setLoading(false);
    }
  }

  const filteredActivities = useMemo(() => {
    const query = search.toLowerCase().trim();

    return activities.filter((activity) => {
      const related =
        activity.customer?.companyName ||
        activity.lead?.companyName ||
        activity.opportunity?.title ||
        "";

      const matchesSearch =
        !query ||
        activity.title.toLowerCase().includes(query) ||
        activity.description?.toLowerCase().includes(query) ||
        related.toLowerCase().includes(query);

      const matchesType = !typeFilter || activity.type === typeFilter;

      const matchesCompleted =
        completedFilter === "ALL" ||
        (completedFilter === "COMPLETED" && activity.completed) ||
        (completedFilter === "PENDING" && !activity.completed);

      return matchesSearch && matchesType && matchesCompleted;
    });
  }, [activities, search, typeFilter, completedFilter]);

  const totalActivities = activities.length;
  const pendingActivities = activities.filter((a) => !a.completed).length;
  const completedActivities = activities.filter((a) => a.completed).length;
  const upcomingActivities = activities.filter((a) => {
    if (!a.dueDate || a.completed) return false;
    return new Date(a.dueDate) >= new Date();
  }).length;

  const openCreateModal = () => {
    setEditing(false);
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setModalOpen(true);
  };

  const openEditModal = (activity: Activity) => {
    setEditing(true);
    setEditingId(activity.id);
    setError("");

    setForm({
      type: activity.type,
      title: activity.title,
      description: activity.description ?? "",
      dueDate: activity.dueDate ? activity.dueDate.slice(0, 10) : "",
      completed: activity.completed,
      leadId: activity.leadId ?? "",
      customerId: activity.customerId ?? "",
      opportunityId: activity.opportunityId ?? "",
    });

    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;
    setModalOpen(false);
    setEditing(false);
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const newValue = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;

    setForm((current) => ({
      ...current,
      [name]: newValue,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.title.trim()) {
      setError("Activity title is required");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const payload: ActivityInput = {
        type: form.type,
        title: form.title.trim(),
        description: form.description?.trim() || undefined,
        dueDate: form.dueDate || undefined,
        completed: form.completed ?? false,
        leadId: form.leadId || undefined,
        customerId: form.customerId || undefined,
        opportunityId: form.opportunityId || undefined,
      };

      if (editing && editingId) {
        const updated = await updateActivity(editingId, payload);
        setActivities((current) =>
          current.map((act) => (act.id === updated.id ? updated : act))
        );
      } else {
        const created = await createActivity(payload);
        setActivities((current) => [created, ...current]);
      }

      closeModal();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save activity");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (activity: Activity) => {
    if (!window.confirm(`Delete "${activity.title}"? This action cannot be undone.`)) return;

    try {
      setError("");
      await deleteActivity(activity.id);
      setActivities((current) => current.filter((item) => item.id !== activity.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete activity");
    }
  };

  const handleToggleComplete = async (activity: Activity) => {
    try {
      setError("");
      const updated = await updateActivity(activity.id, {
        completed: !activity.completed,
      });

      setActivities((current) =>
        current.map((item) => (item.id === updated.id ? updated : item))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update activity");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Activities</h1>
          <p className="mt-1 text-sm text-slate-500">
            Track calls, emails, meetings, follow-ups and notes.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          + Add Activity
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total Activities</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{totalActivities}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Pending</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{pendingActivities}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Completed</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{completedActivities}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Upcoming</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{upcomingActivities}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search activities..."
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as ActivityType | "")}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          >
            <option value="">All Types</option>
            {(Object.keys(typeLabels) as ActivityType[]).map((type) => (
              <option key={type} value={type}>{typeLabels[type]}</option>
            ))}
          </select>

          <select
            value={completedFilter}
            onChange={(e) => setCompletedFilter(e.target.value as "ALL" | "PENDING" | "COMPLETED")}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          >
            <option value="ALL">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </div>
      </div>

      {error && !modalOpen && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <ActivityTable
        activities={filteredActivities}
        loading={loading}
        onEdit={openEditModal}
        onDelete={handleDelete}
        onToggleComplete={handleToggleComplete}
      />

      <ActivityModal
        open={modalOpen}
        editing={editing}
        form={form}
        leads={leads}
        customers={customers}
        opportunities={opportunities}
        saving={saving}
        error={error}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onClose={closeModal}
      />
    </div>
  );
}