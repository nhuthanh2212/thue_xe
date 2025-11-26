import SidebarAdmin from "../../component/SidebarAdmin";

const AdminPage: React.FC = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      <SidebarAdmin />

      {/* Content */}
      <main className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-4">
            <h2 className="font-semibold text-lg mb-2">Total Users</h2>
            <p className="text-2xl font-bold">120</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <h2 className="font-semibold text-lg mb-2">Active Bookings</h2>
            <p className="text-2xl font-bold">85</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <h2 className="font-semibold text-lg mb-2">Revenue</h2>
            <p className="text-2xl font-bold text-green-600">₫120,000,000</p>
          </div>
        </div>

        <div className="mt-6 bg-white p-4 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-2">Recent Activities</h2>
          <ul className="divide-y">
            <li className="py-2">User John booked Toyota Vios</li>
            <li className="py-2">New user registered: Jane</li>
            <li className="py-2">Booking canceled: Honda Civic</li>
          </ul>
        </div>
      </main>
    </div>
  );
};

export default AdminPage;
