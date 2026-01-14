import Link from 'next/link'
import { Plane } from 'lucide-react'
import { createClient } from '@/utils/supabase/server'
import { logout } from '@/app/login/actions'

export default async function Navbar() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    return (
        <nav className="border-b bg-white">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2 text-xl font-bold text-blue-600">
                    <Plane className="h-6 w-6" />
                    <span>SkyDeals</span>
                </Link>

                <div className="flex items-center gap-4">
                    <Link href="/flights" className="text-sm font-medium hover:text-blue-600">
                        Find Flights
                    </Link>

                    {user ? (
                        <div className="flex items-center gap-4">
                            <Link href="/admin/dashboard" className="text-sm font-medium hover:text-blue-600">
                                Dashboard
                            </Link>
                            <form action={logout}>
                                <button className="rounded-md bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-200">
                                    Sign Out
                                </button>
                            </form>
                        </div>
                    ) : (
                        <Link
                            href="/login"
                            className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
                        >
                            Agent Login
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    )
}
