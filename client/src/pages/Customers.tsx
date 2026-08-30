
import { useEffect, useMemo, useState } from "react";
import {
  createCustomer,
  deleteCustomer,
  getCustomers,
  updateCustomer,
  type Customer,
  type CustomerInput,
} from "../services/customerApi";

import CustomerStats from "../components/customers/CustomerStats";
import CustomerSearch from "../components/customers/CustomerSearch";
import CustomerTable from "../components/customers/CustomerTable";
import CustomerModal from "../components/customers/CustomerModal";

const emptyForm: CustomerInput = {
  companyName: "",
  contactName: "",
  email: "",
  phone: "",
  industry: "",
  address: "",
  notes: "",
};

export default function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingCustomer, setEditingCustomer] =
    useState<Customer | null>(null);

  const [form, setForm] =
    useState<CustomerInput>(emptyForm);

  useEffect(() => {
    loadCustomers();
  }, []);

  async function loadCustomers() {
    try {
      setLoading(true);
      setError("");

      const data = await getCustomers();
      setCustomers(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load customers",
      );
    } finally {
      setLoading(false);
    }
  }

  const filteredCustomers = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return customers;

    return customers.filter((customer) =>
      [
        customer.companyName,
        customer.contactName,
        customer.email,
        customer.phone,
        customer.industry,
      ]
        .filter(Boolean)
        .some((value) =>
          value!.toLowerCase().includes(query),
        ),
    );
  }, [customers, search]);

  // const industries = useMemo(
  //   () =>
  //     new Set(
  //       customers
  //         .map((customer) => customer.industry)
  //         .filter(Boolean),
  //     ).size,
  //   [customers],
  // );

  const openCreateModal = () => {
    setEditingCustomer(null);
    setForm(emptyForm);
    setError("");
    setShowModal(true);
  };

  const openEditModal = (customer: Customer) => {
    setEditingCustomer(customer);

    setForm({
      companyName: customer.companyName,
      contactName: customer.contactName,
      email: customer.email ?? "",
      phone: customer.phone ?? "",
      industry: customer.industry ?? "",
      address: customer.address ?? "",
      notes: customer.notes ?? "",
    });

    setError("");
    setShowModal(true);
  };

  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setEditingCustomer(null);
    setForm(emptyForm);
    setError("");
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent,
  ) => {
    e.preventDefault();

    if (!form.companyName.trim()) {
      setError("Company name is required");
      return;
    }

    if (!form.contactName.trim()) {
      setError("Contact name is required");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const payload: CustomerInput = {
        ...form,
        companyName: form.companyName.trim(),
        contactName: form.contactName.trim(),
        email: form.email?.trim() || undefined,
        phone: form.phone?.trim() || undefined,
        industry: form.industry?.trim() || undefined,
        address: form.address?.trim() || undefined,
        notes: form.notes?.trim() || undefined,
      };

      if (editingCustomer) {
        const updated = await updateCustomer(
          editingCustomer.id,
          payload,
        );

        setCustomers((current) =>
          current.map((customer) =>
            customer.id === updated.id
              ? updated
              : customer,
          ),
        );
      } else {
        const created = await createCustomer(payload);

        setCustomers((current) => [
          created,
          ...current,
        ]);
      }

      closeModal();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to save customer",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (customer: Customer) => {
    const confirmed = window.confirm(
      `Delete ${customer.companyName}? This action cannot be undone.`,
    );

    if (!confirmed) return;

    try {
      setError("");

      await deleteCustomer(customer.id);

      setCustomers((current) =>
        current.filter(
          (item) => item.id !== customer.id,
        ),
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to delete customer",
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Customers
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage your CRM customers and contacts.
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            + Add Customer
          </button>
        </div>

   <CustomerStats
  customers={customers}
  showingCount={filteredCustomers.length}
/>
        <CustomerSearch
          value={search}
          onChange={setSearch}
        />

        {error && !showModal && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <CustomerTable
          customers={filteredCustomers}
          loading={loading}
          onEdit={openEditModal}
          onDelete={handleDelete}
        />

        <CustomerModal
          open={showModal}
          editing={!!editingCustomer}
          form={form}
          saving={saving}
          error={error}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onClose={closeModal}
        />
      </div>
    </div>
  );
}

