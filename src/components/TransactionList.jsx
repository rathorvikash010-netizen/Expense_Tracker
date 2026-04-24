import { useCallback, useState } from 'react'
import { format, parseISO } from 'date-fns'
import { Trash2 } from 'lucide-react'
import { useTransactions } from '../context/TransactionContext'

const CATEGORY_COLORS = {
  Food:     'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
  Travel:   'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300',
  Bills:    'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300',
  Salary:   'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300',
  Shopping: 'bg-pink-100 text-pink-700 dark:bg-pink-500/20 dark:text-pink-300',
  Other:    'bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-white/50',
}

function fmt(n) {
  return Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function Row({ transaction, onDelete }) {
  const { title, amount, category, date } = transaction
  const isIncome = amount > 0
  const colorClass = CATEGORY_COLORS[category] || CATEGORY_COLORS.Other
  let d = date
  try { d = format(parseISO(date), 'MM/dd') } catch {}

  return (
    <div className="flex items-center justify-between py-3 px-4 border-b border-gray-100 dark:border-white/5 last:border-0 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
      <div className="flex items-center gap-3 min-w-0">
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-800 dark:text-white truncate">{title}</p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colorClass}`}>{category}</span>
            <span className="text-xs text-gray-400 dark:text-white/30">{d}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3 ml-3 shrink-0">
        <span className={`text-sm font-semibold ${isIncome ? 'text-green-600 dark:text-green-400' : 'text-red-500'}`}>
          {isIncome ? '+' : '-'}${fmt(amount)}
        </span>
        <button onClick={() => onDelete(transaction._id)} aria-label="Delete"
          className="text-gray-300 dark:text-white/20 hover:text-red-500 dark:hover:text-red-400 transition-colors">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export default function TransactionList() {
  const { transactions, deleteTransaction } = useTransactions()
  const [filter, setFilter] = useState('All')

  const handleDelete = useCallback(async (id) => {
    if (window.confirm('Delete this transaction?')) {
      await deleteTransaction(id)
    }
  }, [deleteTransaction])

  const categories = ['All', 'Food', 'Travel', 'Bills', 'Salary', 'Shopping', 'Other']
  const filtered = filter === 'All' ? transactions : transactions.filter((t) => t.category === filter)

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow mx-4 mb-6 border border-gray-100 dark:border-white/10">
      <div className="flex items-center justify-between px-4 pt-4 pb-2 flex-wrap gap-2">
        <h2 className="text-xs font-semibold text-gray-400 dark:text-white/40 uppercase tracking-wide">Transactions</h2>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}
          className="text-xs border border-gray-200 dark:border-white/10 rounded-lg px-2 py-1 bg-white dark:bg-slate-700 text-gray-700 dark:text-white/70 outline-none focus:ring-2 focus:ring-purple-400">
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="text-gray-400 dark:text-white/30 text-sm text-center py-10">
          {transactions.length === 0 ? 'No transactions yet. Add one above!' : 'No transactions in this category.'}
        </p>
      ) : (
        filtered.map((t) => <Row key={t._id} transaction={t} onDelete={handleDelete} />)
      )}
    </div>
  )
}
