import { createClient } from '@/utils/supabase/server'
import SearchBar from '@/components/flight/SearchBar'
import FareCard from '@/components/flight/FareCard'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

// Assuming route params like /flights/delhi-dubai
export default async function FlightRoutePage({ params }: { params: { slug: string } }) {
    const { slug } = params
    // Parse origin and destination from slug "origin-destination"
    // This is a simple implementation. 
    // Real world slug parsing might be more complex if city names have hyphens.
    const parts = slug.split('-')
    // We'll take the first part as origin and the rest as destination to handle multi-word cities partially
    // Ideally, we'd pass query params or IDs, but let's stick to the requested structure.

    if (parts.length < 2) {
        return (
            <div className="container mx-auto py-20 text-center">
                <h1 className="text-2xl font-bold">Invalid Route</h1>
                <Link href="/" className="text-blue-600 hover:underline">Go Home</Link>
            </div>
        )
    }

    const origin = parts[0]
    const destination = parts.slice(1).join('-')
    // Note: This logic is fragile for "New York" -> "new-york". 
    // For this demo, we assume single word cities or we rely on partial matching ILIKE.

    const supabase = await createClient()

    // Use ILIKE for flexible matching
    const { data: fares } = await supabase
        .from('flight_fares')
        .select('*')
        .ilike('origin', origin)
        .ilike('destination', destination)
        .in('status', ['active', 'hot_deal'])
        .order('price', { ascending: true })

    return (
        <div className="flex flex-col gap-8 pb-20">
            <div className="bg-white border-b py-8">
                <div className="container mx-auto px-4">
                    <Link href="/" className="inline-flex items-center gap-2 text-sm text-gray-500 mb-4 hover:text-blue-600">
                        <ArrowLeft className="h-4 w-4" />
                        Back to Search
                    </Link>
                    <h1 className="text-3xl font-bold capitalize text-gray-900">
                        Flights from {origin} to {destination}
                    </h1>
                </div>
            </div>

            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {fares?.map((fare) => (
                        <FareCard key={fare.id} fare={fare} />
                    ))}
                </div>

                {!fares?.length && (
                    <div className="flex flex-col items-center justify-center py-20 bg-white rounded-lg border border-dashed">
                        <p className="text-lg text-gray-600 font-medium">No direct flights found for this route.</p>
                        <p className="text-gray-500 text-sm mt-2">Try searching for a different date or route.</p>
                        <div className="mt-6 w-full max-w-md">
                            <SearchBar />
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
