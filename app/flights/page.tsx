import { createClient } from '@/utils/supabase/server'
import SearchBar from '@/components/flight/SearchBar'
import FareCard from '@/components/flight/FareCard'

export const revalidate = 3600

export default async function FlightsPage({ searchParams }: { searchParams: { origin?: string, destination?: string } }) {
    const supabase = await createClient()

    let query = supabase
        .from('flight_fares')
        .select('*')
        .or('status.eq.active,status.eq.hot_deal')
        .order('price', { ascending: true })

    if (searchParams.origin) {
        query = query.ilike('origin', `%${searchParams.origin}%`)
    }
    if (searchParams.destination) {
        query = query.ilike('destination', `%${searchParams.destination}%`)
    }

    const { data: fares } = await query

    return (
        <div className="flex flex-col gap-8 pb-20">
            <div className="bg-blue-600 py-12 text-center text-white">
                <h1 className="text-3xl font-bold">Search Results</h1>
                <div className="mx-auto mt-6 max-w-4xl px-4">
                    <SearchBar />
                </div>
            </div>

            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {fares?.map((fare) => (
                        <FareCard key={fare.id} fare={fare} />
                    ))}
                </div>

                {!fares?.length && (
                    <div className="text-center py-20">
                        <p className="text-gray-500">No flights found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    )
}
