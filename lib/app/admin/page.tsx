"use client";

import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  createdAt: string;
  latestScore: number | null;
  latestStatus: string | null;
}

interface Pricing {
  freeChecks: number;
  premiumPrice: number;
}

interface Feature {
  id: string;
  label: string;
  enabled: boolean;
}

interface Settings {
  address: string;
  phone: string;
  email: string;
}

const DEFAULT_FEATURES: Feature[] = [
  { id: "mono", label: "Mono Connect", enabled: true },
  { id: "pdf", label: "PDF Download", enabled: true },
  { id: "sms", label: "SMS Alert", enabled: false },
];

const DEFAULT_SETTINGS: Settings = {
  address: "No 17 Osumenyi Street, Awada, Onitsha, Anambra State, Nigeria",
  phone: "+2348132471238",
  email: "info@mycredscore.com",
};

const TABS = ["Dashboard", "Users", "Pricing", "Features", "Settings"] as const;
type Tab = (typeof TABS)[number];

export default function AdminPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [activeTab, setActiveTab] = useState<Tab>("Dashboard");
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [totalChecks, setTotalChecks] = useState(0);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [pricing, setPricing] = useState<Pricing>({ freeChecks: 1, premiumPrice: 1000 });
  const [features, setFeatures] = useState<Feature[]>(DEFAULT_FEATURES);
  const [newFeature, setNewFeature] = useState("");
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [savedMsg, setSavedMsg] = useState("");

  useEffect(() => {
    if (status === "loading") return;
    if (!session || session.user.role !== "ADMIN") {
      router.push("/admin/login");
      return;
    }

    fetch("/api/admin/users")
      .then((r) => r.json())
      .then((data) => {
        setUsers(data.users || []);
        setTotalChecks(data.totalChecks || 0);
        setLoadingUsers(false);
      })
      .catch(() => setLoadingUsers(false));

    const storedPricing = localStorage.getItem("pricing");
    if (storedPricing) setPricing(JSON.parse(storedPricing));

    const storedFeatures = localStorage.getItem("features");
    if (storedFeatures) setFeatures(JSON.parse(storedFeatures));

    const storedSettings = localStorage.getItem("settings");
    if (storedSettings) setSettings(JSON.parse(storedSettings));
  }, [session, status, router]);

  function handleLogout() {
    signOut({ redirect: false }).then(() => router.push("/admin/login"));
  }

  function savePricing() {
    localStorage.setItem("pricing", JSON.stringify(pricing));
    flashSaved();
  }

  function saveSettings() {
    localStorage.setItem("settings", JSON.stringify(settings));
    flashSaved();
  }

  function flashSaved() {
    setSavedMsg("Saved");
    setTimeout(() => setSavedMsg(""), 1500);
  }

  function toggleFeature(id: string) {
    const updated = features.map((f) => (f.id === id ? { ...f, enabled: !f.enabled } : f));
    setFeatures(updated);
    localStorage.setItem("features", JSON.stringify(updated));
  }

  function addFeature() {
    if (!newFeature.trim()) return;
    const updated = [
      ...features,
      { id: newFeature.toLowerCase().replace(/\s+/g, "-"), label: newFeature.trim(), enabled: false },
    ];
    setFeatures(updated);
    localStorage.setItem("features", JSON.stringify(updated));
    setNewFeature("");
  }

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const totalRevenue = totalChecks * pricing.premiumPrice * 0.4;

  if (status === "loading" || !session || session.user.role !== "ADMIN") return null;

  return (
    <div className="min-h-screen bg-zinc-50 flex">
      <aside className="w-56 bg-white border-r border-zinc-200 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-zinc-200">
          <span className="font-semibold text-zinc-900 text-sm">MyCredScore Admin</span>
        </div>
        <nav className="flex-1 py-4">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full text-left px-6 py-2.5 text-sm ${
                activeTab === tab
                  ? "bg-zinc-100 text-zinc-900 font-medium border-r-2 border-zinc-900"
                  : "text-zinc-600 hover:bg-zinc-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
        <button
          onClick={handleLogout}
          className="px-6 py-4 text-sm text-zinc-500 hover:text-zinc-900 border-t border-zinc-200 text-left"
        >
          Logout
        </button>
      </aside>

      <main className="flex-1 p-8">
        {activeTab === "Dashboard" && (
          <div>
            <h1 className="text-lg font-semibold text-zinc-900 mb-6">Dashboard</h1>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-white border border-zinc-200 rounded p-5">
                <div className="text-xs text-zinc-500 mb-1">Total Users</div>
                <div className="text-2xl font-semibold text-zinc-900">{users.length}</div>
              </div>
              <div className="bg-white border border-zinc-200 rounded p-5">
                <div className="text-xs text-zinc-500 mb-1">Total Checks</div>
                <div className="text-2xl font-semibold text-zinc-900">{totalChecks}</div>
              </div>
              <div className="bg-white border border-zinc-200 rounded p-5">
                <div className="text-xs text-zinc-500 mb-1">Revenue</div>
                <div className="text-2xl font-semibold text-zinc-900">₦{totalRevenue.toLocaleString()}</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "Users" && (
          <div>
            <h1 className="text-lg font-semibold text-zinc-900 mb-6">Users</h1>
            <input
              type="text"
              placeholder="Search by name or email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="mb-4 w-full max-w-sm border border-zinc-300 rounded px-3 py-2 text-sm focus-ring"
            />
            <div className="bg-white border border-zinc-200 rounded overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-zinc-500 border-b border-zinc-200 bg-zinc-50">
                    <th className="px-4 py-2.5 font-medium">Name</th>
                    <th className="px-4 py-2.5 font-medium">Email</th>
                    <th className="px-4 py-2.5 font-medium">Latest Score</th>
                    <th className="px-4 py-2.5 font-medium">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {loadingUsers && (
                    <tr>
                      <td colSpan={4} className="px-4 py-6 text-center text-zinc-400 text-sm">
                        Loading users…
                      </td>
                    </tr>
                  )}
                  {!loadingUsers &&
                    filteredUsers.map((u) => (
                      <tr key={u.id} className="border-b border-zinc-100 last:border-0">
                        <td className="px-4 py-2.5 text-zinc-900">{u.name}</td>
                        <td className="px-4 py-2.5 text-zinc-600">{u.email}</td>
                        <td className="px-4 py-2.5 text-zinc-900 font-medium">
                          {u.latestScore ?? "—"}
                          {u.latestStatus && (
                            <span className="ml-2 text-xs text-zinc-500 font-normal">{u.latestStatus}</span>
                          )}
                        </td>
                        <td className="px-4 py-2.5 text-zinc-600">
                          {new Date(u.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  {!loadingUsers && filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-4 py-6 text-center text-zinc-400 text-sm">
                        No users match your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "Pricing" && (
          <div>
            <h1 className="text-lg font-semibold text-zinc-900 mb-6">Pricing</h1>
            <div className="bg-white border border-zinc-200 rounded p-6 max-w-md space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">Free Checks (per user/month)</label>
                <input
                  type="number"
                  value={pricing.freeChecks}
                  onChange={(e) => setPricing({ ...pricing, freeChecks: Number(e.target.value) })}
                  className="w-full border border-zinc-300 rounded px-3 py-2 text-sm focus-ring"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">Premium Price (₦)</label>
                <input
                  type="number"
                  value={pricing.premiumPrice}
                  onChange={(e) => setPricing({ ...pricing, premiumPrice: Number(e.target.value) })}
                  className="w-full border border-zinc-300 rounded px-3 py-2 text-sm focus-ring"
                />
              </div>
              <button onClick={savePricing} className="bg-zinc-900 text-white text-sm font-medium px-4 py-2 rounded hover:bg-zinc-800 focus-ring">
                Save
              </button>
              {savedMsg && <span className="text-xs text-zinc-500 ml-3">{savedMsg}</span>}
            </div>
          </div>
        )}

        {activeTab === "Features" && (
          <div>
            <h1 className="text-lg font-semibold text-zinc-900 mb-6">Features</h1>
            <div className="bg-white border border-zinc-200 rounded p-6 max-w-md">
              <ul className="space-y-2 mb-4">
                {features.map((f) => (
                  <li key={f.id} className="flex items-center justify-between border border-zinc-200 rounded px-3 py-2">
                    <span className="text-sm text-zinc-900">{f.label}</span>
                    <button
                      onClick={() => toggleFeature(f.id)}
                      className={`text-xs font-medium px-2 py-1 rounded border ${
                        f.enabled ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-300 text-zinc-500"
                      }`}
                    >
                      {f.enabled ? "✓ Enabled" : "Disabled"}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="New feature name"
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  className="flex-1 border border-zinc-300 rounded px-3 py-2 text-sm focus-ring"
                />
                <button onClick={addFeature} className="border border-zinc-300 text-zinc-900 text-sm font-medium px-4 py-2 rounded hover:bg-zinc-50 focus-ring">
                  Add
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "Settings" && (
          <div>
            <h1 className="text-lg font-semibold text-zinc-900 mb-6">Settings</h1>
            <div className="bg-white border border-zinc-200 rounded p-6 max-w-md space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">Address</label>
                <textarea
                  value={settings.address}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                  className="w-full border border-zinc-300 rounded px-3 py-2 text-sm focus-ring"
                  rows={2}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">Phone</label>
                <input
                  type="text"
                  value={settings.phone}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  className="w-full border border-zinc-300 rounded px-3 py-2 text-sm focus-ring"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">Email</label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  className="w-full border border-zinc-300 rounded px-3 py-2 text-sm focus-ring"
                />
              </div>
              <button onClick={saveSettings} className="bg-zinc-900 text-white text-sm font-medium px-4 py-2 rounded hover:bg-zinc-800 focus-ring">
                Save
              </button>
              {savedMsg && <span className="text-xs text-zinc-500 ml-3">{savedMsg}</span>}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
