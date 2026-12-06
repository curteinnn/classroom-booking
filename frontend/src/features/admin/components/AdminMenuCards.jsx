import adminSections from "../adminSections";

export default function AdminMenuCards({ activeSection, counts, onSelect }) {
  return (
    <section aria-labelledby="admin-menu-title">
      <div className="grid gap-4 lg:grid-cols-3">
        {adminSections.map((menu) => (
          <button
            data-motion="card"
            data-section={menu.id}
            key={menu.id}
            type="button"
            aria-pressed={activeSection === menu.id}
            onClick={onSelect}
            className={`rounded-2xl border bg-white p-5 text-left shadow-sm transition-colors duration-200 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${activeSection === menu.id ? "border-blue-500 ring-1 ring-blue-500" : "border-slate-200"}`}
          >
            <div className="flex items-start justify-between gap-3">
              <span
                className={`grid h-11 w-11 place-items-center rounded-xl ${menu.accent}`}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d={menu.icon} />
                </svg>
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {counts[menu.countKey]}
              </span>
            </div>
            <h3 className="mt-4 font-semibold text-slate-900">{menu.title}</h3>
            <p className="mt-1 min-h-10 text-sm leading-5 text-slate-600">
              {menu.description}
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-700">
              {menu.id === "bookings"
                ? `${counts.pending} pending · buka booking`
                : `Buka ${menu.id === "rooms" ? "ruang" : "pengguna"}`}
              <span aria-hidden="true">
                →
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
