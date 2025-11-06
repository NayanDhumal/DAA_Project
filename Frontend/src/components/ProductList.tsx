import React from 'react'
import { Star, IndianRupee, CheckCircle2, Smartphone, Headphones, Watch, Laptop, Gamepad2, Camera } from 'lucide-react'
import { Product } from '../api/knapsackAPI'

const categoryColors: Record<string, { gradient: string; badge: string; icon: any }> = {
  electronics: { gradient: 'from-cyan-500 to-blue-500', badge: 'bg-cyan-100 text-cyan-700', icon: Smartphone },
  audio: { gradient: 'from-purple-500 to-pink-500', badge: 'bg-purple-100 text-purple-700', icon: Headphones },
  wearables: { gradient: 'from-orange-500 to-red-500', badge: 'bg-orange-100 text-orange-700', icon: Watch },
  computers: { gradient: 'from-emerald-500 to-teal-500', badge: 'bg-emerald-100 text-emerald-700', icon: Laptop },
  gaming: { gradient: 'from-rose-500 to-pink-500', badge: 'bg-rose-100 text-rose-700', icon: Gamepad2 },
  accessories: { gradient: 'from-amber-500 to-yellow-500', badge: 'bg-amber-100 text-amber-700', icon: Camera },
}

interface ProductListProps {
  products: Product[]
  recommendedIds?: number[]
}

const ProductList: React.FC<ProductListProps> = ({ products, recommendedIds = [] }) => {
  if (products.length === 0) {
    return (
      <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-12 text-center border-2 border-dashed border-slate-300">
        <p className="text-slate-600 text-lg font-medium">No products found in selected categories</p>
        <p className="text-slate-500 text-sm mt-2">Try selecting different categories</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => {
        const isRecommended = recommendedIds.includes(product.id)
        const categoryStyle = categoryColors[product.category] || categoryColors.accessories
        const CategoryIcon = categoryStyle.icon

        return (
          <div
            key={product.id}
            className={`bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 transform hover:-translate-y-1 ${
              isRecommended
                ? 'border-green-500 ring-4 ring-green-200 shadow-green-100'
                : 'border-slate-200 hover:border-violet-300'
            }`}
          >
            {isRecommended && (
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-2 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-sm font-semibold">✨ Selected in Combo</span>
              </div>
            )}

            <div className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className={`${categoryStyle.badge} px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1`}>
                  <CategoryIcon className="w-3.5 h-3.5" />
                  {product.category}
                </span>
              </div>

              <h3 className="font-semibold text-lg text-slate-800 mb-4 line-clamp-2 min-h-[3.5rem]">
                {product.name}
              </h3>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${categoryStyle.gradient} flex items-center justify-center`}>
                    <IndianRupee className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-2xl font-bold text-slate-900">
                    {product.price.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="flex items-center gap-2 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg px-3 py-2.5 border border-amber-200">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                  <span className="font-bold text-slate-800">
                    {product.satisfaction}/10
                  </span>
                  <span className="text-sm text-slate-500 ml-auto font-medium">Satisfaction</span>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default ProductList
