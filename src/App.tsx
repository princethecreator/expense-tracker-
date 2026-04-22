import { useState, useEffect } from 'react'

type Expense = {
  id: number
  name: string
  amount: number
  category: string
  date: string
}

const CATEGORIES = ['All', 'Food', 'Travel', 'Shopping', 'Bills', 'Health', 'Other']

function App() {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('expenses')
    return saved ? JSON.parse(saved) : []
  })
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')
  const [date, setDate] = useState('')
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses))
  }, [expenses])

  const addExpense = () => {
    if (!name || !amount || !date) return
    const newExpense: Expense = {
      id: Date.now(),
      name,
      amount: parseFloat(amount),
      category,
      date,
    }
    setExpenses([...expenses, newExpense])
    setName('')
    setAmount('')
    setDate('')
  }

  const deleteExpense = (id: number) => {
    setExpenses(expenses.filter(e => e.id !== id))
  }

  const filtered = filter === 'All' ? expenses : expenses.filter(e => e.category === filter)
  const total = expenses.reduce((sum, e) => sum + e.amount, 0)
  const filteredTotal = filtered.reduce((sum, e) => sum + e.amount, 0)

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
        💰 Expense Tracker
      </h1>

      {/* Total */}
      <div className="bg-blue-600 text-white text-center rounded-xl p-4 mb-6 max-w-md mx-auto">
        <p className="text-sm">Total Spent</p>
        <p className="text-4xl font-bold">₹{total.toFixed(2)}</p>
        {filter !== 'All' && (
          <p className="text-sm mt-1 text-blue-200">
            {filter}: ₹{filteredTotal.toFixed(2)}
          </p>
        )}
      </div>

      {/* Form */}
      <div className="bg-white rounded-xl shadow p-6 max-w-md mx-auto mb-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">Add Expense</h2>

        <input
          type="text"
          placeholder="Expense name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full border rounded-lg p-2 mb-3 text-sm outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="number"
          placeholder="Amount (₹)"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          className="w-full border rounded-lg p-2 mb-3 text-sm outline-none focus:ring-2 focus:ring-blue-400"
        />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="w-full border rounded-lg p-2 mb-3 text-sm outline-none focus:ring-2 focus:ring-blue-400"
        >
          {CATEGORIES.filter(c => c !== 'All').map(cat => (
            <option key={cat}>{cat}</option>
          ))}
        </select>

        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          className="w-full border rounded-lg p-2 mb-4 text-sm outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          onClick={addExpense}
          className="w-full bg-blue-600 text-white rounded-lg p-2 font-semibold hover:bg-blue-700 transition"
        >
          + Add Expense
        </button>
      </div>

      {/* Filter Buttons */}
      <div className="max-w-md mx-auto mb-4 flex flex-wrap gap-2">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1 rounded-full text-sm font-medium transition ${
              filter === cat
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 hover:bg-blue-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Expense List */}
      <div className="max-w-md mx-auto">
        <h2 className="text-lg font-semibold mb-3 text-gray-700">
          {filter === 'All' ? 'All Expenses' : `${filter} Expenses`}
        </h2>
        {filtered.length === 0 && (
          <p className="text-center text-gray-400">No expenses here yet!</p>
        )}
        {filtered.map(e => (
          <div key={e.id} className="bg-white rounded-xl shadow p-4 mb-3 flex justify-between items-center">
            <div>
              <p className="font-semibold text-gray-800">{e.name}</p>
              <p className="text-xs text-gray-400">{e.category} • {e.date}</p>
            </div>
            <div className="flex items-center gap-3">
              <p className="font-bold text-blue-600">₹{e.amount.toFixed(2)}</p>
              <button
                onClick={() => deleteExpense(e.id)}
                className="text-red-400 hover:text-red-600 text-lg"
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default App