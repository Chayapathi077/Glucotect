# Diabetes Prediction System

This project implements a machine learning model to predict diabetes using the Pima Indians Diabetes Dataset. The model uses Random Forest Classifier to predict whether a patient has diabetes based on various health indicators.

## Features

- Web-based interface for easy input of patient data
- Real-time prediction of diabetes risk
- Display of prediction probability
- Feature importance visualization
- Model performance metrics

## Model Details

The system uses a Random Forest Classifier with the following specifications:
- Number of trees: 100
- Features used:
  - Number of Pregnancies
  - Glucose Level
  - Blood Pressure
  - Skin Thickness
  - Insulin Level
  - BMI
  - Diabetes Pedigree Function
  - Age

Model Performance:
- Accuracy: ~73.38%
- Cross-validation score: ~77.85% (±4.60%)

## Setup and Installation

1. Create a virtual environment (recommended):
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install required packages:
```bash
pip install -r requirements.txt
```

3. Train the model:
```bash
python diabetes_prediction.py
```

4. Run the web application:
```bash
python app.py
```

5. Open your web browser and go to:
```
http://localhost:5000
```

## Input Parameters

The system requires the following inputs:
- Number of Pregnancies
- Glucose Level (mg/dL)
- Blood Pressure (mm Hg)
- Skin Thickness (mm)
- Insulin Level (mu U/ml)
- BMI (kg/m²)
- Diabetes Pedigree Function
- Age (years)

## Output

The system provides:
1. Prediction (High/Low risk of diabetes)
2. Probability of diabetes
3. Feature importance ranking
4. Visual representation of results

## Files

- `diabetes_prediction.py`: Script to train and save the model
- `app.py`: Flask web application
- `templates/index.html`: Web interface
- `diabetes_model.joblib`: Saved model
- `scaler.joblib`: Saved feature scaler
- `requirements.txt`: Required Python packages 

## 📄 License
© 2026 Glucotect. All rights reserved.
