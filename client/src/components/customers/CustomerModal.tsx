import type { CustomerInput } from "../../services/customerApi";
import CustomerForm from "./CustomerForm";

interface CustomerModalProps {
  open: boolean;
  editing: boolean;
  form: CustomerInput;
  saving: boolean;
  error: string;
  onChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >,
  ) => void;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
}

export default function CustomerModal({
  open,
  editing,
  form,
  saving,
  error,
  onChange,
  onSubmit,
  onClose,
}: CustomerModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">

        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {editing ? "Edit Customer" : "Add Customer"}
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Enter the customer information below.
            </p>
          </div>

      <button
  type="button"
  onClick={onClose}
  disabled={saving}
  className="text-xl text-slate-400 hover:text-slate-700 disabled:opacity-50"
>
  ×
</button>
        </div>

        <CustomerForm
          form={form}
          saving={saving}
          editing={editing}
          error={error}
          onChange={onChange}
          onSubmit={onSubmit}
          onCancel={onClose}
        />

      </div>
    </div>
  );
}
