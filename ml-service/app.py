from flask import Flask, request, jsonify
import pickle
import numpy as np
from pathlib import Path
from risk_model import compute_risk
from fraud_detection import assess_claim

app = Flask(__name__)

# keep for generic predict if needed
model_path = Path('model.pkl')
if model_path.exists():
    with open('model.pkl', 'rb') as f:
        model = pickle.load(f)
else:
    model = None

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'ML Service is running'})

@app.route('/predict', methods=['POST'])
def predict():
    if model is None:
        return jsonify({'error': 'Model not loaded'}), 500
    
    try:
        data = request.json
        features = np.array([data.get('features', [])])
        prediction = model.predict(features)
        return jsonify({'prediction': float(prediction[0])})
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@app.route('/risk', methods=['POST'])
def risk():
    try:
        data = request.json or {}
        score = compute_risk(data)
        return jsonify({'riskScore': score})
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@app.route('/fraud', methods=['POST'])
def fraud():
    try:
        claim = request.json or {}
        result = assess_claim(claim)
        return jsonify(result)
    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True, port=5000)
