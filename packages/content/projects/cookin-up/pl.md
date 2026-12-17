---
name: "Cookin’ Up"
category: "study"
order: 2
year: "2024–2025"
role: "Całość: frontend, API i wdrożenie"
tech:
  - ".NET 8"
  - "ASP.NET Core Web API"
  - "EF Core"
  - "MySQL"
  - "JWT"
  - "Azure Blob Storage"
  - "Azure Key Vault"
  - "React 18"
  - "Vite"
  - "Tailwind CSS"
  - "GitHub Actions"
summary:
  - "Aplikacja do organizowania kolacji w stylu „Ugotowanych”: lobby, terminy, zdjęcia dań i oceny."
links:
  code:
    - "https://github.com/trimplexx/cookin-up"
gallery:
  - src: "./screenshots/lobbies.webp"
    alt: "Lista lobby"
  - src: "./screenshots/lobby.webp"
    alt: "Terminy kolacji w lobby"
  - src: "./screenshots/players.webp"
    alt: "Uczestnicy lobby"
  - src: "./screenshots/blacklist.webp"
    alt: "Lista produktów, których uczestnik nie je"
  - src: "./screenshots/categories.webp"
    alt: "Kategorie ocen"
  - src: "./screenshots/day-edit.webp"
    alt: "Edycja dnia gotowania"
  - src: "./screenshots/rating.webp"
    alt: "Ocenianie dań"
  - src: "./screenshots/summary.webp"
    alt: "Podsumowanie lobby"
  - src: "./screenshots/login.webp"
    alt: "Logowanie"
  - src: "./screenshots/register.webp"
    alt: "Rejestracja"
---

## Co robi

- Gospodarz zakłada lobby, zaprasza znajomych i ustala terminy kolejnych kolacji.
- Każdy uczestnik dopisuje produkty, których nie je, żeby gospodarz wiedział, czego unikać.
- Po kolacji goście dodają zdjęcia dań i oceniają je w kategoriach, a lobby liczy ranking i pokazuje podsumowanie z komentarzami.

## Jak jest zbudowana

- **API:** ASP.NET Core Web API na .NET 8 z podziałem na kontrolery i serwisy, EF Core z MySQL (Pomelo), dokumentacja w Swaggerze.
- **Uwierzytelnianie:** JWT z odświeżaniem tokenów; sesje i unieważnione tokeny są zapisywane w bazie. Dostęp do lobby sprawdza własny filtr autoryzacji, więc dane widzą tylko uczestnicy.
- **Azure:** zdjęcia dań trafiają do Blob Storage, a konfigurację z sekretami aplikacja wczytuje z Key Vault.
- **Frontend:** React 18 z Vite, Tailwind CSS i Flowbite. Zdjęcie przycina się przed wysłaniem (react-easy-crop), a komunikacja z API idzie przez Axios.
- **Wdrożenie:** dwa workflow GitHub Actions na własnym runnerze budują frontend i API i restartują usługę systemd.
