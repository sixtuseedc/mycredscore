import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-semibold tracking-tight text-lg">MyCredScore</span>
            <span className="text-xs text-zinc-500 border border-zinc-200 rounded px-1.5 py-0.5">Nigeria 🇳🇬</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-600">
            <Link href="/how-it-works" className="hover:text-zinc-900">How It Works</Link>
            <Link href="/privacy" className="hover:text-zinc-900">Privacy</Link>
            <Link href="/terms" className="hover:text-zinc-900">Terms</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-zinc-700 hover:text-zinc-900 px-3 py-1.5">Login</Link>
            <Link href="/signup" className="text-sm bg-zinc-900 text-white px-4 py-1.5 rounded hover:bg-zinc-800 focus-ring">Create Account</Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 text-xs text-zinc-500 border border-zinc-200 rounded-full px-3 py-1 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" />
            Credit Scoring Infrastructure for Nigeria
          </div>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-zinc-900 max-w-3xl mx-auto">
            Enterprise Credit Intelligence for Nigeria
          </h1>
          <p className="mt-5 text-zinc-600 max-w-2xl mx-auto text-base md:text-lg">
            Real-time, Open Banking powered credit scores built for individuals and lenders. Verified transaction data. Instant reports. No paperwork.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link href="/signup" className="bg-zinc-900 text-white px-6 py-3 rounded text-sm font-medium hover:bg-zinc-800 focus-ring">
              Create Account
            </Link>
            <Link href="/login" className="border border-zinc-300 text-zinc-900 px-6 py-3 rounded text-sm font-medium hover:bg-zinc-50 focus-ring">
              Login
            </Link>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-xs text-zinc-500">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" /> CBN Compliant
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" /> NDPR Aligned
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" /> Powered by Mono
            </div>
          </div>
        </section>

        <section className="border-t border-zinc-200 bg-zinc-50">
          <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-zinc-200 rounded p-6">
              <div className="text-xs text-zinc-500 mb-2">01</div>
              <h3 className="font-medium text-zinc-900 mb-2">Connect Your Bank</h3>
              <p className="text-sm text-zinc-600">Securely link your bank account via Mono&apos;s Open Banking infrastructure in seconds.</p>
            </div>
            <div className="bg-white border border-zinc-200 rounded p-6">
              <div className="text-xs text-zinc-500 mb-2">02</div>
              <h3 className="font-medium text-zinc-900 mb-2">We Analyze Your Data</h3>
              <p className="text-sm text-zinc-600">Six months of transaction history is analyzed to generate a verifiable credit score.</p>
            </div>
            <div className="bg-white border border-zinc-200 rounded p-6">
              <div className="text-xs text-zinc-500 mb-2">03</div>
              <h3 className="font-medium text-zinc-900 mb-2">Get Your Report</h3>
              <p className="text-sm text-zinc-600">Receive your score, credit limit estimate, and a downloadable report instantly.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200">
        <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="font-semibold text-zinc-900 mb-2">MyCredScore Nigeria</div>
            <p className="text-zinc-500 text-xs leading-relaxed">
              No 17 Osumenyi Street, Awada, Onitsha, Anambra State, Nigeria
            </p>
          </div>
          <div className="text-zinc-500 text-xs space-y-1">
            <div>Phone: +2348132471238</div>
            <div>Email: info@mycredscore.com</div>
          </div>
          <div className="flex flex-col gap-1 text-xs text-zinc-500">
            <Link href="/privacy" className="hover:text-zinc-900">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-zinc-900">Terms of Service</Link>
            <Link href="/how-it-works" className="hover:text-zinc-900">How It Works</Link>
          </div>
        </div>
        <div className="border-t border-zinc-200 py-4 text-center text-xs text-zinc-400">
          © {new Date().getFullYear()} MyCredScore Nigeria. All rights reserved.
        </div>
      </footer>
    </div>
  );
}