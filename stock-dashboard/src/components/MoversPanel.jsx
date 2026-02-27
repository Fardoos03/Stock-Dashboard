import { formatPercent } from '../utils/formatters';

export const MoversPanel = ({ assets }) => {
  const sortedMovers = [...assets].sort((a, b) => b.changePercent - a.changePercent);
  const gainers = sortedMovers.filter((item) => item.changePercent >= 0);
  const losers = [...sortedMovers].reverse().filter((item) => item.changePercent < 0);
  const rows = [...gainers.slice(0, 2), ...losers.slice(0, 2)];

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
      <h2 className="mb-3 text-lg font-semibold">Top Gainers & Losers</h2>

      {!rows.length ? (
        <p className="text-sm text-slate-400">No movers in current search scope.</p>
      ) : (
        <div className="space-y-2">
          {rows.map((item) => {
            const isUp = item.changePercent >= 0;
            return (
              <div key={item.symbol} className="rounded-lg border border-slate-800 bg-slate-950/70 p-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-200">{item.symbol}</span>
                  <span className={isUp ? 'text-emerald-400' : 'text-rose-400'}>{formatPercent(item.changePercent)}</span>
                </div>

                <div className="mt-2 h-1.5 rounded-full bg-slate-800">
                  <div
                    className={`h-full rounded-full ${isUp ? 'bg-emerald-400' : 'bg-rose-400'}`}
                    style={{ width: `${Math.min(Math.abs(item.changePercent) * 8, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
