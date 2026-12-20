export function Header({ stats }) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <div
          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-xs"
          aria-hidden="true"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Task Manager
          </h1>
          <p className="text-sm text-slate-500">
            Stay on top of daily work and priorities.
          </p>
        </div>
      </div>

      <div
        className="flex flex-wrap items-center gap-2 text-xs font-medium"
        aria-label="Task summary"
      >
        <span className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-slate-700">
          Total: {stats.total}
        </span>
        <span className="rounded-md border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-indigo-700">
          Active: {stats.active}
        </span>
        <span className="rounded-md border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-emerald-700">
          Completed: {stats.completed}
        </span>
      </div>
    </header>
  );
}