---
name: "Cookin’ Up"
category: "study"
order: 2
year: "2024–2025"
role: "Everything: front end, API and deployment"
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
  - "An app for organising dinner parties in the style of “Come Dine with Me”: lobbies, dates, dish photos and ratings."
links:
  code:
    - "https://github.com/trimplexx/cookin-up"
gallery:
  - src: "./screenshots/lobbies.webp"
    alt: "Lobby list"
  - src: "./screenshots/lobby.webp"
    alt: "Dinner dates in a lobby"
  - src: "./screenshots/players.webp"
    alt: "Lobby members"
  - src: "./screenshots/blacklist.webp"
    alt: "Foods a member avoids"
  - src: "./screenshots/categories.webp"
    alt: "Rating categories"
  - src: "./screenshots/day-edit.webp"
    alt: "Editing a cooking day"
  - src: "./screenshots/rating.webp"
    alt: "Rating the dishes"
  - src: "./screenshots/summary.webp"
    alt: "Lobby summary"
  - src: "./screenshots/login.webp"
    alt: "Sign-in"
  - src: "./screenshots/register.webp"
    alt: "Registration"
---

## What it does

- The host creates a lobby, invites friends and schedules the dinners.
- Every member lists the foods they avoid, so the host knows what to leave out.
- After each dinner, guests upload dish photos and rate them in categories; the lobby computes a ranking and shows a summary with comments.

## How it is built

- **API:** an ASP.NET Core Web API on .NET 8 split into controllers and services, EF Core on MySQL (Pomelo), documented with Swagger.
- **Authentication:** JWT with token refresh; sessions and revoked tokens are stored in the database. A custom authorization filter checks lobby membership, so only members see a lobby's data.
- **Azure:** dish photos go to Blob Storage, and configuration secrets are loaded from Key Vault.
- **Front end:** React 18 with Vite, Tailwind CSS and Flowbite. Photos are cropped before upload (react-easy-crop), and API calls go through Axios.
- **Deployment:** two GitHub Actions workflows on a self-hosted runner build the front end and the API and restart the systemd service.
