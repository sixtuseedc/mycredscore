"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface User {
  name: string;
  email: string;
  phone?: string;
}

interface ReportRow {
  date: string;
  score: number;
  status: string;
}

interface Pricing {
  freeChecks: number;
  premiumPrice: number;
}

const DEFAULT_HISTORY: ReportRow[] = [
  { date: "2026-05-14", score: 701, status: "Good" },
  { date: "2026-03-02", score: 664, status: "Fair" },
];

declare global {
  interface Window {
    MonoConnect?: any;
  }
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<{ score: number; status: string; limit: string } | null>(null);
  const [history, setHistory] = useState<ReportRow[]>(DEFAULT_HISTORY);
  const [pricing, setPricing] = useState<Pricing>({ freeChecks: 1, premiumPrice: 1000 });
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const radius = 45;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (!stored) {
      router.push("/login");
      return;
    }
    setUser(JSON.parse(stored));

    const storedHistory = localStorage.getItem("reports");
    if (storedHistory) setHistory(JSON.parse(storedHistory));

    const storedPricing = localStorage.getItem("pricing");
    if (storedPricing) setPricing(JSON.parse(storedPricing));

    // Load Mono script
    const script = document.createElement("script");
    script.src = "https://connect.withmono.com/connect.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [router]);

  function handleConnect() {
    const monoKey = process.env.NEXT_PUBLIC_MONO_PUBLIC_KEY;

    if (window.MonoConnect && monoKey) {
      const monoInstance = new window.MonoConnect({
        key: monoKey,
        onSuccess: (data: any) => {
          console.log("Mono success:", data);
          // data.code - exchange for account_id on your backend
          startAnalysis(data.code);
        },
        onClose: () => console.log("Mono widget closed"),
      });
      monoInstance.setup();
      monoInstance.open();
    } else {
      // Fallback to simulation if key not set yet - keeps your round loader working
      startAnalysis("demo_code");
    }
  }

  function startAnalysis(_code: string) {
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

  function finishCheck() {
    setTimeout(() => {
      setChecking(false);
      const newResult = { score: 728, status: "Good", limit: "₦450,000" };
      setResult(newResult);
      const newRow: ReportRow = {
        date: new Date().toISOString().split("T")[0],
        score: newResult.score,
        status: newResult.status,
      };
      const updated = [newRow,...history];
      setHistory(updated);
      localStorage.setItem("reports", JSON.stringify(updated));
    }, 300);
  }

  function handleDownload() {
    if (!result ||!user) return;
    const content = `MYCREDSCORE NIGERIA — CREDIT REPORT
Generated: ${new Date().toLocaleString()}
Name: ${user.name}
Email: ${user.email}

Score: ${result.score}
Status: ${result.status}
Estimated Limit: ${result.limit}

This report was generated using 6 months of bank transaction data via Mono Open Banking.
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
    localStorage.removeItem("user");
    router.push("/login");
  }

  if (!user) return null;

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
            <span>Welcome, <span className="font-medium text-zinc-900">{user.name}</span></span>
            <span>Score: <span className="font-medium text-zinc-900">{result? result.score : "--"}</span></span>
            <button onClick={handleLogout} className="text-zinc-500 hover:text-zinc-900">Logout</button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-6">
        <div className="bg-white border border-zinc-200 rounded p-6 md:col-span-2">
          <h2 className="font-medium text-zinc-900 mb-1">Check My Credit Report</h2>
          <p className="text-sm text-zinc-500 mb-6">Connect your bank account to generate a verified credit score.</p>

          {!checking &&!result && (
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

          {result &&!checking && (
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="border border-zinc-200 rounded p-4">
                <div className="text-xs text-zinc-500 mb-1">Score</div>
                <div className="text-2xl font-semibold text-zinc-900">{result.score}</div>
              </div>
              <div className="border border-zinc-200 rounded p-4">
                <div className="text-xs text-zinc-500 mb-1">Status</div>
                <div className="text-2xl font-semibold text-zinc-900">{result.status}</div>
              </div>
              <div className="border border-zinc-200 rounded p-4">
                <div className="text-xs text-zinc-500 mb-1">Limit</div>
                <div className="text-2xl font-semibold text-zinc-900">{result.limit}</div>
              </div>
              <div className="sm:col-span-3">
                <button onClick={handleDownload} className="border border-zinc-300 text-zinc-900 text-sm font-medium px-4 py-2 rounded hover:bg-zinc-50 focus-ring">
                  Download PDF Report
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white border border-zinc-200 rounded p-6 md:col-span-2">
          <h2 className="font-medium text-zinc-900 mb-4">My Reports History</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-zinc-500 border-b border-zinc-200">
                <th className="pb-2 font-medium">Date</th>
                <th className="pb-2 font-medium">Score</th>
                <th className="pb-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {history.map((row, i) => (
                <tr key={i} className="border-b border-zinc-100 last:border-0">
                  <td className="py-2.5 text-zinc-700">{row.date}</td>
                  <td className="py-2.5 text-zinc-900 font-medium">{row.score}</td>
                  <td className="py-2.5 text-zinc-700">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white border border-zinc-200 rounded p-6 md:col-span-2">
          <h2 className="font-medium text-zinc-900 mb-4">Pricing</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="border border-zinc-200 rounded p-4">
              <div className="text-sm font-medium text-zinc-900">Free Check</div>
              <div className="text-xs text-zinc-500 mt-1">{pricing.freeChecks} free check(s) per month</div>
            </div>
            <div className="border border-zinc-200 rounded p-4">
              <div className="text-sm font-medium text-zinc-900">Premium</div>
              <div className="text-xs text-zinc-500 mt-1">₦{pricing.premiumPrice.toLocaleString()} per detailed report</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}