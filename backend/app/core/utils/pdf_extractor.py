import fitz  # PyMuPDF

def extract_text_from_pdf(pdf_content: bytes) -> str:
    try:
        doc = fitz.open(stream=pdf_content, filetype="pdf")
        text = ""
        for page in doc:
            text += page.get_text()
        return text
    except Exception as e:
        return f"Error extracting text from PDF: {str(e)}"
