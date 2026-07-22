"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Factors {
  paymentHistory: number;
  utilization: number;
  creditAge: number;
  inquiries: number;
  creditMix: number;
}

interface CheckResult {
  score: number;
  status: string;
  limitNaira: number;
  factors: Factors;
}

export default function CheckPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [address, setAddress] = useState("");
  const [idLast4, setIdLast4] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<CheckResult | null>(null);

  useEffect(() => {
    if (status === "loading") return;
    if (!session) router.push("/login?callbackUrl=/check");
  }, [session, status, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!fullName || !dob || !address || idLast4.length !== 4) {
      setError("Please complete every field. BVN last 4 digits must be exactly 4 digits.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, dob, address, idLast4 }),
      });
      const data = await res.json();
      setLoading(false);

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }
      setResult({ score: data.score, status: data.status, limitNaira: data.limitNaira, factors: data.factors });
    } catch {
      setLoading(false);
      setError("Something went wrong. Please try again.");
    }
  }

  if (status === "loading" || !session) return null;

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-semibold tracking-tight text-lg">MyCredScore</span>
            <span className="text-xs text-zinc-500 border border-zinc-200 rounded px-1.5 py-0.5">Nigeria 🇳🇬</span>
          </Link>
          <Link href="/dashboard" className="text-sm text-zinc-600 hover:text-zinc-900">Dashboard</Link>
        </div>
      </header>

      <main className="flex-1 max-w-xl mx-auto w-full px-6 py-16">
        <h1 className="text-xl font-semibold text-zinc-900 mb-1">Check Your Score</h1>
        <p className="text-sm text-zinc-500 mb-6">
          Enter your details to generate an educational credit estimate.
        </p>

        <div className="mb-6 text-xs text-zinc-500 bg-zinc-50 border border-zinc-200 rounded px-3 py-3 leading-relaxed">
          MyCredScore Nigeria is not yet a licensed credit bureau. This check produces an
          illustrative, educational score based on the details you provide below, and is not
          a substitute for a regulated bureau report from a CBN-licensed provider.
        </div>

        {!result && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border border-zinc-300 rounded px-3 py-2 text-sm focus-ring"
                placeholder="Chinedu Okafor"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">Date of Birth</label>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full border border-zinc-300 rounded px-3 py-2 text-sm focus-ring"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">Residential Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full border border-zinc-300 rounded px-3 py-2 text-sm focus-ring"
                placeholder="Street, City, State"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">BVN — Last 4 Digits</label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={idLast4}
                onChange={(e) => setIdLast4(e.target.value.replace(/\D/g, "").slice(0, 4))}
                className="w-full border border-zinc-300 rounded px-3 py-2 text-sm focus-ring"
                placeholder="1234"
              />
              <p className="text-xs text-zinc-400 mt-1">We only ever collect the last 4 digits, never your full BVN.</p>
            </div>
            {error && <p className="text-xs text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-zinc-900 text-white text-sm font-medium py-2.5 rounded hover:bg-zinc-800 focus-ring disabled:opacity-60"
            >
              {loading ? "Generating estimate…" : "Get My Score"}
            </button>
          </form>
        )}

        {result && (
          <div>
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              <div className="border border-zinc-200 rounded p-4">
                <div className="text-xs text-zinc-500 mb-1">Score</div>
                <div className="text-2xl font-semibold text-zinc-900">{result.score}</div>
                <div className="text-xs text-zinc-400 mt-0.5">out of 850</div>
              </div>
              <div className="border border-zinc-200 rounded p-4">
                <div className="text-xs text-zinc-500 mb-1">Status</div>
                <div className="text-2xl font-semibold text-zinc-900">{result.status}</div>
              </div>
              <div className="border border-zinc-200 rounded p-4">
                <div className="text-xs text-zinc-500 mb-1">Estimated Limit</div>
                <div className="text-2xl font-semibold text-zinc-900">₦{result.limitNaira.toLocaleString()}</div>
              </div>
            </div>
            <Link
              href="/dashboard"
              className="inline-block bg-zinc-900 text-white text-sm font-medium px-5 py-2.5 rounded hover:bg-zinc-800 focus-ring"
            >
              View Full Report on Dashboard
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
