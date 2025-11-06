from flask import Flask, jsonify, request
from flask_cors import CORS
import json
import time
from greedy_knapsack import greedy_knapsack
from dp_knapsack import dp_knapsack

app = Flask(__name__)
CORS(app, resources={r"*": {"origins": "*"}})

# Load product data
with open('D:/CLG_assignment/DAA_PBL/Backend/products.json', 'r') as f:
    PRODUCTS = json.load(f)

@app.route('/health')
def health():
    return jsonify({"status": "Backend running successfully!"})

@app.route('/products', methods=['GET'])
def get_products():
    categories = request.args.get('categories')
    if categories:
        category_list = categories.split(',')
        filtered = [p for p in PRODUCTS if p['category'] in category_list]
        return jsonify(filtered)
    return jsonify(PRODUCTS)

@app.route('/recommend', methods=['POST'])
def recommend():
    data = request.get_json()
    budget = int(data.get('budget', 0))
    algorithm = data.get('algorithm', 'dynamic').lower()
    categories = data.get('categories', [])

    if categories:
        products = [p for p in PRODUCTS if p['category'] in categories]
    else:
        products = PRODUCTS

    start_time = time.time()
    if algorithm == 'greedy':
        print("Greddy algorith")
        result = greedy_knapsack(products, budget)
    else:
        result = dp_knapsack(products, budget)
    end_time = time.time()

    result['time_taken'] = round(end_time - start_time, 5)
    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True)
