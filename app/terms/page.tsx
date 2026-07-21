import Link from "next/link";

export default function TermsPage() {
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
        <h1 className="text-2xl font-semibold text-zinc-900 mb-6">Terms of Service</h1>
        <div className="space-y-6 text-sm text-zinc-600 leading-relaxed">
          <p>By creating an account or using MyCredScore Nigeria, you agree to the following terms.</p>
          <div>
            <h2 className="text-zinc-900 font-medium mb-2">1. Service Description</h2>
            <p>MyCredScore Nigeria provides credit scoring infrastructure using Open Banking data accessed through licensed partners. Scores are indicative and not a guarantee of loan approval by any lender.</p>
          </div>
          <div>
            <h2 className="text-zinc-900 font-medium mb-2">2. Account Responsibilities</h2>
            <p>You are responsible for maintaining the confidentiality of your login credentials and for all activity under your account.</p>
          </div>
          <div>
            <h2 className="text-zinc-900 font-medium mb-2">3. Consent for Data Access</h2>
            <p>By connecting your bank account, you explicitly consent to MyCredScore Nigeria accessing your transaction history for the purpose of credit scoring, in line with CBN Open Banking guidelines.</p>
          </div>
          <div>
            <h2 className="text-zinc-900 font-medium mb-2">4. Fees</h2>
            <p>Free credit checks are subject to monthly limits. Premium reports are billed at the price displayed at checkout.</p>
          </div>
          <div>
            <h2 className="text-zinc-900 font-medium mb-2">5. Limitation of Liability</h2>
            <p>MyCredScore Nigeria is not liable for lending decisions made by third parties based on scores generated through this platform.</p>
          </div>
          <div>
            <h2 className="text-zinc-900 font-medium mb-2">6. Contact</h2>
            <p>No 17 Osumenyi Street, Awada, Onitsha, Anambra State, Nigeria<br />+2348132471238<br />info@mycredscore.com</p>
          </div>
        </div>
      </main>
    </div>
  );
}