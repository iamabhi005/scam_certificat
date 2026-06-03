from typing import List, Dict, Any
from app.core.utils.detection import check_email_suspicion, detect_scam_keywords
from app.core.ml.classifier import scam_classifier
from app.core.ai.gemini_client import gemini_client

async def calculate_risk_score(
    content: str, 
    email: str = None, 
    website: str = None,
    input_type: str = "text"
) -> Dict[str, Any]:
    
    reasons = []
    heuristic_score = 0
    
    # 1. Email Verification
    if email:
        email_score, email_reason = check_email_suspicion(email, website)
        if email_score > 0:
            heuristic_score += email_score
            reasons.append(email_reason)
            
    # 2. Keyword Detection
    keywords = detect_scam_keywords(content)
    if keywords:
        kw_score = min(len(keywords) * 15, 60)
        heuristic_score += kw_score
        reasons.append(f"Detected suspicious keywords: {', '.join(keywords)}")
        
    # 3. ML Model Score
    ml_prob = scam_classifier.predict_scam_probability(content)
    ml_score = ml_prob * 100
    
    if ml_score > 50:
        reasons.append(f"ML analysis indicates high scam similarity ({ml_score:.1f}%)")
        
    # 4. Final Integrated Score
    # Weight: 40% Heuristics, 60% ML
    final_score = (heuristic_score * 0.4) + (ml_score * 0.6)
    final_score = min(max(final_score, 0), 100)
    
    # 5. Certificate Detection Heuristic (Prevent False Positives on Certificates)
    content_lower = content.lower()
    certificate_keywords = ["certificate of completion", "this is to certify", "has successfully completed", "internship certificate"]
    if any(cert_kw in content_lower for cert_kw in certificate_keywords):
        final_score = max(final_score - 40, 0)  # Heavily reduce score for certificates
        reasons.append("Detected certificate format (looks like a valid completion record).")

    # 6. Risk Category
    category = "Low Risk"
    if final_score > 60:
        category = "High Risk"
    elif final_score > 30:
        category = "Medium Risk"
        
    # 7. Deep AI Analysis (Gemini)
    # We trigger this only if score is above a threshold or requested
    ai_analysis = await gemini_client.analyze_offer(content, input_type)
    
    return {
        "score": round(final_score, 2),
        "category": category,
        "reasons": reasons,
        "ai_analysis": ai_analysis,
        "ml_confidence": round(ml_score, 2)
    }
