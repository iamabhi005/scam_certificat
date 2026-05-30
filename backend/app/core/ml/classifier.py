import pickle
import os
from sklearn.feature_extraction.text import TfidfVectorizer

class ScamClassifier:
    def __init__(self):
        model_path = os.path.join(os.path.dirname(__file__), "scam_model.pkl")
        vec_path = os.path.join(os.path.dirname(__file__), "vectorizer.pkl")
        
        if os.path.exists(model_path) and os.path.exists(vec_path):
            with open(model_path, "rb") as f:
                self.model = pickle.load(f)
            with open(vec_path, "rb") as f:
                self.vectorizer = pickle.load(f)
        else:
            self.model = None
            self.vectorizer = None

    def predict_scam_probability(self, text: str) -> float:
        if not self.model or not self.vectorizer:
            return 0.0
        
        X = self.vectorizer.transform([text])
        prob = self.model.predict_proba(X)[0][1]
        return float(prob)

scam_classifier = ScamClassifier()
