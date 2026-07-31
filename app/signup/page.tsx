"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName || !email || !phone || !password) {
      setError("Please fill in all fields.");
      return;
    }
    const user = { name: fullName, email, phone };
    localStorage.setItem("user", JSON.stringify(user));
    // FIXED: Was /dashboard (wrong), now goes to Check My Score with Mono
    router.push("/check");
  }

  return (
    <div className="min-h-screen flex">
      {/* Left - Form */}
      <div className="w-full md:w-1/2 flex flex-col">
        <header className="border-b border-zinc-200">
          <div className="px-8 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <img src="/logo.png" alt="logo" className="h-7" onError={(e)=>{e.currentTarget.style.display='none'}} />
              <span className="font-bold text-lg text-[#0A2540]">MyCredScore</span>
              <span className="text-xs text-white bg-[#00D492] rounded px-1.5 py-0.5">Nigeria 🇳🇬</span>
            </Link>
            <Link href="/login" className="text-sm text-zinc-600 hover:text-zinc-900">Login</Link>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center px-8 py-10">
          <div className="w-full max-w-sm">
            <h1 className="text-2xl font-bold text-zinc-900 mb-1">Create your account</h1>
            <p className="text-sm text-zinc-500 mb-6">Check your credit score in 2 minutes via Mono.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">Full Name</label>
                <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full border border-zinc-300 rounded-lg px-3 py-2.5 text-sm" placeholder="Chinedu Okafor" />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-zinc-300 rounded-lg px-3 py-2.5 text-sm" placeholder="you@company.com" />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">Phone</label>
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full border border-zinc-300 rounded-lg px-3 py-2.5 text-sm" placeholder="+234 800 000 0000" />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border border-zinc-300 rounded-lg px-3 py-2.5 text-sm" placeholder="••••••••" />
              </div>
              {error && <p className="text-xs text-red-600">{error}</p>}
              <button type="submit" className="w-full bg-[#0A2540] text-white text-sm font-semibold py-3 rounded-lg hover:bg-[#12345a]">
                Continue to Check My Score →
              </button>
            </form>
            <p className="mt-6 text-xs text-zinc-500 text-center">
              Already have an account? <Link href="/login" className="text-[#0A2540] font-bold">Log in</Link>
            </p>
          </div>
        </main>
      </div>

      {/* Right - Corporate image area */}
      <div className="hidden md:flex w-1/2 bg-[#0A2540] p-10 text-white flex-col justify-between relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-4xl font-bold leading-tight mb-4">Trusted by 50,000+ Nigerians</h2>
          <p className="text-white/70">Link your bank securely via Mono, get your score instantly, download PDF report.</p>
        </div>
        <div className="relative z-10 bg-white/10 backdrop-blur rounded-xl p-4 text-sm">
          <p>"MyCredScore helped me get my loan approved in 24hrs" - Ada, Lagos</p>
        </div>
      </div>
    </div>
  );
}