class OCREngine:
    def __init__(self):
        self._reader = None  # Lazy-loaded on first use

    @property
    def reader(self):
        if self._reader is None:
            import easyocr
            self._reader = easyocr.Reader(['en'], gpu=False)
        return self._reader

    def extract_text(self, image_content: bytes) -> str:
        try:
            import numpy as np
            import cv2
            nparr = np.frombuffer(image_content, np.uint8)
            img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
            results = self.reader.readtext(img)
            text = " ".join([res[1] for res in results])
            return text if text else "No text could be extracted from the image."
        except Exception as e:
            return f"Error extracting text from image: {str(e)}"


ocr_engine = OCREngine()
