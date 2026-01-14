'use client'

import { createFare, updateFare } from './actions'
import { Database } from '@/types/supabase'

type Fare = Database['public']['Tables']['flight_fares']['Row']

export default function FareForm({ fare }: { fare?: Fare }) {
    const isEditMode = !!fare
    // Bind ID if updating
    const action = isEditMode ? updateFare.bind(null, fare.id) : createFare

    return (
        <form action={action} className="mx-auto max-w-2xl space-y-6 rounded-xl border bg-white p-6 shadow-sm">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">Origin</label>
                    <input
                        name="origin"
                        defaultValue={fare?.origin}
                        placeholder="e.g. Delhi"
                        required
                        className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">Destination</label>
                    <input
                        name="destination"
                        defaultValue={fare?.destination}
                        placeholder="e.g. Dubai"
                        required
                        className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    />
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">Airline</label>
                <input
                    name="airline"
                    defaultValue={fare?.airline}
                    placeholder="e.g. Emirates"
                    required
                    className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">Travel Date</label>
                    <input
                        type="date"
                        name="travel_date"
                        defaultValue={fare?.travel_date}
                        required
                        className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">Price</label>
                    <input
                        type="number"
                        name="price"
                        defaultValue={fare?.price}
                        placeholder="25000"
                        required
                        min="0"
                        className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">Currency</label>
                    <select
                        name="currency"
                        defaultValue={fare?.currency || 'INR'}
                        className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    >
                        <option value="INR">INR</option>
                        <option value="USD">USD</option>
                        <option value="AED">AED</option>
                        <option value="EUR">EUR</option>
                    </select>
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">Status</label>
                <select
                    name="status"
                    defaultValue={fare?.status || 'active'}
                    className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                >
                    <option value="active">Active</option>
                    <option value="hot_deal">Hot Deal</option>
                    <option value="expired">Expired</option>
                </select>
            </div>

            <div className="flex justify-end gap-3 pt-4">
                <a
                    href="/admin/fares"
                    className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
                >
                    Cancel
                </a>
                <button className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700">
                    {isEditMode ? 'Update Fare' : 'Create Fare'}
                </button>
            </div>
        </form>
    )
}
