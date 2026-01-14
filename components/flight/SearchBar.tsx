'use client'

import { Search } from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'
import { FormEvent } from 'react'

export default function SearchBar() {
    const router = useRouter()
    const searchParams = useSearchParams()

    const handleSearch = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        const formValues = Object.fromEntries(formData)

        // Construct query string
        // Simplified for now: /flights?origin=X&desc=Y
        // Ideally we might want dynamic segments like /flights/[origin]-[dest] for SEO
        // But query params are easier for search forms. 
        // The user requirement mentions: "SEO-friendly dynamic route pages (e.g. /flights/delhi-dubai)"
        // So we should try to route there if possible.

        const origin = (formValues.origin as string).trim()
        const destination = (formValues.destination as string).trim()

        if (origin && destination) {
            // Slugify simple
            const slug = `${origin.toLowerCase()}-${destination.toLowerCase()}`
            router.push(`/flights/${slug}`)
        } else {
            // Fallback or generic search
        }
    }

    return (
        <form onSubmit={handleSearch} className="flex w-full flex-col gap-2 rounded-lg bg-white p-2 shadow-lg md:flex-row md:items-center">
            <div className="flex-1 px-4 py-2">
                <label className="block text-xs font-medium text-gray-500">From</label>
                <input
                    name="origin"
                    placeholder="City or Airport"
                    className="w-full font-medium focus:outline-none"
                    defaultValue={searchParams.get('origin') || ''}
                    required
                />
            </div>
            <div className="hidden h-8 w-px bg-gray-200 md:block"></div>
            <div className="flex-1 px-4 py-2">
                <label className="block text-xs font-medium text-gray-500">To</label>
                <input
                    name="destination"
                    placeholder="City or Airport"
                    className="w-full font-medium focus:outline-none"
                    defaultValue={searchParams.get('destination') || ''}
                    required
                />
            </div>
            <div className="hidden h-8 w-px bg-gray-200 md:block"></div>
            <div className="flex-1 px-4 py-2">
                <label className="block text-xs font-medium text-gray-500">Departure</label>
                <input
                    type="date"
                    name="date"
                    className="w-full font-medium focus:outline-none"
                />
            </div>
            <button className="flex h-12 w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-8 font-medium text-white transition-colors hover:bg-blue-700 md:w-auto">
                <Search className="h-5 w-5" />
                Search
            </button>
        </form>
    )
}
