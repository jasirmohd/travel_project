'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Plane, Users, Upload, LogOut } from 'lucide-react'
import { logout } from '@/app/login/actions'

export default function AdminSidebar() {
    const pathname = usePathname()

    const links = [
        { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/admin/fares', label: 'Flight Fares', icon: Plane },
        { href: '/admin/leads', label: 'Leads', icon: Users },
        { href: '/admin/fares/upload', label: 'Bulk Upload', icon: Upload },
    ]

    return (
        <aside className="flex h-screen w-64 flex-col border-r bg-white">
            <div className="flex h-16 items-center border-b px-6">
                <span className="text-xl font-bold text-gray-900">Admin Panel</span>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-6">
                <nav className="flex flex-col gap-1">
                    {links.map((link) => {
                        const Icon = link.icon
                        const isActive = pathname === link.href
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive
                                    ? 'bg-blue-50 text-blue-600'
                                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                                    }`}
                            >
                                <Icon className="h-5 w-5" />
                                {link.label}
                            </Link>
                        )
                    })}
                </nav>
            </div>

            <div className="border-t p-4">
                <form action={logout}>
                    <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50">
                        <LogOut className="h-5 w-5" />
                        Sign Out
                    </button>
                </form>
            </div>
        </aside>
    )
}
