import { useState, useEffect } from 'react'
import Header from './components/Header'
import CategorySelector from './components/CategorySelector'
import BudgetInput from './components/BudgetInput'
import ProductList from './components/ProductList'
import RecommendationResult from './components/RecommendationResult'
import { fetchProducts, getRecommendations, Product } from './api/knapsackAPI'
import { Package } from 'lucide-react'

function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [recommendations, setRecommendations] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [algorithm, setAlgorithm] = useState('dynamic')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])

  useEffect(() => {
    loadProducts()
  }, [selectedCategories])

  const loadProducts = async () => {
    try {
      const data = await fetchProducts(selectedCategories.length > 0 ? selectedCategories : undefined)
      setProducts(data)
    } catch (error) {
      console.error('Error loading products:', error)
    }
  }

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    )
    setRecommendations(null)
  }

  const handleBudgetSubmit = async (budget: number) => {
    if (selectedCategories.length === 0) {
      alert('Please select at least one category')
      return
    }

    setLoading(true)
    try {
      const result = await getRecommendations(budget, algorithm, selectedCategories)
      setRecommendations(result)
    } catch (error) {
      console.error('Error getting recommendations:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAlgorithmChange = (newAlgorithm: string) => {
    setAlgorithm(newAlgorithm)
    setRecommendations(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-fuchsia-50 to-pink-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <CategorySelector
          selectedCategories={selectedCategories}
          onCategoryToggle={handleCategoryToggle}
        />

        <BudgetInput
          onSubmit={handleBudgetSubmit}
          loading={loading}
          algorithm={algorithm}
          onAlgorithmChange={handleAlgorithmChange}
        />

        {recommendations && (
          <RecommendationResult
            recommendations={recommendations}
            products={products}
            algorithm={algorithm}
          />
        )}

        <div className="mt-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-md">
              <Package className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-teal-700 to-cyan-700 bg-clip-text text-transparent">
              {selectedCategories.length > 0 ? 'Filtered Products' : 'All Available Products'}
            </h2>
            {selectedCategories.length > 0 && (
              <span className="bg-gradient-to-r from-teal-100 to-cyan-100 text-teal-700 px-3 py-1 rounded-full text-sm font-semibold">
                {products.length} products
              </span>
            )}
          </div>
          <ProductList
            products={products}
            recommendedIds={recommendations?.recommended_products || []}
          />
        </div>
      </main>

      <footer className="mt-16 py-8 border-t-2 border-violet-200 bg-gradient-to-r from-violet-100 via-purple-100 to-fuchsia-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-700 font-semibold mb-1">
            E-commerce Product Recommendation System
          </p>
          <p className="text-sm text-slate-600">
            Powered by Knapsack Optimization Algorithms | © 2025
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App;
