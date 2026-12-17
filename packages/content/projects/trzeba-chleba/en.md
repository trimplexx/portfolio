---
name: "Trzeba Chleba"
context: "Personal project, in production since October 2026"
category: "featured"
order: 1
year: "2024, 2026"
role: "Everything: design, back end, front end and deployment"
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
  - "An online shop and ordering system for a bakery, with a separate panel for wholesale customers. Invoices from the admin panel go straight to KSeF, the Polish national e-invoicing system."
  - "It started as my engineering thesis. In 2026 I rebuilt it substantially, and it has been in production since October."
links:
  site: "https://trzebachleba.pl"
screenshots:
  desktop: "./screenshots/desktop.webp"
  mobile: "./screenshots/mobile.webp"
gallery:
  - src: "./screenshots/products.webp"
    alt: "Products for the chosen pickup day"
  - src: "./screenshots/admin.webp"
    alt: "Daily dashboard in the admin panel"
  - src: "./screenshots/gastronomy.webp"
    alt: "Company dashboard in the wholesale panel"
---

## What it does

- **Shop:** products for the chosen pickup day, search that tolerates typos and Polish characters, daily promotions and discount codes. Ordering works without an account.
- **Bakery panel:** a daily dashboard of orders to prepare, products with separate visibility for the shop and wholesale, opening hours with special days, PDF and XML invoices.
- **Wholesale panel:** companies with invited employees, one-off orders and subscriptions for fixed weekdays with per-day exceptions.

## How it is built

- **API:** ASP.NET Core 9 in vertical modules (`Features/<Module>`). Every operation is a MediatR command or query, with FluentValidation in the pipeline. EF Core 9 on MySQL, migrations applied at startup.
- **Front end:** Next.js 16 with React Server Components. TanStack Query hooks are generated from OpenAPI with Orval, so the API contract is typed on both sides. Zustand keeps the cart and filters, next-intl handles translations.
- **Security:** JWT and a refresh token in HttpOnly cookies, TOTP for accounts with 2FA, CSRF protection and Cloudflare Turnstile on public forms. The API loads its secrets from Bitwarden Secrets Manager at startup.
- **Infrastructure:** Docker Compose behind Nginx with rate limiting, Redis for caching and rate limits, product photos in Azure Blob Storage. GitHub Actions with a runner on the VPS deploys staging and production.
- **Tests:** xUnit integration tests against a real MySQL, Vitest for the front end, and Playwright with axe-core for end-to-end and accessibility tests (WCAG 2.2 AA).
