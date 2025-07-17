import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler
import joblib

def generate_synthetic_data(n_samples=1000):
    """Generate synthetic training data for each condition"""
    np.random.seed(42)
    
    # Cardiovascular Disease Data
    cardio_data = pd.DataFrame({
        'chest_pain': np.random.randint(0, 2, n_samples),
        'shortness_breath': np.random.randint(0, 2, n_samples),
        'irregular_heartbeat': np.random.randint(0, 2, n_samples),
        'swelling_legs': np.random.randint(0, 2, n_samples),
        'fatigue': np.random.randint(0, 2, n_samples),
        'blood_pressure': np.random.uniform(90, 180, n_samples),
        'cholesterol': np.random.uniform(120, 300, n_samples)
    })
    cardio_target = ((cardio_data['chest_pain'] + cardio_data['shortness_breath'] + 
                     cardio_data['irregular_heartbeat'] + cardio_data['swelling_legs'] + 
                     cardio_data['fatigue']) > 2).astype(int)
    
    # Nephropathy Data
    nephropathy_data = pd.DataFrame({
        'proteinuria': np.random.randint(0, 2, n_samples),
        'swelling_ankles': np.random.randint(0, 2, n_samples),
        'fatigue_neph': np.random.randint(0, 2, n_samples),
        'nausea': np.random.randint(0, 2, n_samples),
        'creatinine_level': np.random.uniform(0.5, 2.5, n_samples),
        'urine_output': np.random.uniform(500, 2500, n_samples)
    })
    nephropathy_target = ((nephropathy_data['proteinuria'] + nephropathy_data['swelling_ankles'] + 
                         nephropathy_data['fatigue_neph'] + nephropathy_data['nausea']) > 2).astype(int)
    
    # Retinopathy Data
    retinopathy_data = pd.DataFrame({
        'blurred_vision': np.random.randint(0, 2, n_samples),
        'floaters': np.random.randint(0, 2, n_samples),
        'dark_spots': np.random.randint(0, 2, n_samples),
        'vision_loss': np.random.randint(0, 2, n_samples),
        'eye_pain': np.random.randint(0, 2, n_samples),
        'glucose_level': np.random.uniform(70, 300, n_samples),
        'duration_diabetes': np.random.uniform(0, 30, n_samples)
    })
    retinopathy_target = ((retinopathy_data['blurred_vision'] + retinopathy_data['floaters'] + 
                         retinopathy_data['dark_spots'] + retinopathy_data['vision_loss'] + 
                         retinopathy_data['eye_pain']) > 2).astype(int)
    
    # Neuropathy Data
    neuropathy_data = pd.DataFrame({
        'numbness': np.random.randint(0, 2, n_samples),
        'tingling': np.random.randint(0, 2, n_samples),
        'burning_pain': np.random.randint(0, 2, n_samples),
        'muscle_weakness': np.random.randint(0, 2, n_samples),
        'balance_problems': np.random.randint(0, 2, n_samples)
    })
    neuropathy_target = ((neuropathy_data['numbness'] + neuropathy_data['tingling'] + 
                        neuropathy_data['burning_pain'] + neuropathy_data['muscle_weakness'] + 
                        neuropathy_data['balance_problems']) > 2).astype(int)
    
    # Liver Disease Data
    liver_data = pd.DataFrame({
        'abdominal_pain': np.random.randint(0, 2, n_samples),
        'fatigue_liver': np.random.randint(0, 2, n_samples),
        'nausea_liver': np.random.randint(0, 2, n_samples),
        'jaundice': np.random.randint(0, 2, n_samples),
        'swelling_abdomen': np.random.randint(0, 2, n_samples),
        'ast_level': np.random.uniform(10, 200, n_samples),
        'alt_level': np.random.uniform(10, 200, n_samples)
    })
    liver_target = ((liver_data['abdominal_pain'] + liver_data['fatigue_liver'] + 
                    liver_data['nausea_liver'] + liver_data['jaundice'] + 
                    liver_data['swelling_abdomen']) > 2).astype(int)
    
    return {
        'cardio': (cardio_data, cardio_target),
        'nephropathy': (nephropathy_data, nephropathy_target),
        'retinopathy': (retinopathy_data, retinopathy_target),
        'neuropathy': (neuropathy_data, neuropathy_target),
        'liver': (liver_data, liver_target)
    }

def train_and_save_models():
    """Train and save models for each condition"""
    # Generate synthetic data
    data = generate_synthetic_data()
    
    # Train and save models
    for condition, (X, y) in data.items():
        model = RandomForestClassifier(n_estimators=100, random_state=42)
        model.fit(X, y)
        
        # Calculate and print accuracy
        accuracy = model.score(X, y)
        print(f"{condition.capitalize()} Model Accuracy: {accuracy:.2%}")
        
        # Save model
        joblib.dump(model, f'{condition}_model.pkl')
    
    # Create and save scaler for diabetes prediction
    scaler = StandardScaler()
    scaler.fit(np.random.rand(100, 8))  # Fit with dummy data
    joblib.dump(scaler, 'scaler.pkl')
    
    # Create and save diabetes model
    diabetes_model = RandomForestClassifier(n_estimators=100, random_state=42)
    diabetes_model.fit(np.random.rand(100, 8), np.random.randint(0, 2, 100))  # Fit with dummy data
    joblib.dump(diabetes_model, 'diabetes_model.pkl')

if __name__ == '__main__':
    train_and_save_models() 