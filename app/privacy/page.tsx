import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-semibold tracking-tight text-lg">MyCredScore</span>
            <span className="text-xs text-zinc-500 border border-zinc-200 rounded px-1.5 py-0.5">Nigeria 🇳🇬</span>
          </Link>
          <Link href="/" className="text-sm text-zinc-600 hover:text-zinc-900">Home</Link>
        </div>
      </header>
      <main className="flex-1 max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-2xl font-semibold text-zinc-900 mb-6">Privacy Policy</h1>
        <div className="space-y-6 text-sm text-zinc-600 leading-relaxed">
          <p>
            MyCredScore Nigeria (&quot;we&quot;, &quot;us&quot;) is committed to protecting your personal data in accordance with the
            Nigeria Data Protection Regulation (NDPR) and applicable Central Bank of Nigeria (CBN) guidelines.
          </p>
          <div>
            <h2 className="text-zinc-900 font-medium mb-2">1. Data We Collect</h2>
            <p>We collect account information you provide (name, email, phone) and, with your explicit consent, transaction data accessed via our Open Banking partner, Mono, for the sole purpose of generating your credit score.</p>
          </div>
          <div>
            <h2 className="text-zinc-900 font-medium mb-2">2. How We Use Your Data</h2>
            <p>Your data is used exclusively to generate credit reports, maintain your account, and improve our scoring infrastructure. We do not sell personal data to third parties.</p>
          </div>
          <div>
            <h2 className="text-zinc-900 font-medium mb-2">3. Data Security</h2>
            <p>All data is encrypted in transit and at rest. Access to production systems is restricted to authorized personnel only.</p>
          </div>
          <div>
            <h2 className="text-zinc-900 font-medium mb-2">4. Your Rights</h2>
            <p>Under the NDPR, you may request access to, correction of, or deletion of your personal data at any time by contacting us below.</p>
          </div>
          <div>
            <h2 className="text-zinc-900 font-medium mb-2">5. Contact</h2>
            <p>No 17 Osumenyi Street, Awada, Onitsha, Anambra State, Nigeria<br />+2348132471238<br />info@mycredscore.com</p>
          </div>
        </div>
      </main>
    </div>
  );
}