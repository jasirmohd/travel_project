import { login } from './actions'

export default function LoginPage({ searchParams }: { searchParams: { error?: string } }) {
    return (
        <div className="flex h-screen w-full items-center justify-center bg-gray-50 px-4">
            <form className="flex w-full max-w-md flex-col gap-4 rounded-lg bg-white p-8 shadow-md">
                <h1 className="text-2xl font-bold text-gray-900">Admin Login</h1>
                <p className="text-sm text-gray-500">Sign in to manage flights and enquiries</p>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700" htmlFor="email">
                        Email
                    </label>
                    <input
                        className="rounded-md border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        id="email"
                        name="email"
                        type="email"
                        placeholder="admin@example.com"
                        required
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700" htmlFor="password">
                        Password
                    </label>
                    <input
                        className="rounded-md border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        id="password"
                        name="password"
                        type="password"
                        placeholder="••••••••"
                        required
                    />
                </div>

                {searchParams?.error && (
                    <div className="rounded bg-red-50 p-3 text-sm text-red-600">
                        {searchParams.error}
                    </div>
                )}

                <button
                    formAction={login}
                    className="mt-2 rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                    Sign In
                </button>
            </form>
        </div>
    )
}
