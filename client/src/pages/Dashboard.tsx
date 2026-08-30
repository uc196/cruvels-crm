import { useEffect, useState } from "react";
import {
  getDashboard,
  type DashboardData,
} from "../services/DashboardApi";

export default function Dashboard() {
  const [dashboard, setDashboard] =
    useState<DashboardData | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getDashboard();

        setDashboard(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load dashboard",
        );
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-slate-500">
          Loading dashboard...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
        {error}
      </div>
    );
  }

  if (!dashboard) {
    return null;
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(value || 0);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Overview of your CRM activity and sales performance.
        </p>
      </div>

      {/* Main KPI Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Total Leads */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Total Leads
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {dashboard.leads?.total ?? 0}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {dashboard.leads?.new ?? 0} new leads
          </p>
        </div>

        {/* Qualified Leads */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Qualified Leads
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {dashboard.leads?.qualified ?? 0}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Ready for outreach
          </p>
        </div>

        {/* Open Opportunities */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Open Opportunities
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {dashboard.opportunities?.open ?? 0}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Active in pipeline
          </p>
        </div>

        {/* Pipeline Value */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Pipeline Value
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {formatCurrency(Number(dashboard.pipeline?.value ?? 0))}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Total open deal value
          </p>
        </div>

        {/* Won / Lost Deals */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Won / Lost Deals
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {dashboard.opportunities?.won ?? 0} / {dashboard.opportunities?.lost ?? 0}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Closed deals outcome
          </p>
        </div>

        {/* Conversion Rate */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Conversion Rate
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {dashboard.leads?.conversionRate ?? 0}%
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Leads converted
          </p>
        </div>

        {/* Follow-ups Due */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Follow-ups Due
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {dashboard.activities?.pending ?? 0}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Pending activities
          </p>
        </div>

        {/* Total Customers */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Total Customers
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {dashboard.customers?.total ?? 0}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Active accounts
          </p>
        </div>
      </div>

      {/* Sales Pipeline & Opportunity Overview */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-slate-900">
            Sales Pipeline Breakdown
          </h2>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-xs text-slate-500">
                Open Pipeline
              </p>

              <p className="mt-2 text-xl font-bold text-slate-900">
                {formatCurrency(
                  Number(dashboard.pipeline?.value ?? 0),
                )}
              </p>
            </div>

            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-xs text-slate-500">
                Won Value
              </p>

              <p className="mt-2 text-xl font-bold text-slate-900">
                {formatCurrency(
                  Number(dashboard.pipeline?.wonValue ?? 0),
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-slate-900">
            Opportunity Overview
          </h2>

          <div className="mt-5 grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-slate-500">
                Open
              </p>

              <p className="mt-1 text-2xl font-bold text-slate-900">
                {dashboard.opportunities?.open ?? 0}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">
                Won
              </p>

              <p className="mt-1 text-2xl font-bold text-slate-900">
                {dashboard.opportunities?.won ?? 0}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">
                Lost
              </p>

              <p className="mt-1 text-2xl font-bold text-slate-900">
                {dashboard.opportunities?.lost ?? 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lead overview */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-semibold text-slate-900">
          Lead Overview
        </h2>

        <div className="mt-5 grid gap-4 sm:grid-cols-4">
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs text-slate-500">
              Total
            </p>

            <p className="mt-1 text-2xl font-bold text-slate-900">
              {dashboard.leads?.total ?? 0}
            </p>
          </div>

          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs text-slate-500">
              New
            </p>

            <p className="mt-1 text-2xl font-bold text-slate-900">
              {dashboard.leads?.new ?? 0}
            </p>
          </div>

          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs text-slate-500">
              Qualified
            </p>

            <p className="mt-1 text-2xl font-bold text-slate-900">
              {dashboard.leads?.qualified ?? 0}
            </p>
          </div>

          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs text-slate-500">
              Converted
            </p>

            <p className="mt-1 text-2xl font-bold text-slate-900">
              {dashboard.leads?.converted ?? 0}
            </p>
          </div>
        </div>
      </div>

      {/* Recent activities */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="font-semibold text-slate-900">
            Recent Activities
          </h2>
        </div>

        {!dashboard.recentActivities || dashboard.recentActivities.length === 0 ? (
          <div className="px-6 py-10 text-center text-sm text-slate-500">
            No recent activities.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {dashboard.recentActivities.map(
              (activity) => (
                <div
                  key={activity.id}
                  className="px-6 py-4"
                >
                  <p className="text-sm font-medium text-slate-900">
                    {activity.title || activity.subject || activity.type}
                  </p>

                  {activity.description && (
                    <p className="mt-1 text-sm text-slate-500">
                      {activity.description}
                    </p>
                  )}

                  <p className="mt-1 text-xs text-slate-400">
                    {new Date(
                      activity.createdAt,
                    ).toLocaleString()}
                  </p>
                </div>
              ),
            )}
          </div>
        )}
      </div>
    </div>
  );
}