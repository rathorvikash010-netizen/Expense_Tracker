import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts'
import { useTransactions } from '../context/TransactionContext'

const PIE_COLORS = ['#8b5cf6', '#22c55e', '#f59e0b', '#ef4444', '#3b82f6', '#ec4899', '#14b8a6']

function fmt(v) {
  return `$${Number(v).toLocaleString('en-US', { minimumFractionDigits: 2 })}`
}

export default function Charts() {
  const { chartData, transactions } = useTransactions()
  if (transactions.length === 0) return null

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4 pb-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow p-4 border border-gray-100 dark:border-white/10">
        <h2 className="text-xs font-semibold text-gray-400 dark:text-white/40 uppercase tracking-wide mb-3">Income vs Expenses</h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData.bar} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tickFormatter={(v) => `$${v}`} tick={{ fontSize: 10 }} />
            <Tooltip formatter={(v) => fmt(v)} />
            <Legend />
            <Bar dataKey="Income" fill="#22c55e" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow p-4 border border-gray-100 dark:border-white/10">
        <h2 className="text-xs font-semibold text-gray-400 dark:text-white/40 uppercase tracking-wide mb-3">By Category</h2>
        {chartData.pie.length === 0 ? (
          <p className="text-gray-400 text-sm text-center mt-10">No data</p>
        ) : (
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={chartData.pie} cx="50%" cy="50%" outerRadius={75} dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                {chartData.pie.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={(v) => fmt(v)} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  )
}
