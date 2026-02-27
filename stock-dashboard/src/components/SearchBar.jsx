export const SearchBar = ({ query, onQueryChange, resultCount, totalCount }) => (
  <section className="mb-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="sm:max-w-md sm:flex-1">
        <label htmlFor="asset-search" className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-400">
          Search Stocks, Crypto, Metals
        </label>
        <div className="relative">
          <input
            id="asset-search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Find by symbol or name (e.g. BTC, Tesla, Gold)"
            className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3 py-2 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-400"
          />
        </div>
      </div>

      <p className="text-xs text-slate-400">
        Showing <span className="font-semibold text-slate-200">{resultCount}</span> of {totalCount} followed assets
      </p>
    </div>
  </section>
);
