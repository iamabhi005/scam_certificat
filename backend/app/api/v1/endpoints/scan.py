from fastapi import APIRouter, UploadFile, File, Form, Depends, HTTPException
from typing import Optional
from sqlalchemy.orm import Session
from app.core.utils.scoring import calculate_risk_score
from app.core.utils.pdf_extractor import extract_text_from_pdf
from app.core.ocr.ocr_engine import ocr_engine
from app.db.session import get_db
from app.db.models import models
import json

router = APIRouter()


async def _save_analysis(db: Session, input_type: str, content: str, result: dict):
    """Persist scan result to AnalysisHistory (best-effort, never crash the scan)."""
    try:
        record = models.AnalysisHistory(
            input_type=input_type,
            input_content=content[:500],
            risk_score=result.get("score", 0),
            analysis_result=json.dumps({
                "category": result.get("category"),
                "reasons": result.get("reasons", []),
            })
        )
        db.add(record)
        db.commit()
    except Exception:
        db.rollback()


@router.post("/text")
async def scan_text(
    content: str = Form(...),
    email: Optional[str] = Form(None),
    website: Optional[str] = Form(None),
    db: Session = Depends(get_db)
):
    if not content.strip():
        raise HTTPException(status_code=400, detail="Content cannot be empty")
    result = await calculate_risk_score(content, email, website, "text")
    await _save_analysis(db, "text", content, result)
    return result


@router.post("/file")
async def scan_file(
    file: UploadFile = File(...),
    email: Optional[str] = Form(None),
    website: Optional[str] = Form(None),
    db: Session = Depends(get_db)
):
    content = ""
    file_type = "document"

    file_bytes = await file.read()

    if file.filename.endswith(".pdf"):
        content = extract_text_from_pdf(file_bytes)
        file_type = "pdf"
    elif file.filename.lower().endswith((".png", ".jpg", ".jpeg")):
        content = ocr_engine.extract_text(file_bytes)
        file_type = "screenshot"
    else:
        raise HTTPException(status_code=400, detail="Unsupported file type. Please upload PDF, PNG, or JPG.")

    if not content or content.startswith("Error"):
        raise HTTPException(status_code=422, detail=f"Could not extract text from file: {content}")

    result = await calculate_risk_score(content, email, website, file_type)
    await _save_analysis(db, file_type, content, result)
    return {**result, "extracted_text": content[:500] + "..." if len(content) > 500 else content}


@router.post("/url")
async def scan_url(
    url: str = Form(...),
    db: Session = Depends(get_db)
):
    if not url.strip():
        raise HTTPException(status_code=400, detail="URL cannot be empty")
    if not url.startswith(('http://', 'https://')):
        url = 'https://' + url
    result = await calculate_risk_score(f"Company website URL to verify: {url}", None, url, "url")
    await _save_analysis(db, "url", url, result)
    return result
