---
name: "hour-reporter"
category: "study"
order: 4
year: "2024–2025"
role: "Everything: back end, front end and deployment"
tech:
  - "Python"
  - "Flask"
  - "SQLAlchemy"
  - "Alembic"
  - "MySQL"
  - "ReportLab"
  - "openpyxl"
  - "Bootstrap 5"
  - "FullCalendar"
  - "GitHub Actions"
summary:
  - "Tracking of work and study time, with reports."
links:
  code:
    - "https://github.com/trimplexx/hour-reporter"
gallery:
  - src: "./screenshots/calendar.webp"
    alt: "Weekly calendar with work and classes"
  - src: "./screenshots/schedule.webp"
    alt: "Adding classes"
  - src: "./screenshots/summary.webp"
    alt: "Monthly report with an hourly rate"
  - src: "./screenshots/login.webp"
    alt: "Sign-in"
---

## What it does

- Work time is logged with a timer (start and stop in one click) or entered by hand; overlapping entries are rejected.
- Classes can be added for a single day or as a series, with the instructor, room, class type and odd or even week.
- The monthly report marks weekends and Polish public holidays, calculates earnings from an hourly rate and exports to PDF and Excel.

## How it is built

- **Back end:** Flask with separate modules for auth, routes and reports. SQLAlchemy 2 with Alembic migrations (Flask-Migrate), MySQL through PyMySQL.
- **Auth:** Flask-Login, passwords hashed with bcrypt.
- **Reports:** holidays from the holidays library, PDF rendered with ReportLab, Excel files with openpyxl.
- **Front end:** Jinja templates with Bootstrap 5 and Sass, a FullCalendar calendar and forms in ES modules.
- **Deployment:** GitHub Actions on a self-hosted runner pulls the code and restarts the systemd service running gunicorn.
