from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.db.session import get_db
from app.db.models import models
from pydantic import BaseModel
from datetime import datetime

router = APIRouter()


class ReportCreate(BaseModel):
    company_name: str
    company_website: Optional[str] = None
    report_type: str
    title: str
    description: str


@router.post("/")
def create_report(report: ReportCreate, db: Session = Depends(get_db)):
    # Find or create company — use get_or_create pattern to avoid unique constraint crash
    company = db.query(models.Company).filter(models.Company.name == report.company_name).first()
    if not company:
        # Check website uniqueness only if website provided
        if report.company_website:
            existing_by_site = db.query(models.Company).filter(
                models.Company.website == report.company_website
            ).first()
            if existing_by_site:
                company = existing_by_site
        if not company:
            company = models.Company(
                name=report.company_name,
                website=report.company_website
            )
            db.add(company)
            db.flush()  # get company.id without full commit

    new_report = models.ScamReport(
        company_id=company.id,
        report_type=report.report_type,
        title=report.title,
        description=report.description,
    )
    db.add(new_report)
    db.commit()
    db.refresh(new_report)
    db.refresh(company)

    return {
        "id": new_report.id,
        "company_name": company.name,
        "company_website": company.website,
        "report_type": new_report.report_type,
        "title": new_report.title,
        "description": new_report.description,
        "date": new_report.created_at,
    }


@router.get("/")
def list_reports(db: Session = Depends(get_db)):
    reports = db.query(models.ScamReport).order_by(models.ScamReport.created_at.desc()).all()
    return [
        {
            "id": r.id,
            "company_name": r.company.name if r.company else "Unknown",
            "company_website": r.company.website if r.company else None,
            "title": r.title,
            "description": r.description,
            "report_type": r.report_type,
            "date": r.created_at,
        }
        for r in reports
    ]
