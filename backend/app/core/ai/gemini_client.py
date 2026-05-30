from app.core.config import settings


class GeminiClient:
    def __init__(self):
        self.model = None
        self.client = None
        self.legacy_model = None

        if settings.GEMINI_API_KEY:
            try:
                from google import genai
                self.client = genai.Client(api_key=settings.GEMINI_API_KEY)
                self.model = "gemini-2.0-flash"
            except Exception:
                try:
                    import google.generativeai as genai_old
                    genai_old.configure(api_key=settings.GEMINI_API_KEY)
                    self.legacy_model = genai_old.GenerativeModel('gemini-1.5-flash')
                    self.model = "legacy"
                except Exception:
                    self.model = None

    async def analyze_offer(self, content: str, input_type: str) -> str:
        if not self.model:
            return self._heuristic_analysis(content)

        prompt = (
            f"Analyze the following {input_type} content for potential internship or job scams.\n\n"
            f"Content:\n{content[:3000]}\n\n"
            "Provide a concise assessment including:\n"
            "1. Risk Level (Low/Medium/High)\n"
            "2. Key Warning Signs found (if any)\n"
            "3. Professionalism Assessment\n"
            "4. Verdict and Recommendation"
        )
        try:
            if self.model == "legacy":
                response = await self.legacy_model.generate_content_async(prompt)
                return response.text
            else:
                response = self.client.models.generate_content(
                    model=self.model,
                    contents=prompt
                )
                return response.text
        except Exception:
            return self._heuristic_analysis(content)

    def _heuristic_analysis(self, content: str) -> str:
        content_lower = content.lower()
        warning_signs = []
        if any(w in content_lower for w in ["registration fee", "processing fee", "deposit", "pay before"]):
            warning_signs.append("Requests upfront payment — major red flag")
        if any(w in content_lower for w in ["whatsapp", "telegram"]):
            warning_signs.append("Hiring conducted on informal messaging apps")
        if any(w in content_lower for w in ["guaranteed", "no experience needed", "easy money"]):
            warning_signs.append("Uses unrealistic promises")
        if any(w in content_lower for w in ["immediate joining", "urgent hiring", "urgent requirement"]):
            warning_signs.append("Creates artificial urgency")
        if any(w in content_lower for w in ["work from home", "part time", "daily payout"]):
            warning_signs.append("Common scam job pattern detected")

        if not warning_signs:
            return (
                "No major red flags detected in the provided text. "
                "However, always verify the company independently before sharing personal information or paying any fees."
            )
        return (
            "⚠️ Warning signs detected:\n"
            + "\n".join(f"• {s}" for s in warning_signs)
            + "\n\nRecommendation: Exercise caution and verify this offer through official company channels before proceeding."
        )


gemini_client = GeminiClient()
