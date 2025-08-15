export default function Dashboard() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-4 hidden md:block">
        <div className="text-xl font-bold mb-6">Logo</div>
        <nav className="space-y-2">
          {[
            "Dashboard",
            "Applications",
            "Billing",
            "Rate Card",
            "Agreement Copy",
            "Notices",
          ].map((item, i) => (
            <div
              key={i}
              className="p-2 rounded hover:bg-gray-700 cursor-pointer"
            >
              {item}
            </div>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 bg-gray-100">
        {/* Navbar */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-sm text-gray-500">Home / Dashboard</div>
          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Search..."
              className="border p-2 rounded"
            />
            <button>🔔</button>
            <div className="flex items-center gap-2">
              <span className="font-medium">John Doe</span>
              <span className="text-sm text-gray-500">12 Feb 2025</span>
            </div>
          </div>
        </div>

        {/* Total KYCs Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="text-lg font-semibold">New KYC</h3>
            <p className="text-2xl font-bold">120</p>
            <span className="text-green-600">↑ 5%</span>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h3 className="text-lg font-semibold">Modified KYC</h3>
            <p className="text-2xl font-bold">80</p>
            <span className="text-red-600">↓ 3%</span>
          </div>
        </div>

        {/* Bar Chart Placeholder */}
        <div className="bg-white p-4 rounded shadow mb-6">
          <h3 className="text-lg font-semibold mb-4">KYC Comparison</h3>
          <div className="h-48 bg-gray-200 flex items-center justify-center">
            Bar Chart
          </div>
        </div>

        {/* KYC Status Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {[
            "KYC Initiated",
            "Under Process",
            "Registered",
            "Validated",
            "Hold",
            "Docs Pending",
          ].map((status, i) => (
            <div key={i} className="bg-white p-4 rounded shadow">
              <h3 className="font-semibold">{status}</h3>
              <p className="text-2xl font-bold">0</p>
            </div>
          ))}
        </div>

        {/* Categories + Circular Chart */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Categories</h3>
            <div>Progress Bars Here</div>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Solicited vs Unsolicited</h3>
            <div className="h-40 bg-gray-200 flex items-center justify-center">
              Circular Chart
            </div>
          </div>
        </div>

        {/* PAN & Data Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">No. of PANs Solicited</h3>
            <p>With Image: 0</p>
            <p>Without Image: 0</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">Data Received</h3>
            <p>With Image: 0</p>
            <p>Without Image: 0</p>
          </div>
        </div>
      </main>
    </div>
  );
}
