'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function bulkUploadFares(fares: any[]) {
    const supabase = await createClient()

    // Validate and map data
    const validFares = fares.map(fare => ({
        origin: fare.Origin || fare.origin,
        destination: fare.Destination || fare.destination,
        airline: fare.Airline || fare.airline,
        travel_date: fare.Date || fare.travel_date, // Assumes YYYY-MM-DD or valid date string
        price: Number(fare.Price || fare.price),
        currency: fare.Currency || fare.currency || 'INR',
        status: 'active'
    })).filter(f => f.origin && f.destination && f.price > 0 && f.travel_date)

    if (validFares.length === 0) {
        return { error: 'No valid fares found in CSV' }
    }

    const { error } = await supabase.from('flight_fares').insert(validFares)

    if (error) {
        console.error('Bulk upload error:', error)
        return { error: 'Failed to upload fares. Please check the CSV format.' }
    }

    revalidatePath('/admin/fares')
    return { success: true, count: validFares.length }
}
