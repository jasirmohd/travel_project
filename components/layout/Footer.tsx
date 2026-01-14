import Link from 'next/link'
import { Plane } from 'lucide-react'

export default function Footer() {
    return (
        <footer className="bg-gray-50 border-t mt-auto">
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Plane className="h-5 w-5 text-gray-400" />
                        <span className="font-semibold text-gray-700">SkyDeals</span>
                    </div>

                    <div className="text-sm text-gray-500">
                        © {new Date().getFullYear()} SkyDeals. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    )
}
