import React from 'react'
import { Smartphone, Headphones, Watch, Laptop, Gamepad2, Camera, Sparkles } from 'lucide-react'

interface CategorySelectorProps {
  selectedCategories: string[]
  onCategoryToggle: (category: string) => void
}

const categories = [
  { id: 'electronics', name: 'Electronics', icon: Smartphone, color: 'from-cyan-500 to-blue-600', bgColor: 'bg-cyan-50', borderColor: 'border-cyan-500' },
  { id: 'audio', name: 'Audio', icon: Headphones, color: 'from-purple-500 to-pink-600', bgColor: 'bg-purple-50', borderColor: 'border-purple-500' },
  { id: 'wearables', name: 'Wearables', icon: Watch, color: 'from-orange-500 to-red-600', bgColor: 'bg-orange-50', borderColor: 'border-orange-500' },
  { id: 'computers', name: 'Computers', icon: Laptop, color: 'from-emerald-500 to-teal-600', bgColor: 'bg-emerald-50', borderColor: 'border-emerald-500' },
  { id: 'gaming', name: 'Gaming', icon: Gamepad2, color: 'from-rose-500 to-pink-600', bgColor: 'bg-rose-50', borderColor: 'border-rose-500' },
  { id: 'accessories', name: 'Accessories', icon: Camera, color: 'from-amber-500 to-yellow-600', bgColor: 'bg-amber-50', borderColor: 'border-amber-500' },
]

const CategorySelector: React.FC<CategorySelectorProps> = ({ selectedCategories, onCategoryToggle }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border-2 border-violet-200">
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="w-7 h-7 text-violet-600" />
        <h2 className="text-2xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
          Choose Product Categories
        </h2>
      </div>

      <p className="text-slate-600 mb-6">
        Select one or more categories to get personalized recommendations tailored to your interests
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category) => {
          const Icon = category.icon
          const isSelected = selectedCategories.includes(category.id)

          return (
            <button
              key={category.id}
              onClick={() => onCategoryToggle(category.id)}
              className={`relative group rounded-xl p-4 transition-all duration-300 transform hover:scale-105 ${
                isSelected
                  ? `${category.bgColor} border-3 ${category.borderColor} shadow-lg ring-4 ring-opacity-30`
                  : 'bg-slate-50 border-2 border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className={`flex flex-col items-center gap-2 ${isSelected ? 'scale-110' : ''} transition-transform`}>
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                    isSelected
                      ? `bg-gradient-to-br ${category.color} shadow-md`
                      : 'bg-slate-200 group-hover:bg-slate-300'
                  } transition-all`}
                >
                  <Icon className={`w-7 h-7 ${isSelected ? 'text-white' : 'text-slate-600'}`} />
                </div>
                <span
                  className={`text-sm font-semibold ${
                    isSelected ? 'text-slate-800' : 'text-slate-600'
                  }`}
                >
                  {category.name}
                </span>
              </div>

              {isSelected && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center shadow-md">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
              )}
            </button>
          )
        })}
      </div>

      {selectedCategories.length === 0 && (
        <div className="mt-6 p-4 bg-gradient-to-r from-violet-50 to-fuchsia-50 rounded-xl border-2 border-violet-200">
          <p className="text-center text-violet-700 font-medium">
            💡 Select at least one category to get started
          </p>
        </div>
      )}

      {selectedCategories.length > 0 && (
        <div className="mt-6 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border-2 border-emerald-200">
          <p className="text-center text-emerald-700 font-medium">
            ✨ {selectedCategories.length} {selectedCategories.length === 1 ? 'category' : 'categories'} selected - Ready to find the best combo!
          </p>
        </div>
      )}
    </div>
  )
}

export default CategorySelector
