import { useTransactions } from '../context/TransactionContext'
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react'

function fmt(n) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export default function SummaryCards() {
  const { summary } = useTransactions()
  const { balance, income, expenses } = summary

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow p-5 flex items-center gap-4 border border-gray-100 dark:border-white/10">
        <div className="p-3 rounded-full bg-gray-100 dark:bg-white/10">
          <Wallet className="w-5 h-5 text-gray-600 dark:text-white/70" />
        </div>
        <div>
          <p className="text-xs text-gray-400 dark:text-white/40 uppercase tracking-wide">Balance</p>
          <p className={`text-2xl font-bold ${balance >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-500'}`}>
            {balance < 0 ? '-' : ''}${fmt(Math.abs(balance))}
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow p-5 flex items-center gap-4 border border-gray-100 dark:border-white/10">
        <div className="p-3 rounded-full bg-green-50 dark:bg-green-500/10">
          <TrendingUp className="w-5 h-5 text-green-500" />
        </div>
        <div>
          <p className="text-xs text-gray-400 dark:text-white/40 uppercase tracking-wide">Income</p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">+${fmt(income)}</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow p-5 flex items-center gap-4 border border-gray-100 dark:border-white/10">
        <div className="p-3 rounded-full bg-red-50 dark:bg-red-500/10">
          <TrendingDown className="w-5 h-5 text-red-500" />
        </div>
        <div>
          <p className="text-xs text-gray-400 dark:text-white/40 uppercase tracking-wide">Expenses</p>
          <p className="text-2xl font-bold text-red-500">-${fmt(expenses)}</p>
        </div>
      </div>
    </div>
  )
}
