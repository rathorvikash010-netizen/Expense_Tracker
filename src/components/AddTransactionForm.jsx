import { useState, useCallback } from 'react'
import { format } from 'date-fns'
import { PlusCircle } from 'lucide-react'
import { useTransactions } from '../context/TransactionContext'

const CATEGORIES = ['Food', 'Travel', 'Bills', 'Salary', 'Shopping', 'Other']
const today = format(new Date(), 'yyyy-MM-dd')
const EMPTY = { title: '', amount: '', category: '', date: today, type: 'expense' }

export default function AddTransactionForm() {
  const { addTransaction } = useTransactions()
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Title is required.'
    const amt = parseFloat(form.amount)
    if (form.amount === '' || isNaN(amt)) e.amount = 'Enter a valid number.'
    else if (amt === 0) e.amount = 'Amount cannot be zero.'
    if (!form.category) e.category = 'Select a category.'
    if (!form.date || isNaN(new Date(form.date).getTime())) e.date = 'Enter a valid date.'
    return e
  }

  const handleChange = useCallback((e) => {
    const { name, value } = e.target
    setForm((p) => ({ ...p, [name]: value }))
    setErrors((p) => ({ ...p, [name]: undefined }))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    const amt = parseFloat(form.amount)
    setLoading(true)
    try {
      await addTransaction({
        title: form.title.trim(),
        amount: form.type === 'expense' ? -Math.abs(amt) : Math.abs(amt),
        category: form.category,
        date: form.date,
      })
      setForm(EMPTY)
      setErrors({})
    } catch {
      setErrors({ submit: 'Failed to save. Try again.' })
    } finally {
      setLoading(false)
    }
  }

  const inputCls = (field) =>
    `w-full border rounded-xl px-3 py-2.5 text-sm outline-none transition-colors
     bg-white dark:bg-slate-700 text-gray-800 dark:text-white
     placeholder-gray-400 dark:placeholder-white/30
     focus:ring-2 focus:ring-purple-400
     ${errors[field] ? 'border-red-400' : 'border-gray-200 dark:border-white/10'}`

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow mx-4 mb-4 p-5 border border-gray-100 dark:border-white/10">
      <h2 className="text-xs font-semibold text-gray-400 dark:text-white/40 uppercase tracking-wide mb-4">Add Transaction</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="sm:col-span-2">
            <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className={inputCls('title')} />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
          </div>

          <div>
            <input name="amount" type="number" step="0.01" value={form.amount} onChange={handleChange} placeholder="Amount" className={inputCls('amount')} />
            {errors.amount && <p className="text-red-500 text-xs mt-1">{errors.amount}</p>}
          </div>

          <div className="flex rounded-xl overflow-hidden border border-gray-200 dark:border-white/10 h-[42px]">
            <button type="button" onClick={() => setForm((p) => ({ ...p, type: 'income' }))}
              className={`flex-1 text-sm font-medium transition-colors ${form.type === 'income' ? 'bg-green-500 text-white' : 'bg-white dark:bg-slate-700 text-gray-500 dark:text-white/50'}`}>
              + Income
            </button>
            <button type="button" onClick={() => setForm((p) => ({ ...p, type: 'expense' }))}
              className={`flex-1 text-sm font-medium transition-colors ${form.type === 'expense' ? 'bg-red-500 text-white' : 'bg-white dark:bg-slate-700 text-gray-500 dark:text-white/50'}`}>
              - Expense
            </button>
          </div>

          <div>
            <select name="category" value={form.category} onChange={handleChange} className={inputCls('category')}>
              <option value="">Category</option>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
            {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
          </div>

          <div>
            <input name="date" type="date" value={form.date} onChange={handleChange} className={inputCls('date')} />
            {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
          </div>
        </div>

        {errors.submit && <p className="text-red-500 text-xs mt-2">{errors.submit}</p>}

        <button type="submit" disabled={loading}
          className="mt-4 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 disabled:opacity-60 text-white font-semibold py-2.5 rounded-xl transition-all text-sm shadow-lg shadow-purple-500/20">
          <PlusCircle className="w-4 h-4" />
          {loading ? 'Saving…' : 'Add Transaction'}
        </button>
      </form>
    </div>
  )
}
