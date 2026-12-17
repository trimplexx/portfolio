---
name: "Trzeba Chleba"
context: "Projekt własny, w produkcji od października 2026"
category: "featured"
order: 1
year: "2024, 2026"
role: "Całość: projekt, backend, frontend i wdrożenie"
tech:
  - "ASP.NET Core 9"
  - "MediatR (CQRS)"
  - "FluentValidation"
  - "EF Core 9"
  - "MySQL 8"
  - "Redis"
  - "Next.js 16"
  - "React 19"
  - "TypeScript"
  - "Tailwind CSS 4"
  - "TanStack Query"
  - "Zustand"
  - "Docker Compose"
  - "Nginx"
  - "GitHub Actions"
summary:
  - "Sklep internetowy i system zamówień dla piekarni, z osobnym panelem dla klientów hurtowych. Faktury z panelu admina trafiają prosto do KSeF."
  - "Zaczęło się jako moja praca inżynierska. W 2026 roku mocno go przebudowałem i od października działa w produkcji."
links:
  site: "https://trzebachleba.pl"
screenshots:
  desktop: "./screenshots/desktop.webp"
  mobile: "./screenshots/mobile.webp"
gallery:
  - src: "./screenshots/products.webp"
    alt: "Oferta na wybrany dzień odbioru"
  - src: "./screenshots/admin.webp"
    alt: "Pulpit dnia w panelu administratora"
  - src: "./screenshots/gastronomy.webp"
    alt: "Pulpit firmy w panelu gastronomii"
---

## Co robi

- **Sklep:** oferta na wybrany dzień odbioru, wyszukiwarka odporna na literówki i polskie znaki, promocje dzienne i kody rabatowe. Zamówienie można złożyć bez konta.
- **Panel piekarni:** pulpit dnia z listą do realizacji, produkty z osobną widocznością dla sklepu i gastronomii, godziny otwarcia z dniami specjalnymi, faktury PDF i XML.
- **Panel gastronomii:** firmy z zapraszanymi pracownikami, zamówienia jednorazowe i subskrypcje na stałe dni tygodnia z wyjątkami na pojedyncze dni.

## Jak jest zbudowany

- **API:** ASP.NET Core 9 w pionowych modułach (`Features/<Moduł>`). Każda operacja to komenda albo zapytanie w MediatR, a walidacja FluentValidation działa w potoku. EF Core 9 z MySQL, migracje uruchamiane przy starcie.
- **Frontend:** Next.js 16 z React Server Components. Hooki TanStack Query są generowane z OpenAPI przez Orval, więc kontrakt API ma typy po obu stronach. Koszyk i filtry trzyma Zustand, tłumaczenia next-intl.
- **Bezpieczeństwo:** JWT i refresh token w ciasteczkach HttpOnly, TOTP dla kont z 2FA, ochrona CSRF, Cloudflare Turnstile na publicznych formularzach. Sekrety API pobiera przy starcie z Bitwarden Secrets Manager.
- **Infrastruktura:** Docker Compose za Nginx z limitem zapytań, Redis do cache i rate limitingu, zdjęcia produktów w Azure Blob Storage. GitHub Actions z runnerem na VPS wdraża staging i produkcję.
- **Testy:** testy integracyjne xUnit na prawdziwym MySQL, Vitest dla frontendu i Playwright z axe-core do testów e2e i dostępności (WCAG 2.2 AA).
