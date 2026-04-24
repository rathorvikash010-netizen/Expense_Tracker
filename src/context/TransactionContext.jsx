import { createContext, useContext, useReducer, useMemo, useEffect, useCallback } from 'react'
import api from '../api/axios'

function reducer(state, action) {
  switch (action.type) {
    case 'SET':    return action.payload
    case 'ADD':    return [action.payload, ...state]
    case 'DELETE': return state.filter((t) => t._id !== action.payload)
    default:       return state
  }
}

const TransactionContext = createContext(null)

export function TransactionProvider({ children }) {
  const [transactions, dispatch] = useReducer(reducer, [])

  // Load from API on mount
  useEffect(() => {
    api.get('/transactions')
      .then(({ data }) => dispatch({ type: 'SET', payload: data }))
      .catch(() => {})
  }, [])

  const addTransaction = useCallback(async (payload) => {
    const { data } = await api.post('/transactions', payload)
    dispatch({ type: 'ADD', payload: data })
  }, [])

  const deleteTransaction = useCallback(async (id) => {
    await api.delete(`/transactions/${id}`)
    dispatch({ type: 'DELETE', payload: id })
  }, [])

  const summary = useMemo(() => {
    let income = 0, expenses = 0
    for (const t of transactions) {
      if (t.amount > 0) income += t.amount
      else expenses += Math.abs(t.amount)
    }
    return { income, expenses, balance: income - expenses }
  }, [transactions])

  const chartData = useMemo(() => {
    const bar = [{ name: 'Overview', Income: summary.income, Expenses: summary.expenses }]
    const categoryMap = {}
    for (const t of transactions) {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + Math.abs(t.amount)
    }
    const pie = Object.entries(categoryMap).map(([name, value]) => ({ name, value }))
    return { bar, pie }
  }, [transactions, summary])

  return (
    <TransactionContext.Provider value={{ transactions, addTransaction, deleteTransaction, summary, chartData }}>
      {children}
    </TransactionContext.Provider>
  )
}

export function useTransactions() {
  return useContext(TransactionContext)
}
