import { createClient } from '@/utils/supabase/server'
import { Users, Plane, CheckCircle } from 'lucide-react'

export default async function AdminDashboard() {
    const supabase = await createClient()

    // Parallel data fetching
    const [
        { count: faresCount },
        { count: leadsCount },
        { count: activeFaresCount }
    ] = await Promise.all([
        supabase.from('flight_fares').select('*', { count: 'exact', head: true }),
        supabase.from('leads').select('*', { count: 'exact', head: true }),
        supabase.from('flight_fares').select('*', { count: 'exact', head: true }).eq('status', 'active')
    ])

    // Simple aggregation for recent leads
    const { data: recentLeads } = await supabase
        .from('leads')
        .select('*, flight_fares(origin, destination)')
        .order('created_at', { ascending: false })
        .limit(5)

    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                <p className="text-gray-500">Welcome back, Admin.</p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
                            <Plane className="h-6 w-6" />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-gray-500">Total Fares</div>
                            <div className="text-2xl font-bold text-gray-900">{faresCount || 0}</div>
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="rounded-lg bg-green-100 p-3 text-green-600">
                            <CheckCircle className="h-6 w-6" />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-gray-500">Active Fares</div>
                            <div className="text-2xl font-bold text-gray-900">{activeFaresCount || 0}</div>
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="rounded-lg bg-purple-100 p-3 text-purple-600">
                            <Users className="h-6 w-6" />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-gray-500">Total Enquiries</div>
                            <div className="text-2xl font-bold text-gray-900">{leadsCount || 0}</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-xl border bg-white shadow-sm">
                    <div className="border-b px-6 py-4">
                        <h2 className="font-semibold text-gray-900">Recent Enquiries</h2>
                    </div>
                    <div className="p-6">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-gray-500">
                                <thead className="bg-gray-50 text-xs uppercase text-gray-700">
                                    <tr>
                                        <th className="px-6 py-3">Customer</th>
                                        <th className="px-6 py-3">Route</th>
                                        <th className="px-6 py-3">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentLeads?.map((lead) => (
                                        <tr key={lead.id} className="border-b bg-white hover:bg-gray-50">
                                            <td className="px-6 py-4 font-medium text-gray-900">
                                                {lead.name}<br />
                                                <span className="text-xs text-gray-400">{lead.phone}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                {lead.route}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${lead.status === 'new' ? 'bg-blue-100 text-blue-800' :
                                                    lead.status === 'contacted' ? 'bg-yellow-100 text-yellow-800' :
                                                        'bg-green-100 text-green-800'
                                                    }`}>
                                                    {lead.status.toUpperCase()}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                    {!recentLeads?.length && (
                                        <tr>
                                            <td colSpan={3} className="px-6 py-4 text-center text-gray-500">
                                                No enquiries yet.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border bg-white shadow-sm">
                    <div className="border-b px-6 py-4">
                        <h2 className="font-semibold text-gray-900">Top Routes</h2>
                    </div>
                    <div className="p-6">
                        <div className="flex flex-col gap-4">
                            {/* Note: In real app, perform aggregation query. For now we use seed/mock or just hint UI */}
                            <div className="flex items-center justify-between border-b pb-2">
                                <span className="font-medium text-gray-700">Delhi - Dubai</span>
                                <span className="rounded bg-blue-100 px-2 py-1 text-xs font-bold text-blue-600">High Demand</span>
                            </div>
                            <div className="flex items-center justify-between border-b pb-2">
                                <span className="font-medium text-gray-700">Mumbai - London</span>
                                <span className="rounded bg-gray-100 px-2 py-1 text-xs font-bold text-gray-600">Avg Demand</span>
                            </div>
                            <div className="text-center text-xs text-gray-400 mt-4">
                                Analytics data requires more volume.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

