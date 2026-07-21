"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email === "admin@mycredscore.com" && password === "admin123") {
      localStorage.setItem("admin", JSON.stringify({ email }));
      router.push("/admin");
    } else {
      setError("Invalid admin credentials.");
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center px-6">
      <div className="w-full max-w-sm bg-white border border-zinc-200 rounded p-8">
        <div className="mb-6">
          <div className="text-xs text-zinc-500 border border-zinc-200 rounded px-2 py-1 inline-block mb-3">
            Admin Panel
          </div>
          <h1 className="text-lg font-semibold text-zinc-900">MyCredScore Administration</h1>
          <p className="text-sm text-zinc-500 mt-1">Restricted access. Authorized personnel only.</p>
        </div>

        <div className="mb-4 text-xs text-zinc-500 bg-zinc-50 border border-zinc-200 rounded px-3 py-2">
          Demo credentials: <span className="font-medium text-zinc-700">admin@mycredscore.com</span> / <span className="font-medium text-zinc-700">admin123</span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1">Admin Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-zinc-300 rounded px-3 py-2 text-sm focus-ring"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-zinc-300 rounded px-3 py-2 text-sm focus-ring"
            />
          </div>
          {error && <p className="text-xs text-red-600">{error}</p>}
          <button type="submit" className="w-full bg-zinc-900 text-white text-sm font-medium py-2.5 rounded hover:bg-zinc-800 focus-ring">
            Sign In
          </button>
        </form>

        <p className="mt-6 text-xs text-zinc-400 text-center">
          <Link href="/" className="hover:text-zinc-600">← Back to site</Link>
        </p>
      </div>
    </div>
  );
}