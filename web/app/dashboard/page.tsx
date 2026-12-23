"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { currentUser, logout, type UserResponse } from "@/lib/api";

const roadmap = [
  { name: "Inventory", detail: "Products, batches, expiry, medicine search", version: "v0.2" },
  { name: "Pharmacy POS", detail: "Cart, billing, discounts, receipts", version: "v0.3" },
  { name: "Business", detail: "Suppliers, purchase orders, customers, employees", version: "v0.4" },
  { name: "Analytics", detail: "Sales reports and profit insights", version: "v0.5" },
  { name: "Enterprise", detail: "Multi-branch, audit logs, permissions", version: "v0.6" },
];

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserResponse | null>(null);

  useEffect(() => {
    const found = currentUser();
    if (!found) {
      router.push("/login");
      return;
    }
    setUser(found);
  }, [router]);

  if (!user) return null;

  return (
    <main className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 text-lg font-bold text-white">
              +
            </div>
            <span className="font-semibold">MediCore Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-semibold">{user.fullName}</p>
              <p className="text-xs text-slate-500">
                {user.email} · {user.role}
              </p>
            </div>
            <button
              onClick={() => {
                logout();
                router.push("/login");
              }}
              className="rounded-full border border-slate-300 px-4 py-1.5 text-sm font-medium hover:border-brand-500"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="text-2xl font-bold">Welcome, {user.fullName.split(" ")[0]}</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          This is the v0.1 foundation: secure sign-in against the Spring Boot API
          is live. The modules below land one release at a time on the roadmap.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {roadmap.map((item) => (
            <div key={item.name} className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">{item.name}</h2>
                <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                  {item.version}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-500">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
