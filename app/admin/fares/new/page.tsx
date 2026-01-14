import FareForm from '../FareForm'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function NewFarePage() {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
                <Link href="/admin/fares" className="rounded-full p-2 hover:bg-gray-100">
                    <ArrowLeft className="h-5 w-5" />
                </Link>
                <h1 className="text-2xl font-bold text-gray-900">Add New Fare</h1>
            </div>

            <FareForm />
        </div>
    )
}
