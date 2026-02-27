export const DashboardHeader = ({ apiKeyPresent, lastUpdated, watchlistCount }) => (
  <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">PulseBoard Markets</h1>
      <p className="mt-1 text-sm text-slate-400">
        Daily trading cockpit for stocks + crypto. Built for quick decisions.
      </p>
    </div>

    <div className="rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-2 text-xs text-slate-300">
      <div className="mb-1 text-slate-400">Following: {watchlistCount} assets</div>
      <div>{apiKeyPresent ? 'Alpha Vantage snapshot + 30s live ticks' : 'Mock mode + 30s live ticks'}</div>
      <div className="mt-1 text-slate-500">Last updated: {lastUpdated.toLocaleTimeString()}</div>
    </div>
  </header>
);
