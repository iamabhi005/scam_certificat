import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
import pickle
import os

# Mock Dataset (Expanded for better accuracy)
DATA = [
    ("We are looking for interns for our company. You need to pay 5000 for registration fee.", 1),
    ("Congratulations! You are selected. Pay 2000 for security deposit for laptop.", 1),
    ("Job offer letter attached. Please pay training fee before joining.", 1),
    ("Work from home part time job. Salary 5000 per day. WhatsApp us.", 1),
    ("Join our professional software engineering internship program. Apply on our website.", 0),
    ("We have an opening for a Junior Developer role. Competitive salary and benefits.", 0),
    ("Our company is hiring Data Science interns. Requirements: Python, SQL.", 0),
    ("Full-time position available for HR Manager. 5+ years experience required.", 0),
    ("Earn money by clicking links. Daily payout guaranteed.", 1),
    ("Official internship offer from Tech Corp. No fees required.", 0),
    ("This is to certify that Abhishek Patel has successfully completed an internship as a Web Developer.", 0),
    ("Certificate of Completion. Awarded for successful participation in the summer training program.", 0),
    ("Internship Certificate. We proudly present this certificate for the successful completion of your internship.", 0),
    ("Hi, thank you for applying. We've reviewed your resume and would like to schedule an interview.", 0),
    ("Your resume has been shortlisted. Pay document verification fee to guarantee placement.", 1),
    ("Urgent hiring! No interview required! Direct selection for Data Entry. Send 1000 INR.", 1)
]

def train_scam_model():
    df = pd.DataFrame(DATA, columns=['text', 'label'])
    
    vectorizer = TfidfVectorizer(stop_words='english')
    X = vectorizer.fit_transform(df['text'])
    y = df['label']
    
    model = LogisticRegression()
    model.fit(X, y)
    
    # Save model and vectorizer
    model_path = os.path.join(os.path.dirname(__file__), "scam_model.pkl")
    vec_path = os.path.join(os.path.dirname(__file__), "vectorizer.pkl")
    
    with open(model_path, "wb") as f:
        pickle.dump(model, f)
    with open(vec_path, "wb") as f:
        pickle.dump(vectorizer, f)
    
    print("Model trained and saved.")

if __name__ == "__main__":
    train_scam_model()
