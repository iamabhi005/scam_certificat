from fastapi import APIRouter, File, UploadFile, Form, HTTPException
from typing import Optional
from app.core.ai.gemini_client import gemini_client
from app.core.utils.pdf_extractor import extract_text_from_pdf
from app.core.ocr.ocr_engine import ocr_engine

router = APIRouter()

SYSTEM_PROMPT = (
    "You are ScamGuard AI — an expert assistant specialising in internship scams, "
    "fake job offers, and recruitment fraud. Your role is to help students and job "
    "seekers identify red flags, verify offers, and stay safe.\n\n"
    "Rules:\n"
    "1. ONLY answer questions related to scam detection, internship safety, job "
    "fraud, recruitment red flags, and career safety tips.\n"
    "2. If a user asks something unrelated (e.g. cooking, maths, movies), politely "
    "decline and redirect them to ask about scam/internship safety.\n"
    "3. Keep responses concise, actionable, and friendly.\n"
    "4. Use bullet points and clear formatting when listing warning signs.\n"
    "5. Always encourage users to verify offers through official company channels."
)

def _heuristic_chat(message: str) -> str:
    """Keyword-based fallback when Gemini is unavailable."""
    msg = message.lower()

    if any(w in msg for w in ["fee", "pay", "payment", "deposit", "registration fee"]):
        return (
            "🚨 **Major Red Flag!** Legitimate companies and internships NEVER ask "
            "candidates to pay registration fees, deposits, or processing charges.\n\n"
            "• If you're being asked to pay before joining — it's almost certainly a scam.\n"
            "• Verify the company on LinkedIn, Glassdoor, or their official website.\n"
            "• Report such offers to your college placement cell."
        )

    if any(w in msg for w in ["whatsapp", "telegram", "instagram"]):
        return (
            "⚠️ **Be Cautious!** Professional companies rarely conduct hiring "
            "exclusively through WhatsApp, Telegram, or Instagram DMs.\n\n"
            "• Legitimate recruiters use official email domains (e.g. @company.com).\n"
            "• If the entire process happens on a messaging app — that's a red flag.\n"
            "• Ask for an official offer letter on company letterhead."
        )

    if any(w in msg for w in ["verify", "check", "legitimate", "real", "fake"]):
        return (
            "✅ **How to Verify an Offer:**\n\n"
            "1. Check the company's official website and careers page\n"
            "2. Look up the recruiter on LinkedIn — do they actually work there?\n"
            "3. Search for reviews on Glassdoor, AmbitionBox, or Indeed\n"
            "4. Call the company's HR department on the number listed on their website\n"
            "5. Use ScamGuard's scan tool to analyse the offer letter or message"
        )

    if any(w in msg for w in ["safe", "tip", "advice", "protect", "how to"]):
        return (
            "🛡️ **Internship Safety Tips:**\n\n"
            "• Never pay any fee for an internship or job opportunity\n"
            "• Don't share sensitive documents (Aadhaar, PAN, bank details) upfront\n"
            "• Research the company thoroughly before accepting\n"
            "• Be wary of offers that promise unrealistic salaries or 'guaranteed' selection\n"
            "• Trust your instincts — if it feels too good to be true, it probably is"
        )

    return (
        "👋 I'm ScamGuard AI! I can help you with:\n\n"
        "• **Identifying fake internship offers**\n"
        "• **Spotting recruitment red flags**\n"
        "• **Verifying company legitimacy**\n"
        "• **Understanding common scam patterns**\n\n"
        "Try asking me something like:\n"
        "- \"Is it safe to pay a registration fee for an internship?\"\n"
        "- \"How can I verify if a job offer is real?\"\n"
        "- \"What are common signs of a fake job posting?\""
    )

@router.post("/")
async def chat(
    message: Optional[str] = Form(None),
    file: Optional[UploadFile] = File(None)
):
    msg_text = message.strip() if message else ""
    file_content = ""

    if file:
        file_bytes = await file.read()
        if file.filename.lower().endswith(".pdf"):
            file_content = extract_text_from_pdf(file_bytes)
        elif file.filename.lower().endswith((".png", ".jpg", ".jpeg")):
            file_content = ocr_engine.extract_text(file_bytes)
        else:
            raise HTTPException(status_code=400, detail="Unsupported file type. Please upload PDF, PNG, or JPG.")
        
        if not file_content or file_content.startswith("Error"):
             raise HTTPException(status_code=422, detail="Could not extract text from the file.")

    if not msg_text and not file_content:
        return {"reply": "Please type a message or upload a file to get started!"}

    # Try Gemini first
    if gemini_client.model:
        prompt = f"{SYSTEM_PROMPT}\n\n"
        if file_content:
            prompt += f"Analyzed File Content:\n{file_content}\n\n"
        if msg_text:
            prompt += f"User question: {msg_text}"
        else:
            prompt += "User asks: Is this file fake or suspicious?"
            
        try:
            if gemini_client.model == "legacy":
                response = await gemini_client.legacy_model.generate_content_async(prompt)
                return {"reply": response.text}
            else:
                response = gemini_client.client.models.generate_content(
                    model=gemini_client.model,
                    contents=prompt,
                )
                return {"reply": response.text}
        except Exception:
            pass

    # Fallback uses msg_text
    return {"reply": _heuristic_chat(msg_text)}
