---
name: "hour-reporter"
category: "study"
order: 4
year: "2024–2025"
role: "Całość: backend, frontend i wdrożenie"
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
  - "Ewidencja czasu pracy i nauki z raportami."
links:
  code:
    - "https://github.com/trimplexx/hour-reporter"
gallery:
  - src: "./screenshots/calendar.webp"
    alt: "Kalendarz tygodniowy z pracą i zajęciami"
  - src: "./screenshots/schedule.webp"
    alt: "Dodawanie zajęć"
  - src: "./screenshots/summary.webp"
    alt: "Raport miesięczny ze stawką godzinową"
  - src: "./screenshots/login.webp"
    alt: "Logowanie"
---

## Co robi

- Czas pracy zapisuje się stoperem (start i stop jednym kliknięciem) albo ręcznie; nakładające się wpisy są odrzucane.
- Plan zajęć można dodać na jeden dzień albo cyklicznie, z prowadzącym, salą, typem zajęć i tygodniem parzystym lub nieparzystym.
- Raport miesięczny zaznacza weekendy i polskie święta, liczy zarobek z podanej stawki i eksportuje się do PDF i Excela.

## Jak jest zbudowany

- **Backend:** Flask z modułami do logowania, tras i raportów. SQLAlchemy 2 z migracjami Alembic (Flask-Migrate), baza MySQL przez PyMySQL.
- **Logowanie:** Flask-Login, hasła hashowane bcrypt.
- **Raporty:** święta z biblioteki holidays, PDF generowany przez ReportLab, plik Excel przez openpyxl.
- **Frontend:** szablony Jinja z Bootstrap 5 i Sass, kalendarz FullCalendar i formularze w modułach ES.
- **Wdrożenie:** GitHub Actions na własnym runnerze aktualizuje kod i restartuje usługę systemd z gunicornem.
