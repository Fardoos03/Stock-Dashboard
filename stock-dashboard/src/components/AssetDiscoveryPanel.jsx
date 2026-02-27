export const AssetDiscoveryPanel = ({ matches, watchlistSet, onFollow }) => {
  const toShow = matches.slice(0, 10);

  return (
    <section className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-semibold">Discover & Follow</h2>
        <p className="text-xs text-slate-500">Search results from market universe</p>
      </div>

      {!toShow.length ? (
        <p className="text-sm text-slate-400">No matching assets found.</p>
      ) : (
        <div className="grid gap-2 md:grid-cols-2">
          {toShow.map((asset) => {
            const isFollowing = watchlistSet.has(asset.symbol);

            return (
              <div
                key={asset.symbol}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2"
              >
                <div>
                  <p className="text-sm font-medium text-slate-100">{asset.symbol}</p>
                  <p className="text-xs text-slate-400">
                    {asset.name} · {asset.type}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onFollow(asset.symbol)}
                  disabled={isFollowing}
                  className={`rounded-md border px-2 py-1 text-xs font-medium uppercase tracking-wide transition ${
                    isFollowing
                      ? 'cursor-not-allowed border-slate-700 text-slate-500'
                      : 'border-cyan-500/70 text-cyan-200 hover:border-cyan-400 hover:text-cyan-100'
                  }`}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
