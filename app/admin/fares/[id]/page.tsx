import FareForm from '../FareForm'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { createClient } from '@/utils/supabase/server'
import { notFound } from 'next/navigation'

export default async function EditFarePage({ params }: { params: { id: string } }) {
    const supabase = await createClient()
    const { data: fare } = await supabase.from('flight_fares').select('*').eq('id', params.id).single()

    if (!fare) {
        notFound()
    }

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
                <Link href="/admin/fares" className="rounded-full p-2 hover:bg-gray-100">
                    <ArrowLeft className="h-5 w-5" />
                </Link>
                <h1 className="text-2xl font-bold text-gray-900">Edit Fare</h1>
            </div>

            <FareForm fare={fare} />
        </div>
    )
}
