def dp_knapsack(products, budget):
    n = len(products)
    dp = [[0 for _ in range(budget + 1)] for _ in range(n + 1)]

    for i in range(1, n + 1):
        for w in range(1, budget + 1):
            if products[i-1]['price'] <= w:
                dp[i][w] = max(
                    products[i-1]['satisfaction'] + dp[i-1][w - products[i-1]['price']],
                    dp[i-1][w]
                )
            else:
                dp[i][w] = dp[i-1][w]

    
    w = budget
    selected = []
    total_satisfaction = dp[n][budget]

    for i in range(n, 0, -1):
        if dp[i][w] != dp[i-1][w]:
            selected.append(products[i-1])
            w -= products[i-1]['price']

    total_price = sum(p['price'] for p in selected)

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
