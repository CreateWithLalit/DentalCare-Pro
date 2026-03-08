export default function AdminAppointmentsPage() {
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-8">Manage Appointments</h1>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-100">
                        <tr>
                            <th className="px-6 py-4 text-sm font-semibold text-slate-600">Patient</th>
                            <th className="px-6 py-4 text-sm font-semibold text-slate-600">Doctor</th>
                            <th className="px-6 py-4 text-sm font-semibold text-slate-600">Date/Time</th>
                            <th className="px-6 py-4 text-sm font-semibold text-slate-600">Status</th>
                            <th className="px-6 py-4 text-sm font-semibold text-slate-600">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-slate-50">
                            <td className="px-6 py-8 text-center text-slate-400" colSpan={5}>
                                No appointments found.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
