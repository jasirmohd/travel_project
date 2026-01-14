'use client'

import { useState } from 'react'
import { X, Phone, Loader2 } from 'lucide-react'
import { submitLead } from '@/app/actions/lead'
import { Database } from '@/types/supabase'

type Fare = Database['public']['Tables']['flight_fares']['Row']

export default function LeadModal({ fare, isOpen, onClose }: { fare: Fare, isOpen: boolean, onClose: () => void }) {
    const [isSubmitting, setIsSubmitting] = useState(false)

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 transition-opacity">
            <div className="w-full max-w-md rounded-lg bg-white shadow-xl">
                <div className="flex items-center justify-between border-b p-4">
                    <h3 className="text-lg font-semibold text-gray-900">Enquire via WhatsApp</h3>
                    <button onClick={onClose} className="rounded-full p-1 hover:bg-gray-100">
                        <X className="h-5 w-5 text-gray-500" />
                    </button>
                </div>

                <div className="p-6">
                    <p className="mb-4 text-sm text-gray-500">
                        Enter your details to chat with our agent about the <strong>{fare.origin} to {fare.destination}</strong> flight.
                    </p>

                    <form action={async (formData) => {
                        await submitLead(formData)
                        // We could handle error here if submitLead returned it, but we are redirecting in submitLead.
                    }} onSubmit={() => setIsSubmitting(true)} className="flex flex-col gap-4">
                        <input type="hidden" name="fareId" value={fare.id} />
                        <input type="hidden" name="origin" value={fare.origin} />
                        <input type="hidden" name="destination" value={fare.destination} />
                        <input type="hidden" name="price" value={fare.price} />
                        <input type="hidden" name="currency" value={fare.currency} />
                        <input type="hidden" name="date" value={fare.travel_date} />

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">Name (Optional)</label>
                            <input
                                name="name"
                                type="text"
                                placeholder="John Doe"
                                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">Phone Number *</label>
                            <input
                                name="phone"
                                type="tel"
                                required
                                placeholder="+91 98765 43210"
                                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] py-2.5 font-medium text-white hover:bg-[#128C7E] disabled:opacity-70"
                        >
                            {isSubmitting ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Phone className="h-4 w-4" />
                            )}
                            {isSubmitting ? 'Redirecting...' : 'Continue to WhatsApp'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}
