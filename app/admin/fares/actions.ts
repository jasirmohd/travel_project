'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { Database } from '@/types/supabase'

type FareInsert = Database['public']['Tables']['flight_fares']['Insert']
type FareUpdate = Database['public']['Tables']['flight_fares']['Update']

export async function createFare(formData: FormData) {
    const supabase = await createClient()

    const fare: FareInsert = {
        origin: formData.get('origin') as string,
        destination: formData.get('destination') as string,
        airline: formData.get('airline') as string,
        travel_date: formData.get('travel_date') as string,
        price: Number(formData.get('price')),
        currency: (formData.get('currency') as string) || 'INR',
        status: (formData.get('status') as 'active' | 'expired' | 'hot_deal') || 'active',
    }

    const { error } = await supabase.from('flight_fares').insert(fare)

    if (error) {
        console.error('Error creating fare:', error)
        return
    }

    revalidatePath('/admin/fares')
    redirect('/admin/fares')
}

export async function updateFare(id: string, formData: FormData) {
    const supabase = await createClient()

    const fare: FareUpdate = {
        origin: formData.get('origin') as string,
        destination: formData.get('destination') as string,
        airline: formData.get('airline') as string,
        travel_date: formData.get('travel_date') as string,
        price: Number(formData.get('price')),
        currency: (formData.get('currency') as string) || 'INR',
        status: (formData.get('status') as 'active' | 'expired' | 'hot_deal'),
        updated_at: new Date().toISOString(),
    }

    const { error } = await supabase.from('flight_fares').update(fare).eq('id', id)

    if (error) {
        console.error('Error updating fare:', error)
        return
    }

    revalidatePath('/admin/fares')
    redirect('/admin/fares')
}

export async function deleteFare(id: string) {
    const supabase = await createClient()

    const { error } = await supabase.from('flight_fares').delete().eq('id', id)

    if (error) {
        console.error('Failed to delete fare', error)
        return
    }

    revalidatePath('/admin/fares')
}
