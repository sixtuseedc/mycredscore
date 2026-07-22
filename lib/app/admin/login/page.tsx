"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please enter your admin email and password.");
      return;
    }
    setLoading(true);
    const res = await signIn("credentials", { email, password, redirect: false });
    setLoading(false);

    if (res?.error) {
      setError("Invalid admin credentials.");
      return;
    }
    // middleware.ts re-checks role === ADMIN on /admin; a non-admin account
    // that happens to authenticate here will simply be redirected back.
    router.push("/admin");
    router.refresh();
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
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-zinc-900 text-white text-sm font-medium py-2.5 rounded hover:bg-zinc-800 focus-ring disabled:opacity-60"
          >
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>

        <p className="mt-6 text-xs text-zinc-400 text-center">
          <Link href="/" className="hover:text-zinc-600">← Back to site</Link>
        </p>
      </div>
    </div>
  );
}
