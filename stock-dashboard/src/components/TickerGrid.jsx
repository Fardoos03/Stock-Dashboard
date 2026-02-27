import { currencyFormatter, formatPercent } from '../utils/formatters';

export const TickerGrid = ({ assets, selectedSymbol, onSelect, onUnfollow }) => {
  if (!assets.length) {
    return (
      <div className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 text-center text-sm text-slate-400">
        No assets match your search.
      </div>
    );
  }

  return (
    <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {assets.map((asset) => {
        const isUp = asset.changePercent >= 0;
        const isActive = selectedSymbol === asset.symbol;

        return (
          <div
            key={asset.symbol}
            className={`rounded-2xl border p-4 transition ${
              isActive
                ? 'border-cyan-400 bg-slate-900 shadow-[0_0_0_1px_rgba(34,211,238,0.35)]'
                : 'border-slate-800 bg-slate-900/80 hover:border-slate-700 hover:bg-slate-900'
            }`}
          >
            <button type="button" onClick={() => onSelect(asset.symbol)} className="w-full text-left">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-semibold tracking-wide text-slate-200">{asset.symbol}</span>
                <span className="rounded-md bg-slate-800 px-2 py-1 text-[10px] uppercase tracking-wide text-slate-400">
                  {asset.type}
                </span>
              </div>

              <div className="text-xl font-semibold text-white">{currencyFormatter.format(asset.price)}</div>
              <div className={`mt-1 text-sm font-medium ${isUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                {formatPercent(asset.changePercent)} today
              </div>

              <div className="mt-3 h-1.5 rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full ${isUp ? 'bg-emerald-400' : 'bg-rose-400'}`}
                  style={{ width: `${Math.min(Math.abs(asset.changePercent) * 8, 100)}%` }}
                />
              </div>

              <div className="mt-2 text-xs text-slate-500">{asset.name}</div>
            </button>

            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={() => onUnfollow(asset.symbol)}
                className="rounded-md border border-slate-700 px-2 py-1 text-[10px] uppercase tracking-wide text-slate-300 transition hover:border-rose-500 hover:text-rose-300"
              >
                Unfollow
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
