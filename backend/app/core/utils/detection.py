import re
import httpx
from typing import List, Tuple

FREE_EMAIL_PROVIDERS = {
    "gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "icloud.com", 
    "rediffmail.com", "protonmail.com", "zoho.com"
}

SCAM_KEYWORDS = [
    "registration fee", "processing fee", "security deposit", 
    "guaranteed placement", "pay before joining", "training fee",
    "laptop fee", "software fee", "document verification fee",
    "refundable deposit", "direct selection", "interview over whatsapp",
    "telegram job", "part time salary 5000", "daily payout"
]

def check_email_suspicion(email: str, company_website: str = None) -> Tuple[int, str]:
    """Returns (suspicion_score, reason)"""
    domain = email.split("@")[-1].lower()
    
    if domain in FREE_EMAIL_PROVIDERS:
        return 25, f"Uses a free email provider ({domain}), which is uncommon for most corporate HRs (though valid for some startups)."
    
    if company_website:
        # Extract domain from website
        site_domain = re.sub(r'https?://(www\.)?', '', company_website).split('/')[0].lower()
        if site_domain and domain != site_domain:
            return 60, f"Email domain ({domain}) does not match the company website domain ({site_domain})."
            
    return 0, ""

def detect_scam_keywords(text: str) -> List[str]:
    found = []
    text_lower = text.lower()
    for keyword in SCAM_KEYWORDS:
        if keyword in text_lower:
            found.append(keyword)
    return found

async def is_valid_url(url: str) -> bool:
    if not url.startswith(('http://', 'https://')):
        url = 'https://' + url
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(url, timeout=5.0)
            return response.status_code < 400
    except:
        return False
