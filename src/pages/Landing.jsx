import { Link } from 'react-router-dom'
import { TrendingUp, Shield, Zap, PieChart, ArrowRight, Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const features = [
  { icon: TrendingUp, title: 'Real-time Tracking', desc: 'Watch your balance update instantly as you log income and expenses.' },
  { icon: PieChart,   title: 'Visual Insights',   desc: 'Beautiful charts break down your spending by category at a glance.' },
  { icon: Shield,     title: 'Secure & Private',  desc: 'JWT-authenticated accounts keep your financial data yours alone.' },
  { icon: Zap,        title: 'Lightning Fast',    desc: 'Built on React 18 + Vite — zero lag, instant feedback.' },
]

export default function Landing() {
  const { dark, toggle } = useTheme()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-white overflow-hidden">
      {/* Ambient blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-600 rounded-full opacity-20 blur-3xl animate-float" />
        <div className="absolute top-1/2 -right-40 w-80 h-80 bg-indigo-500 rounded-full opacity-20 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-pink-600 rounded-full opacity-10 blur-3xl animate-float" style={{ animationDelay: '4s' }} />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">FinanceTracker</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={toggle} className="p-2 rounded-full hover:bg-white/10 transition-colors">
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <Link to="/login" className="text-sm text-white/70 hover:text-white transition-colors px-3 py-1.5">
            Sign in
          </Link>
          <Link to="/register" className="text-sm bg-white text-slate-900 font-semibold px-4 py-1.5 rounded-full hover:bg-purple-100 transition-colors">
            Get started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 text-center px-6 pt-20 pb-24 max-w-4xl mx-auto animate-fade-in">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-1.5 text-xs text-purple-200 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Now with MongoDB + JWT auth
        </div>
        <h1 className="text-5xl sm:text-7xl font-extrabold leading-tight tracking-tight mb-6">
          Your money,{' '}
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
            crystal clear
          </span>
        </h1>
        <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
          Track income, expenses, and spending patterns in one beautiful dashboard. No spreadsheets. No stress.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/register"
            className="group flex items-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-semibold px-8 py-3.5 rounded-full transition-all shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50"
          >
            Start for free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/login"
            className="flex items-center gap-2 border border-white/20 hover:border-white/40 text-white/80 hover:text-white font-medium px-8 py-3.5 rounded-full transition-all backdrop-blur"
          >
            Sign in
          </Link>
        </div>
      </section>

      {/* Mock dashboard preview */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 pb-20 animate-slide-up">
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 shadow-2xl">
          <div className="grid grid-cols-3 gap-3 mb-4">
            {[
              { label: 'Balance', value: '$4,280.00', color: 'text-green-400' },
              { label: 'Income',  value: '$6,500.00', color: 'text-emerald-400' },
              { label: 'Expenses',value: '$2,220.00', color: 'text-red-400' },
            ].map((c) => (
              <div key={c.label} className="bg-white/5 rounded-xl p-4 border border-white/10">
                <p className="text-xs text-white/40 uppercase tracking-wide mb-1">{c.label}</p>
                <p className={`text-xl font-bold ${c.color}`}>{c.value}</p>
              </div>
            ))}
          </div>
          <div className="h-24 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center">
            <div className="flex items-end gap-2 h-14">
              {[40, 65, 30, 80, 55, 90, 45].map((h, i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <div
                    className="w-5 rounded-t-sm bg-gradient-to-t from-purple-500 to-indigo-400 opacity-80"
                    style={{ height: `${h}%` }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pb-24">
        <h2 className="text-center text-3xl font-bold mb-12 text-white/90">Everything you need</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/40 rounded-2xl p-6 transition-all">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/30 to-indigo-500/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-5 h-5 text-purple-300" />
              </div>
              <h3 className="font-semibold text-white mb-1">{title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center pb-8 text-white/30 text-xs">
        © {new Date().getFullYear()} FinanceTracker — built with React + MongoDB
      </footer>
    </div>
  )
}
