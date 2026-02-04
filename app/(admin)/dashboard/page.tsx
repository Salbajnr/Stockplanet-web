import { AdminLayout } from "@/app/components/AdminLayout";

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-gray-600 text-sm font-medium">Total Users</h3>
            <p className="text-4xl font-bold mt-2">--</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-gray-600 text-sm font-medium">
              Total Balance
            </h3>
            <p className="text-4xl font-bold mt-2">--</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-gray-600 text-sm font-medium">
              Recent Transactions
            </h3>
            <p className="text-4xl font-bold mt-2">--</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
