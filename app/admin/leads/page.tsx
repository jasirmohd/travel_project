import { createClient } from '@/utils/supabase/server'
import { AlertCircle, Calendar, Phone } from 'lucide-react'
import { updateLeadStatus } from './actions'

export default async function LeadsPage() {
    const supabase = await createClient()
    const { data: leads } = await supabase
        .from('leads')
        .select('*, flight_fares(origin, destination, airline)')
        .order('created_at', { ascending: false })

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-900">Leads & Enquiries</h1>
            </div>

            <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
                <table className="w-full text-left text-sm text-gray-500">
                    <thead className="bg-gray-50 text-xs uppercase text-gray-700">
                        <tr>
                            <th className="px-6 py-3">Customer</th>
                            <th className="px-6 py-3">Route / Flight</th>
                            <th className="px-6 py-3">Lead Source</th>
                            <th className="px-6 py-3">Date</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leads?.map((lead) => (
                            <tr key={lead.id} className="border-b bg-white hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">
                                    {lead.name ? <div>{lead.name}</div> : <div className="italic text-gray-400">No Name</div>}
                                    <a href={`tel:${lead.phone}`} className="flex items-center gap-1 text-xs text-blue-600 hover:underline">
                                        <Phone className="h-3 w-3" />
                                        {lead.phone}
                                    </a>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="font-medium text-gray-900">{lead.route}</div>
                                    {/* @ts-ignore: nested join */}
                                    {lead.flight_fares && (
                                        /* @ts-ignore */
                                        <div className="text-xs text-gray-500">{lead.flight_fares.airline}</div>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    Fare Card Enquiry
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-1">
                                        <Calendar className="h-3 w-3" />
                                        {new Date(lead.created_at).toLocaleDateString()}
                                    </div>
                                    <div className="text-xs text-gray-400">
                                        {new Date(lead.created_at).toLocaleTimeString()}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${lead.status === 'new' ? 'bg-blue-100 text-blue-800' :
                                            lead.status === 'contacted' ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-green-100 text-green-800'
                                        }`}>
                                        {lead.status.toUpperCase()}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <form className="flex items-center justify-end gap-2">
                                        {/* We can use bind for actions or just simple buttons with formAction in React 18+ */}
                                        {/* Simplified status updating for demo */}
                                        {lead.status !== 'contacted' && lead.status !== 'closed' && (
                                            <button formAction={updateLeadStatus.bind(null, lead.id, 'contacted')} className="text-xs text-blue-600 hover:underline">
                                                Mark Contacted
                                            </button>
                                        )}
                                        {lead.status !== 'closed' && (
                                            <button formAction={updateLeadStatus.bind(null, lead.id, 'closed')} className="text-xs text-green-600 hover:underline">
                                                Mark Closed
                                            </button>
                                        )}
                                    </form>
                                </td>
                            </tr>
                        ))}
                        {!leads?.length && (
                            <tr>
                                <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                                    <div className="flex flex-col items-center gap-2">
                                        <AlertCircle className="h-8 w-8 text-gray-300" />
                                        <p>No leads received yet.</p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
