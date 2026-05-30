# ScamGuard: Fake Internship & Scam Detector

ScamGuard is a full-stack web application designed to help students and job seekers identify fraudulent job offers, scam HR messages, and fake internship schemes.

## Features

- **Multi-Input Scan Tool**: Analyze PDF offer letters, text descriptions, HR emails, and company websites.
- **AI-Powered Analysis**: Integrated with Google Gemini for deep qualitative assessment of suspicious offers.
- **Machine Learning**: Uses a Scikit-learn Logistic Regression model (TF-IDF) to classify job descriptions based on verified scam patterns.
- **OCR Integration**: EasyOCR extracts text from WhatsApp, Telegram, or LinkedIn activity screenshots.
- **Community Reporting**: A portal for users to report verified scams and search a community-driven database.
- **Security Dashboard**: Track your scan history and view global scam trends.
- **Modern UI**: Polished Next.js frontend with Light/Dark mode support and responsive design.

## Tech Stack

- **Frontend**: Next.js 14, Tailwind CSS, Lucide React, Recharts, Framer Motion.
- **Backend**: FastAPI, SQLAlchemy, PostgreSQL (SQLite for local dev), Pydantic.
- **ML/AI**: Scikit-Learn, EasyOCR, PyMuPDF, Google Gemini API.

## Setup Instructions

### Prerequisites
- Python 3.9+
- Node.js 18+
- Gemini API Key (get it from [Google AI Studio](https://aistudio.google.com/))

### Backend Setup
1. Navigate to `backend` folder.
2. Create a virtual environment: `python -m venv venv`.
3. Activate it: `source venv/bin/activate` (Mac/Linux) or `venv\Scripts\activate` (Windows).
4. Install dependencies: `pip install -r requirements.txt`.
5. Create a `.env` file from the settings in `app/core/config.py`.
6. Run the server: `uvicorn app.main:app --reload`.

### Frontend Setup
1. Navigate to `frontend` folder.
2. Install dependencies: `npm install`.
3. Run the development server: `npm run dev`.

### OCR Requirements
On MacOS, you may need to install `opencv` dependencies if not already present. EasyOCR will automatically download models on first run.

## Project Structure
```
inten_scaner/
├── backend/            # FastAPI Project
│   ├── app/
│   │   ├── api/        # API Endpoints
│   │   ├── core/       # ML, OCR, AI, Utils
│   │   ├── db/         # Models, Session
│   │   └── schemas/    # Pydantic Types
│   └── requirements.txt
└── frontend/           # Next.js Project
    ├── src/
    │   ├── app/        # Pages
    │   ├── components/ # UI Components
    │   └── context/    # Theme/Auth Context
    └── tailwind.config.ts
```
