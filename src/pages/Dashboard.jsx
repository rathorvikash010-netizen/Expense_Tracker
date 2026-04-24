import { useNavigate } from 'react-router-dom'
import { LogOut, Moon, Sun, TrendingUp } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { TransactionProvider } from '../context/TransactionContext'
import SummaryCards from '../components/SummaryCards'
import Charts from '../components/Charts'
import AddTransactionForm from '../components/AddTransactionForm'
import TransactionList from '../components/TransactionList'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const { dark, toggle } = useTheme()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <TransactionProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-slate-950 transition-colors">
        {/* Sticky header */}
        <header className="sticky top-0 z-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-gray-200 dark:border-white/10 shadow-sm">
          <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center">
                <TrendingUp className="w-3.5 h-3.5 text-white" />
              </div>
              <div>
                <span className="font-bold text-gray-800 dark:text-white text-sm">FinanceTracker</span>
                {user && <span className="text-xs text-gray-400 dark:text-white/40 ml-2">Hi, {user.name}</span>}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={toggle} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-500 dark:text-white/60 transition-colors">
                {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button onClick={handleLogout} className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-white/50 hover:text-red-500 dark:hover:text-red-400 transition-colors px-2 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10">
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </div>
          </div>
          <div className="max-w-3xl mx-auto">
            <SummaryCards />
          </div>
        </header>

        <main className="max-w-3xl mx-auto pt-4">
          <Charts />
          <AddTransactionForm />
          <TransactionList />
        </main>
      </div>
    </TransactionProvider>
  )
}
