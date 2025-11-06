const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

export interface Product {
  id: number
  name: string
  price: number
  satisfaction: number
  category: string
}

export interface RecommendationResponse {
  recommended_products: number[]
  total_satisfaction: number
  budget_used: number
  time_taken?: number
  combo_insights?: {
    categories_covered: string[]
    value_for_money: number
    best_items: string[]
  }
}

const SAMPLE_PRODUCTS: Product[] = [
  { id: 1, name: 'Wireless Bluetooth Headphones', price: 2500, satisfaction: 9, category: 'audio' },
  { id: 2, name: 'Smart Fitness Watch', price: 3500, satisfaction: 8, category: 'wearables' },
  { id: 3, name: 'Portable Power Bank 20000mAh', price: 1500, satisfaction: 7, category: 'electronics' },
  { id: 4, name: 'USB-C Fast Charging Cable', price: 500, satisfaction: 6, category: 'accessories' },
  { id: 5, name: 'Laptop Stand Adjustable', price: 1200, satisfaction: 7, category: 'computers' },
  { id: 6, name: 'Mechanical Keyboard RGB', price: 4500, satisfaction: 9, category: 'computers' },
  { id: 7, name: 'Wireless Gaming Mouse', price: 2000, satisfaction: 8, category: 'gaming' },
  { id: 8, name: 'Webcam HD 1080p', price: 3000, satisfaction: 7, category: 'electronics' },
  { id: 9, name: 'Phone Case Premium', price: 800, satisfaction: 6, category: 'accessories' },
  { id: 10, name: 'Screen Protector Tempered Glass', price: 400, satisfaction: 5, category: 'accessories' },
  { id: 11, name: 'LED Desk Lamp', price: 1800, satisfaction: 7, category: 'electronics' },
  { id: 12, name: 'Bluetooth Speaker Portable', price: 2800, satisfaction: 8, category: 'audio' },
  { id: 13, name: 'Gaming Headset RGB', price: 3200, satisfaction: 9, category: 'gaming' },
  { id: 14, name: 'Smartwatch Premium', price: 5500, satisfaction: 9, category: 'wearables' },
  { id: 15, name: 'Laptop Backpack', price: 1800, satisfaction: 7, category: 'accessories' },
  { id: 16, name: 'Wireless Earbuds Pro', price: 4000, satisfaction: 9, category: 'audio' },
  { id: 17, name: 'External SSD 1TB', price: 5000, satisfaction: 8, category: 'computers' },
  { id: 18, name: 'Gaming Controller', price: 2500, satisfaction: 8, category: 'gaming' },
  { id: 19, name: 'Smartphone 5G', price: 15000, satisfaction: 10, category: 'electronics' },
  { id: 20, name: 'Tablet 10 inch', price: 8000, satisfaction: 8, category: 'electronics' },
]

export const fetchProducts = async (categories?: string[]): Promise<Product[]> => {
  try {
    const params = categories && categories.length > 0 ? `?categories=${categories.join(',')}` : ''
    const response = await fetch(`${API_BASE_URL}/products${params}`)
    if (!response.ok) {
      throw new Error('Failed to fetch products from backend')
    }
    return await response.json()
  } catch (error) {
    console.warn('Using sample data:', error)
    if (categories && categories.length > 0) {
      return SAMPLE_PRODUCTS.filter(p => categories.includes(p.category))
    }
    return SAMPLE_PRODUCTS
  }
}

export const getRecommendations = async (
  budget: number,
  algorithm: string = 'dynamic',
  categories?: string[]
): Promise<RecommendationResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/recommend`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ budget, algorithm, categories }),
    })

    if (!response.ok) {
      throw new Error('Failed to get recommendations from backend')
    }

    return await response.json()
  } catch (error) {
    console.warn('Generating mock recommendations:', error)
    return generateMockRecommendations(budget, algorithm, categories)
  }
}

const generateMockRecommendations = (
  budget: number,
  algorithm: string,
  categories?: string[]
): RecommendationResponse => {
  let availableProducts = categories && categories.length > 0
    ? SAMPLE_PRODUCTS.filter(p => categories.includes(p.category))
    : SAMPLE_PRODUCTS

  const products = [...availableProducts].sort((a, b) => {
    const ratioA = a.satisfaction / a.price
    const ratioB = b.satisfaction / b.price
    return ratioB - ratioA
  })

  let totalPrice = 0
  let totalSatisfaction = 0
  const selectedIds: number[] = []
  const selectedProducts: Product[] = []

  for (const product of products) {
    if (totalPrice + product.price <= budget) {
      selectedIds.push(product.id)
      selectedProducts.push(product)
      totalPrice += product.price
      totalSatisfaction += product.satisfaction
    }
  }

  const categoriesCovered = [...new Set(selectedProducts.map(p => p.category))]
  const valueForMoney = totalPrice > 0 ? (totalSatisfaction / totalPrice) * 1000 : 0
  const bestItems = selectedProducts
    .sort((a, b) => b.satisfaction - a.satisfaction)
    .slice(0, 3)
    .map(p => p.name)

  return {
    recommended_products: selectedIds,
    total_satisfaction: totalSatisfaction,
    budget_used: totalPrice,
    time_taken: Math.random() * 0.01,
    combo_insights: {
      categories_covered: categoriesCovered,
      value_for_money: parseFloat(valueForMoney.toFixed(2)),
      best_items: bestItems,
    },
  }
}
