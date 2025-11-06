def greedy_knapsack(products, budget):
    # Sort products by satisfaction/price ratio
    sorted_products = sorted(products, key=lambda x: x['satisfaction'] / x['price'], reverse=True)
    
    selected = []
    total_satisfaction = 0
    total_price = 0

    for product in sorted_products:
        if total_price + product['price'] <= budget:
            selected.append(product)
            total_price += product['price']
            total_satisfaction += product['satisfaction']

    # Prepare result
    result = {
        "recommended_products": [p['id'] for p in selected],
        "total_satisfaction": total_satisfaction,
        "budget_used": total_price,
        "combo_insights": {
            "categories_covered": list(set([p['category'] for p in selected])),
            "value_for_money": round((total_satisfaction / total_price) * 1000, 2) if total_price else 0,
            "best_items": [p['name'] for p in sorted(selected, key=lambda x: -x['satisfaction'])[:3]]
        }
    }
    return result
