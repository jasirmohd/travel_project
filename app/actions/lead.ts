'use server'

import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export async function submitLead(formData: FormData) {
    const supabase = await createClient()

    const name = formData.get('name') as string
    const phone = formData.get('phone') as string
    const fareId = formData.get('fareId') as string
    const origin = formData.get('origin') as string
    const destination = formData.get('destination') as string
    const price = formData.get('price') as string
    const currency = formData.get('currency') as string
    const date = formData.get('date') as string

    if (!phone || !fareId) {
        // Basic validation
        return { error: 'Phone number is required' }
    }

    // Save to database
    const { error } = await supabase.from('leads').insert({
        name,
        phone,
        fare_id: fareId,
        route: `${origin} to ${destination}`,
        status: 'new'
    })

    if (error) {
        console.error('Error saving lead:', error)
        // We might still want to redirect user to WhatsApp even if DB fails
    }

    // Construct WhatsApp URL
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
    const message = `Hi, I'm interested in the flight from ${origin} to ${destination} on ${date} for ${currency} ${price}. My name is ${name}.`
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

    redirect(whatsappUrl)
}
