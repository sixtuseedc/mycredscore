"use client";

import { useEffect, useState, useRef } from "react";
import { useSession, signOut } from "next-auth/react";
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

interface HistoryRow {
  id: string;
  score: number;
  status: string;
  createdAt: string;
}

declare global {
  interface Window {
    MonoConnect?: any;
  }
}

const FACTOR_LABELS: { key: keyof Factors; label: string }[] = [
  { key: "paymentHistory", label: "Payment History" },
  { key: "utilization", label: "Credit Utilization" },
  { key: "creditAge", label: "Credit Age" },
  { key: "inquiries", label: "Recent Inquiries" },
  { key: "creditMix", label: "Credit Mix" },
];

function recommendationsFor(factors: Factors): string[] {
  const recs: string[] = [];
  if (factors.paymentHistory < 75) recs.push("Keep upcoming bills and repayments on schedule — payment history carries the most weight in your score.");
  if (factors.utilization < 75) recs.push("Try to use a smaller share of any available credit or overdraft limit before your next check.");
  if (factors.creditAge < 75) recs.push("Older, consistently active accounts strengthen your score over time — avoid closing your oldest account.");
  if (factors.inquiries < 75) recs.push("Space out new credit or loan applications; frequent inquiries in a short window can lower your score.");
  if (factors.creditMix < 75) recs.push("A healthy mix of savings, transactional, and credit activity reflects positively on your profile.");
  if (recs.length === 0) recs.push("Your profile is strong across all factors — maintain your current habits to keep your score high.");
  return recs;
}

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [checking, setChecking] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<CheckResult | null>(null);
  const [history, setHistory] = useState<HistoryRow[]>([]);
  const [error, setError] = useState("");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const radius = 45;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    if (status === "loading") return;
    if (!session) {
      router.push("/login");
      return;
    }

    fetch("/api/check")
      .then((r) => r.json())
      .then((data) => {
        const checks = data.checks || [];
        setHistory(checks);
        if (checks[0]) {
          setResult({
            score: checks[0].score,
            status: checks[0].status,
            limitNaira: checks[0].limitNaira ?? 0,
            factors: checks[0].factors,
          });
        }
      })
      .catch(() => {});

    const script = document.createElement("script");
    script.src = "https://connect.withmono.com/connect.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [session, status, router]);

  function handleConnect() {
    const monoKey = process.env.NEXT_PUBLIC_MONO_PUBLIC_KEY;

    if (window.MonoConnect && monoKey) {
      const monoInstance = new window.MonoConnect({
        key: monoKey,
        onSuccess: () => startAnalysis(),
        onClose: () => {},
      });
      monoInstance.setup();
      monoInstance.open();
    } else {
      startAnalysis();
    }
  }

  function startAnalysis() {
    setError("");
    setResult(null);
    setChecking(true);
    setProgress(0);
    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 2;
        if (next >= 100) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          finishCheck();
          return 100;
        }
        return next;
      });
    }, 80);
  }

  async function finishCheck() {
    try {
      const res = await fetch("/api/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "mono-connect" }),
      });
      const data = await res.json();
      setTimeout(() => {
        setChecking(false);
        if (!res.ok) {
          setError(data.error || "Could not complete your check. Please try again.");
          return;
        }
        setResult({ score: data.score, status: data.status, limitNaira: data.limitNaira, factors: data.factors });
        setHistory((prev) => [{ id: data.id, score: data.score, status: data.status, createdAt: data.createdAt }, ...prev]);
      }, 300);
    } catch {
      setChecking(false);
      setError("Could not complete your check. Please try again.");
    }
  }

  function handleDownload() {
    if (!result || !session?.user) return;
    const content = `MYCREDSCORE NIGERIA — CREDIT REPORT
Generated: ${new Date().toLocaleString()}
Name: ${session.user.name}
Email: ${session.user.email}

Score: ${result.score}
Status: ${result.status}
Estimated Limit: ₦${result.limitNaira.toLocaleString()}

This is an educational, illustrative report and does not represent a regulated
credit bureau score. MyCredScore Nigeria is not yet a licensed credit bureau.

Powered by MyCredScore Nigeria
No 17 Osumenyi Street, Awada, Onitsha
info@mycredscore.com | +2348132471238
`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mycredscore-report.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleLogout() {
    signOut({ redirect: false }).then(() => router.push("/login"));
  }

  if (status === "loading" || !session) return null;

  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="bg-white border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-semibold tracking-tight text-lg">MyCredScore</span>
            <span className="text-xs text-zinc-500 border border-zinc-200 rounded px-1.5 py-0.5">Nigeria 🇳🇬</span>
          </Link>
          <div className="flex items-center gap-6 text-sm text-zinc-600">
            <span>Welcome, <span className="font-medium text-zinc-900">{session.user.name}</span></span>
            <span>Score: <span className="font-medium text-zinc-900">{result ? result.score : "--"}</span></span>
            <button onClick={handleLogout} className="text-zinc-500 hover:text-zinc-900">Logout</button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-6">
        <div className="bg-white border border-zinc-200 rounded p-6 md:col-span-2">
          <h2 className="font-medium text-zinc-900 mb-1">Check My Credit Report</h2>
          <p className="text-sm text-zinc-500 mb-6">Connect your bank account to generate a credit score.</p>

          {!checking && !result && (
            <button
              onClick={handleConnect}
              className="bg-zinc-900 text-white text-sm font-medium px-5 py-2.5 rounded hover:bg-zinc-800 focus-ring"
            >
              Connect Bank via Mono
            </button>
          )}

          {checking && (
            <div className="flex flex-col items-center py-6">
              <svg width="120" height="120" viewBox="0 0 120 120" className="-rotate-90">
                <circle cx="60" cy="60" r={radius} fill="none" stroke="#e4e4e7" strokeWidth="6" />
                <circle
                  cx="60" cy="60" r={radius} fill="none" stroke="#18181b" strokeWidth="6"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  strokeLinecap="round"
                  style={{ transition: "stroke-dashoffset 0.08s linear" }}
                />
              </svg>
              <p className="mt-4 text-sm text-zinc-600">Analyzing 6 months of transactions…</p>
              <p className="text-xs text-zinc-400 mt-1">{progress}%</p>
            </div>
          )}

          {error && !checking && <p className="text-xs text-red-600 mb-4">{error}</p>}

          {result && !checking && (
            <div className="grid sm:grid-cols-3 gap-4">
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
              <div className="sm:col-span-3 flex items-center justify-between flex-wrap gap-3">
                <button onClick={handleDownload} className="border border-zinc-300 text-zinc-900 text-sm font-medium px-4 py-2 rounded hover:bg-zinc-50 focus-ring">
                  Download PDF Report
                </button>
                <button onClick={handleConnect} className="text-xs text-zinc-500 hover:text-zinc-900">
                  Run another check
                </button>
              </div>
              <p className="sm:col-span-3 text-xs text-zinc-400 border-t border-zinc-100 pt-3">
                Educational estimate only. MyCredScore Nigeria is not yet a licensed credit bureau.
              </p>
            </div>
          )}
        </div>

        {result && (
          <div className="bg-white border border-zinc-200 rounded p-6">
            <h2 className="font-medium text-zinc-900 mb-4">Score Factors</h2>
            <div className="space-y-4">
              {FACTOR_LABELS.map(({ key, label }) => (
                <div key={key}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-zinc-600">{label}</span>
                    <span className="text-zinc-900 font-medium">{result.factors[key]}/100</span>
                  </div>
                  <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                    <div className="h-full bg-zinc-900 rounded-full" style={{ width: `${result.factors[key]}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {result && (
          <div className="bg-white border border-zinc-200 rounded p-6">
            <h2 className="font-medium text-zinc-900 mb-4">Recommendations</h2>
            <ul className="space-y-3">
              {recommendationsFor(result.factors).map((rec, i) => (
                <li key={i} className="text-sm text-zinc-600 flex gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-900 mt-1.5 shrink-0" />
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        )}

        {result && (
          <div className="bg-white border border-zinc-200 rounded p-6 md:col-span-2">
            <h2 className="font-medium text-zinc-900 mb-1">Connected Accounts</h2>
            <p className="text-xs text-zinc-500 mb-4">Illustrative summary based on your linked bank account.</p>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-zinc-500 border-b border-zinc-200">
                  <th className="pb-2 font-medium">Account Type</th>
                  <th className="pb-2 font-medium">Status</th>
                  <th className="pb-2 font-medium">Contribution</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-zinc-100">
                  <td className="py-2.5 text-zinc-700">Primary Transaction Account</td>
                  <td className="py-2.5 text-zinc-700">Active</td>
                  <td className="py-2.5 text-zinc-900 font-medium">Payment History, Utilization</td>
                </tr>
                <tr className="border-b border-zinc-100 last:border-0">
                  <td className="py-2.5 text-zinc-700">Savings Activity</td>
                  <td className="py-2.5 text-zinc-700">Active</td>
                  <td className="py-2.5 text-zinc-900 font-medium">Credit Mix, Credit Age</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <div className="bg-white border border-zinc-200 rounded p-6 md:col-span-2">
          <h2 className="font-medium text-zinc-900 mb-4">My Reports History</h2>
          {history.length === 0 ? (
            <p className="text-sm text-zinc-500">No reports yet. Connect your bank to generate your first score.</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-zinc-500 border-b border-zinc-200">
                  <th className="pb-2 font-medium">Date</th>
                  <th className="pb-2 font-medium">Score</th>
                  <th className="pb-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {history.map((row) => (
                  <tr key={row.id} className="border-b border-zinc-100 last:border-0">
                    <td className="py-2.5 text-zinc-700">{new Date(row.createdAt).toLocaleDateString()}</td>
                    <td className="py-2.5 text-zinc-900 font-medium">{row.score}</td>
                    <td className="py-2.5 text-zinc-700">{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="bg-white border border-zinc-200 rounded p-6 md:col-span-2">
          <h2 className="font-medium text-zinc-900 mb-4">Pricing</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="border border-zinc-200 rounded p-4">
              <div className="text-sm font-medium text-zinc-900">Free Check</div>
              <div className="text-xs text-zinc-500 mt-1">1 free check per month</div>
            </div>
            <div className="border border-zinc-200 rounded p-4">
              <div className="text-sm font-medium text-zinc-900">Premium</div>
              <div className="text-xs text-zinc-500 mt-1">₦1,000 per detailed report</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
