# Underwriters Automation Backend

FastAPI backend scaffold for the Underwriters Automation workflow system.

## Local Run

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

API docs will be available at:

```text
http://127.0.0.1:8000/docs
```

## Current Scope

- Health check
- Dashboard summary API
- Task list and task status updates
- Reconciliation gap API
- Report summary APIs
- Settings seed APIs
- SQLAlchemy model definitions for the first backend sprint

The current API uses seeded sample data so the frontend can be connected before the real bots and PostgreSQL data are ready.

## Bot 1: System A

System A URL:

```text
https://apps.smartpolicyplatform.com/insurer/
```

Set these values in `.env` before running Bot 1:

```text
SYSTEM_A_USER_ID=...
SYSTEM_A_PASSWORD=...
SYSTEM_A_HEADLESS=true
SYSTEM_A_BROWSER_CHANNEL=chrome
```

Run:

```powershell
.\.venv\Scripts\python.exe -m app.cli bot1
```

The first implemented stage logs into System A. The authenticated risk-note table selectors still need to be captured after a real login so the parser can import live records.
