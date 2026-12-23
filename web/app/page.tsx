import Link from "next/link";

const modules = [
  { name: "Pharmacy POS", detail: "Billing, barcode scanning, receipts", version: "v0.3" },
  { name: "Inventory", detail: "Stock, batch and expiry tracking, medicine search", version: "v0.2" },
  { name: "Procurement", detail: "Suppliers and purchase orders", version: "v0.4" },
  { name: "Prescriptions", detail: "Records and patient history", version: "v0.4" },
  { name: "Analytics", detail: "Sales, profit and inventory insights", version: "v0.5" },
  { name: "Multi-branch", detail: "Branch synchronisation and audit logs", version: "v0.6" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-brand-900 via-slate-900 to-slate-950 text-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-xl font-bold">
            +
          </div>
          <span className="text-xl font-semibold tracking-tight">MediCore</span>
        </div>
        <Link
          href="/login"
          className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-brand-100"
        >
          Sign in
        </Link>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-16 pt-10 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-brand-500">
          Open-source pharmacy ecosystem
        </p>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
          One platform for your whole pharmacy
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
          Android point of sale, Spring Boot API, PostgreSQL and this dashboard.
          Inventory, sales, prescriptions, suppliers, customers and analytics,
          maintained release by release.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/login"
            className="rounded-full bg-brand-500 px-8 py-3 font-semibold text-white transition hover:bg-brand-600"
          >
            Open dashboard
          </Link>
          <a
            href="https://github.com/rohan-rusho/medicore"
            className="rounded-full border border-slate-600 px-8 py-3 font-semibold text-slate-100 transition hover:border-brand-500"
          >
            View on GitHub
          </a>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-6 pb-24 md:grid-cols-3">
        {modules.map((m) => (
          <div
            key={m.name}
            className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">{m.name}</h2>
              <span className="rounded-full bg-brand-900 px-2.5 py-0.5 text-xs font-semibold text-brand-100">
                {m.version}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-400">{m.detail}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
