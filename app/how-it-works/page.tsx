import Link from "next/link";

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-semibold tracking-tight text-lg">MyCredScore</span>
            <span className="text-xs text-zinc-500 border border-zinc-200 rounded px-1.5 py-0.5">Nigeria 🇳🇬</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-zinc-600 hover:text-zinc-900">Login</Link>
            <Link href="/signup" className="text-sm bg-zinc-900 text-white px-4 py-1.5 rounded hover:bg-zinc-800">Create Account</Link>
          </div>
        </div>
      </header>
      <main className="flex-1 max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-2xl font-semibold text-zinc-900 mb-2">How It Works</h1>
        <p className="text-sm text-zinc-500 mb-10">From bank connection to credit report, in under a minute.</p>

        <ol className="space-y-8">
          <li className="border-l-2 border-zinc-200 pl-6 relative">
            <span className="absolute -left- top-0 h-4 w-4 rounded-full bg-zinc-900" />
            <h2 className="text-zinc-900 font-medium mb-1">1. Create an account</h2>
            <p className="text-sm text-zinc-600">Sign up with your name, email, and phone number in under a minute.</p>
          </li>
          <li className="border-l-2 border-zinc-200 pl-6 relative">
            <span className="absolute -left- top-0 h-4 w-4 rounded-full bg-zinc-900" />
            <h2 className="text-zinc-900 font-medium mb-1">2. Connect your bank</h2>
            <p className="text-sm text-zinc-600">Securely link your bank account through Mono&apos;s Open Banking infrastructure. We never see or store your banking password.</p>
          </li>
          <li className="border-l-2 border-zinc-200 pl-6 relative">
            <span className="absolute -left- top-0 h-4 w-4 rounded-full bg-zinc-900" />
            <h2 className="text-zinc-900 font-medium mb-1">3. We analyze your transactions</h2>
            <p className="text-sm text-zinc-600">Six months of transaction history is processed by our scoring engine to assess income stability, spending patterns, and repayment behavior.</p>
          </li>
          <li className="border-l-2 border-zinc-200 pl-6 relative">
            <span className="absolute -left- top-0 h-4 w-4 rounded-full bg-zinc-900" />
            <h2 className="text-zinc-900 font-medium mb-1">4. Receive your score</h2>
            <p className="text-sm text-zinc-600">Get an instant credit score, status, and estimated credit limit — with an option to download a full report.</p>
          </li>
        </ol>

        <div className="mt-12 border-t border-zinc-200 pt-8 flex flex-wrap gap-x-8 gap-y-2 text-xs text-zinc-500">
          <span>CBN Compliant</span>
          <span>NDPR Aligned</span>
          <span>Powered by Mono</span>
        </div>
      </main>
    </div>
  );
}