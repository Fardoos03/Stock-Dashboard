import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { compactCurrencyFormatter, currencyFormatter, formatPercent } from '../utils/formatters';

export const PriceHistoryPanel = ({ asset, history }) => {
  if (!asset) {
    return (
      <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 lg:col-span-8">
        <p className="text-sm text-slate-400">Select an asset to view its price history.</p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 lg:col-span-8">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">30-Day Price History</h2>
          <p className="text-sm text-slate-400">
            {asset.symbol} ({asset.name})
          </p>
        </div>
        <div
          className={`rounded-lg px-3 py-1 text-sm font-medium ${
            asset.changePercent >= 0 ? 'bg-emerald-500/10 text-emerald-300' : 'bg-rose-500/10 text-rose-300'
          }`}
        >
          {formatPercent(asset.changePercent)}
        </div>
      </div>

      <div className="h-[320px] w-full">
        <ResponsiveContainer>
          <LineChart data={history} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" />
            <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 12 }} tickLine={false} axisLine={false} />
            <YAxis
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              tickFormatter={(value) => compactCurrencyFormatter.format(value)}
              tickLine={false}
              axisLine={false}
              width={80}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#020617',
                borderColor: '#1e293b',
                borderRadius: '0.75rem',
              }}
              labelStyle={{ color: '#94a3b8' }}
              formatter={(value) => [currencyFormatter.format(Number(value)), 'Price']}
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke={asset.changePercent >= 0 ? '#22c55e' : '#f43f5e'}
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};
