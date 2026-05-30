from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.db.session import get_db
from app.db.models import models

router = APIRouter()


@router.get("/")
def get_stats(db: Session = Depends(get_db)):
    total_scans = db.query(models.AnalysisHistory).count()
    total_reports = db.query(models.ScamReport).count()

    high_risk = db.query(models.AnalysisHistory).filter(models.AnalysisHistory.risk_score > 60).count()
    medium_risk = db.query(models.AnalysisHistory).filter(
        models.AnalysisHistory.risk_score > 30,
        models.AnalysisHistory.risk_score <= 60
    ).count()
    low_risk = db.query(models.AnalysisHistory).filter(models.AnalysisHistory.risk_score <= 30).count()

    return {
        "total_scans": total_scans,
        "total_reports": total_reports,
        "scams_found": high_risk + medium_risk,
        "genuine_found": low_risk,
        "risk_breakdown": {
            "high": high_risk,
            "medium": medium_risk,
            "low": low_risk,
        },
    }


@router.get("/history")
def get_history(limit: int = 20, db: Session = Depends(get_db)):
    """Return recent scan history for the dashboard."""
    records = (
        db.query(models.AnalysisHistory)
        .order_by(models.AnalysisHistory.created_at.desc())
        .limit(limit)
        .all()
    )
    return [
        {
            "id": r.id,
            "input_type": r.input_type,
            "risk_score": r.risk_score,
            "created_at": r.created_at,
        }
        for r in records
    ]
