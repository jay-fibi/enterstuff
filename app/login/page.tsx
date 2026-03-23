import Link from "next/link";

export default function CustomerLoginPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12 bg-neutral-50">
      <div className="w-full max-w-md bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm">
        <h1 className="text-2xl font-black text-neutral-900">Customer Login</h1>
        <p className="text-sm text-neutral-500 mt-1">Sign in to access your account, orders, and wishlist.</p>

        <form className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-neutral-600 mb-1">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-3 py-2.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-neutral-600 mb-1">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-3 py-2.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
            />
          </div>
          <button
            type="button"
            className="w-full bg-neutral-900 text-white text-sm font-semibold py-2.5 rounded-lg hover:bg-neutral-800 transition-colors"
          >
            Login
          </button>
        </form>

        <p className="text-xs text-neutral-500 mt-4">
          Admin? <Link href="/admin/login" className="underline font-semibold">Login here</Link>
        </p>
      </div>
    </div>
  );
}