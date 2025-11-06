import React from 'react'
import { ShoppingBag, Sparkles } from 'lucide-react'

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-center gap-4 mb-3">
          <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
            <ShoppingBag className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white drop-shadow-lg">
            E-commerce Product Recommendation
          </h1>
        </div>
        <div className="flex items-center justify-center gap-2">
          <Sparkles className="w-5 h-5 text-yellow-300" />
          <p className="text-lg text-white/90">
            Powered by <span className="font-bold text-yellow-300">Knapsack Optimization</span>
            <span className="mx-2 text-white/50">|</span>
            <span className="font-semibold text-cyan-200">Greedy & Dynamic Programming</span>
          </p>
          <Sparkles className="w-5 h-5 text-yellow-300" />
        </div>
      </div>
    </header>
  )
}

export default Header
