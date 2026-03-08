export default function AdminDashboard() {
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <p className="text-sm text-slate-500 mb-1">Total Appointments</p>
                    <p className="text-3xl font-bold text-slate-900">124</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <p className="text-sm text-slate-500 mb-1">Pending Requests</p>
                    <p className="text-3xl font-bold text-green-600">8</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <p className="text-sm text-slate-500 mb-1">Total Revenue</p>
                    <p className="text-3xl font-bold text-slate-900">₹45,200</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-50">
                    <h2 className="text-xl font-bold">Recent Activity</h2>
                </div>
                <div className="p-12 text-center text-slate-400">
                    No recent activity to show.
                </div>
            </div>
        </div>
    );
}
