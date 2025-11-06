import React, { useState } from 'react'
import { IndianRupee, Send, Sparkles } from 'lucide-react'

interface BudgetInputProps {
  onSubmit: (budget: number) => void
  loading: boolean
  algorithm: string
  onAlgorithmChange: (algorithm: string) => void
}

const BudgetInput: React.FC<BudgetInputProps> = ({
  onSubmit,
  loading,
  algorithm,
  onAlgorithmChange
}) => {
  const [budget, setBudget] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    const budgetValue = parseFloat(budget)

    if (!budget || isNaN(budgetValue) || budgetValue <= 0) {
      setError('Please enter a valid positive budget amount')
      return
    }

    onSubmit(budgetValue)
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border-2 border-violet-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold bg-gradient-to-r from-violet-700 to-fuchsia-700 bg-clip-text text-transparent">Get Personalized Recommendations</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="budget" className="block text-sm font-medium text-slate-700 mb-2">
            Enter Your Budget
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <IndianRupee className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="number"
              id="budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="Enter amount in rupees"
              className="block w-full pl-12 pr-4 py-3.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg"
              disabled={loading}
            />
          </div>
          {error && (
            <p className="mt-2 text-sm text-red-600">{error}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-3">
            Select Algorithm
          </label>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => onAlgorithmChange('greedy')}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all transform hover:scale-105 ${
                algorithm === 'greedy'
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                  : 'bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700 hover:from-slate-200 hover:to-slate-300'
              }`}
              disabled={loading}
            >
              ⚡ Greedy Algorithm
            </button>
            <button
              type="button"
              onClick={() => onAlgorithmChange('dynamic')}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all transform hover:scale-105 ${
                algorithm === 'dynamic'
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                  : 'bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700 hover:from-slate-200 hover:to-slate-300'
              }`}
              disabled={loading}
            >
              🧠 Dynamic Programming
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white py-4 px-6 rounded-xl font-bold text-lg hover:from-violet-700 hover:via-purple-700 hover:to-fuchsia-700 focus:outline-none focus:ring-4 focus:ring-violet-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-xl hover:shadow-2xl hover:scale-105 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Processing...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Get Recommendations
            </>
          )}
        </button>
      </form>
    </div>
  )
}

export default BudgetInput
