from app.core.ocr.ocr_engine import ocr_engine
with open("test.png", "rb") as f:
    text = ocr_engine.extract_text(f.read())
print("Extracted Text:", text)
