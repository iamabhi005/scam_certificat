import fitz  # PyMuPDF
from app.core.ocr.ocr_engine import ocr_engine

def extract_text_from_pdf(pdf_content: bytes) -> str:
    try:
        doc = fitz.open(stream=pdf_content, filetype="pdf")
        text = ""
        for page in doc:
            text += page.get_text()
            
        if not text.strip():
            # Fallback to OCR for scanned PDFs
            ocr_text = ""
            for page in doc:
                pix = page.get_pixmap()
                img_bytes = pix.tobytes("png")
                extracted = ocr_engine.extract_text(img_bytes)
                if not extracted.startswith("Error") and extracted != "No text could be extracted from the image.":
                    ocr_text += extracted + "\n"
            
            if ocr_text.strip():
                return ocr_text

        return text
    except Exception as e:
        return f"Error extracting text from PDF: {str(e)}"
