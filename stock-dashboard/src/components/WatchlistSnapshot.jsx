export const WatchlistSnapshot = ({ assets, onSelect }) => {
  if (!assets.length) {
    return (
      <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 lg:col-span-8">
        <h2 className="mb-3 text-lg font-semibold">Watchlist Snapshot</h2>
        <p className="text-sm text-slate-400">Your watchlist is empty. Use search to follow an asset.</p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 lg:col-span-8">
      <h2 className="mb-3 text-lg font-semibold">Watchlist Snapshot</h2>

      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
        {assets.map((asset) => {
          const isUp = asset.changePercent >= 0;

          return (
            <button
              type="button"
              key={asset.symbol}
              onClick={() => onSelect(asset.symbol)}
              className="rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2 text-left transition hover:border-slate-700"
            >
              <p className="text-sm font-semibold text-slate-200">{asset.symbol}</p>
              <p className="text-xs text-slate-400">{asset.name}</p>
              <p className={`mt-1 text-xs font-medium ${isUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                {isUp ? '+' : '-'}
                {Math.abs(asset.changePercent).toFixed(2)}%
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
};
