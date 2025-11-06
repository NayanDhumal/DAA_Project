import React from 'react'
import { TrendingUp, IndianRupee, Clock, Cpu, Award, Target, Zap, Sparkles } from 'lucide-react'
import { RecommendationResponse, Product } from '../api/knapsackAPI'

interface RecommendationResultProps {
  recommendations: RecommendationResponse
  products: Product[]
  algorithm: string
}

const RecommendationResult: React.FC<RecommendationResultProps> = ({
  recommendations,
  products,
  algorithm
}) => {
  const recommendedProducts = products.filter(p =>
    recommendations.recommended_products.includes(p.id)
  )

  const comboInsights = recommendations.combo_insights

  return (
    <div className="bg-gradient-to-br from-violet-50 via-fuchsia-50 to-pink-50 rounded-2xl shadow-2xl p-8 mb-8 border-3 border-violet-300">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-xl flex items-center justify-center shadow-lg">
          <Sparkles className="w-7 h-7 text-white" />
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-violet-700 to-fuchsia-700 bg-clip-text text-transparent">
            Your Perfect Combo!
          </h2>
          <p className="text-sm text-slate-600">Optimized by {algorithm === 'greedy' ? 'Greedy Algorithm' : 'Dynamic Programming'}</p>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-full font-bold text-sm shadow-md">
          ✨ Best Match
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-5 shadow-md border-2 border-blue-200 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <IndianRupee className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-semibold text-slate-700">Budget Used</span>
          </div>
          <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            ₹{recommendations.budget_used.toLocaleString('en-IN')}
          </p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-md border-2 border-green-200 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-semibold text-slate-700">Satisfaction</span>
          </div>
          <p className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            {recommendations.total_satisfaction}
          </p>
        </div>

        {comboInsights && (
          <div className="bg-white rounded-xl p-5 shadow-md border-2 border-amber-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-semibold text-slate-700">Value Score</span>
            </div>
            <p className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              {comboInsights.value_for_money}
            </p>
          </div>
        )}

        {recommendations.time_taken !== undefined && (
          <div className="bg-white rounded-xl p-5 shadow-md border-2 border-purple-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-semibold text-slate-700">Time Taken</span>
            </div>
            <p className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {recommendations.time_taken.toFixed(4)}s
            </p>
          </div>
        )}
      </div>

      {comboInsights && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-5 border-2 border-teal-200">
            <div className="flex items-center gap-2 mb-3">
              <Award className="w-6 h-6 text-teal-600" />
              <h3 className="font-bold text-teal-800">Categories Covered</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {comboInsights.categories_covered.map((cat) => (
                <span
                  key={cat}
                  className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-3 py-1.5 rounded-full text-sm font-semibold shadow-sm"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-5 border-2 border-rose-200">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-6 h-6 text-rose-600" />
              <h3 className="font-bold text-rose-800">Top Picks in This Combo</h3>
            </div>
            <div className="space-y-2">
              {comboInsights.best_items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="text-lg">{idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'}</span>
                  <span className="text-sm font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl p-6 shadow-md border-2 border-violet-200">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-500 rounded-lg flex items-center justify-center">
            <Cpu className="w-6 h-6 text-white" />
          </div>
          <h3 className="font-bold text-xl text-slate-800">
            Your Combo Products <span className="text-violet-600">({recommendedProducts.length})</span>
          </h3>
        </div>
        <div className="space-y-3">
          {recommendedProducts.map((product, index) => (
            <div
              key={product.id}
              className="flex items-center justify-between p-4 bg-gradient-to-r from-violet-50 to-purple-50 rounded-xl hover:from-violet-100 hover:to-purple-100 transition-all border border-violet-200 hover:border-violet-300 hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                <span className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-violet-600 to-purple-600 text-white rounded-full font-bold shadow-md">
                  {index + 1}
                </span>
                <div>
                  <span className="font-semibold text-slate-800 block">{product.name}</span>
                  <span className="text-xs text-slate-500 capitalize">{product.category}</span>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <span className="text-sm font-semibold text-amber-600 bg-amber-100 px-3 py-1.5 rounded-lg">
                  ⭐ {product.satisfaction}/10
                </span>
                <span className="font-bold text-lg text-slate-900">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RecommendationResult
