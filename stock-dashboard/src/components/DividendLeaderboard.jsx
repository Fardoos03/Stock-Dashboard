import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export const DividendLeaderboard = ({ rows }) => (
  <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
    <h2 className="mb-3 text-lg font-semibold">Dividend Yield Leaderboard</h2>
    <div className="h-[230px] w-full">
      <ResponsiveContainer>
        <BarChart
          data={[...rows].sort((a, b) => b.dividendYield - a.dividendYield)}
          layout="vertical"
          margin={{ top: 6, right: 16, left: 8, bottom: 6 }}
        >
          <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" horizontal={false} />
          <XAxis
            type="number"
            tick={{ fill: '#94a3b8', fontSize: 12 }}
            tickFormatter={(value) => `${value}%`}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            dataKey="symbol"
            type="category"
            tick={{ fill: '#cbd5e1', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={40}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#020617',
              borderColor: '#1e293b',
              borderRadius: '0.75rem',
            }}
            labelStyle={{ color: '#94a3b8' }}
            formatter={(value, _name, props) => [`${value}%`, `${props.payload.name}`]}
          />
          <Bar dataKey="dividendYield" radius={[0, 8, 8, 0]} fill="#10b981" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);
