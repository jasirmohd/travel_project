'use client'

import { useState } from 'react'
import { format } from 'date-fns'
import { Plane, Calendar, Phone } from 'lucide-react'
import { Database } from '@/types/supabase'
import LeadModal from './LeadModal'

type Fare = Database['public']['Tables']['flight_fares']['Row']

interface FareCardProps {
    fare: Fare
}

export default function FareCard({ fare }: FareCardProps) {
    const [isModalOpen, setIsModalOpen] = useState(false)
    // We don't need direct whatsapp link if using modal, but kept for fallback reference if needed

    return (
        <>
            <div className="group relative overflow-hidden rounded-xl border bg-white shadow-sm transition-all hover:shadow-md">
                <div className="p-5">
                    <div className="flex items-start justify-between">
                        <div>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <span className="font-medium text-blue-600">{fare.airline}</span>
                                <span>•</span>
                                <span className="flex items-center gap-1">
                                    <Calendar className="h-3 w-3" />
                                    {format(new Date(fare.travel_date), 'MMM d, yyyy')}
                                </span>
                            </div>
                            <div className="mt-2 flex items-center gap-2 text-lg font-bold text-gray-900">
                                {fare.origin}
                                <Plane className="h-4 w-4 rotate-90 text-gray-400" />
                                {fare.destination}
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-xs text-gray-500">Starting from</div>
                            <div className="text-xl font-bold text-gray-900">
                                {fare.currency} {fare.price.toLocaleString()}
                            </div>
                        </div>
                    </div>

                    <div className="mt-4">
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 font-medium text-white transition-colors hover:bg-[#128C7E]"
                        >
                            <Phone className="h-4 w-4" />
                            Enquire on WhatsApp
                        </button>
                    </div>
                </div>

                {fare.status === 'hot_deal' && (
                    <div className="absolute top-0 right-0 rounded-bl-lg bg-orange-500 px-3 py-1 text-xs font-bold text-white">
                        HOT DEAL
                    </div>
                )}
            </div>

            <LeadModal
                fare={fare}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    )
}
