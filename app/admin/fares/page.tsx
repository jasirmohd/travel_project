import { createClient } from '@/utils/supabase/server'
import { Plus, Edit, Trash, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { deleteFare } from './actions'

export default async function FaresPage() {
    const supabase = await createClient()
    const { data: fares, error } = await supabase
        .from('flight_fares')
        .select('*')
        .order('created_at', { ascending: false })

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-900">Flight Fares</h1>
                <Link
                    href="/admin/fares/new"
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
                >
                    <Plus className="h-5 w-5" />
                    Add New Fare
                </Link>
            </div>

            <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
                <table className="w-full text-left text-sm text-gray-500">
                    <thead className="bg-gray-50 text-xs uppercase text-gray-700">
                        <tr>
                            <th className="px-6 py-3">Route</th>
                            <th className="px-6 py-3">Airline</th>
                            <th className="px-6 py-3">Date</th>
                            <th className="px-6 py-3">Price</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {fares?.map((fare) => (
                            <tr key={fare.id} className="border-b bg-white hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">
                                    {fare.origin} <span className="text-gray-400">→</span> {fare.destination}
                                </td>
                                <td className="px-6 py-4">{fare.airline}</td>
                                <td className="px-6 py-4">{new Date(fare.travel_date).toLocaleDateString()}</td>
                                <td className="px-6 py-4">
                                    {fare.currency} {fare.price.toLocaleString()}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${fare.status === 'active' ? 'bg-green-100 text-green-800' :
                                            fare.status === 'hot_deal' ? 'bg-orange-100 text-orange-800' :
                                                'bg-gray-100 text-gray-800'
                                        }`}>
                                        {fare.status.replace('_', ' ').toUpperCase()}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <Link
                                            href={`/admin/fares/${fare.id}`}
                                            className="rounded p-1 text-gray-500 hover:bg-gray-100 hover:text-blue-600"
                                        >
                                            <Edit className="h-4 w-4" />
                                        </Link>
                                        <form action={deleteFare.bind(null, fare.id)}>
                                            <button className="rounded p-1 text-gray-500 hover:bg-gray-100 hover:text-red-600">
                                                <Trash className="h-4 w-4" />
                                            </button>
                                        </form>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {!fares?.length && (
                            <tr>
                                <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                                    <div className="flex flex-col items-center gap-2">
                                        <AlertCircle className="h-8 w-8 text-gray-300" />
                                        <p>No flight fares found. Create one to get started.</p>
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
