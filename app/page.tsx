import { createClient } from '@/utils/supabase/server'
import SearchBar from '@/components/flight/SearchBar'
import FareCard from '@/components/flight/FareCard'

// Revalidate page every hour for fresh deals
export const revalidate = 3600

export default async function Home() {
  const supabase = await createClient()

  // Fetch featured fares (active or hot_deal)
  const { data: fares } = await supabase
    .from('flight_fares')
    .select('*')
    .or('status.eq.active,status.eq.hot_deal')
    .order('price', { ascending: true })
    .limit(6)

  return (
    <div className="flex flex-col gap-10 pb-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold md:text-6xl">
            Find Your Perfect Flight
          </h1>
          <p className="mt-4 text-lg text-blue-100 opacity-90">
            Compare fares and book directly via WhatsApp with our agents.
          </p>

          <div className="mx-auto mt-10 max-w-4xl">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Featured Fares Section */}
      <section className="container mx-auto px-4">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Featured Deals</h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {fares?.map((fare) => (
            <FareCard key={fare.id} fare={fare} />
          ))}
        </div>

        {!fares?.length && (
          <div className="text-center py-20 bg-white rounded-lg border border-dashed">
            <p className="text-gray-500">No active flight deals found at the moment.</p>
          </div>
        )}
      </section>
    </div>
  )
}
