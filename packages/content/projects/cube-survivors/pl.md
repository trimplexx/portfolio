---
name: "Cube Survivors"
context: "Projekt zespołowy na studiach"
category: "study"
order: 6
year: "2023–2024"
team: "5 osób"
role: "Zachowanie przeciwników: pojawianie się, ruch i ataki"
tech:
  - "Unity"
  - "C#"
summary:
  - "Gra roguelike, robiona w grupie."
links:
  code:
    - "https://github.com/trimplexx/Cube-Survivors"
gallery:
  - src: "./screenshots/menu.webp"
    alt: "Menu główne"
  - src: "./screenshots/pause.webp"
    alt: "Menu pauzy"
  - src: "./screenshots/map.webp"
    alt: "Rozgrywka na mapie"
  - src: "./screenshots/map-2.webp"
    alt: "Mapa z przeciwnikami"
  - src: "./screenshots/projectiles.webp"
    alt: "Dwa rodzaje pocisków"
  - src: "./screenshots/fire-ice.webp"
    alt: "Pociski ognia i lodu"
  - src: "./screenshots/upgrades.webp"
    alt: "Panel ulepszania mocy"
  - src: "./screenshots/bonus-attack.webp"
    alt: "Atak dodatkowy"
  - src: "./screenshots/health.webp"
    alt: "Pasek zdrowia"
  - src: "./screenshots/champion.webp"
    alt: "Druga postać"
---

## Co robi

- Postać strzela automatycznie w kierunku, w którym patrzy, a gracz steruje ruchem (WSAD) i unika kolejnych fal przeciwników.
- Za pokonanych wrogów są punkty, które wydaje się na ulepszanie mocy specjalnych, np. pocisków ognia i lodu.

## Jak jest zbudowana

- Unity i C#, modele i tekstury z pakietu Cube World Kit od Quaternius.
- Przeciwnicy pojawiają się falami w stałych odstępach, idą w stronę gracza z losowymi zrywami i skokami, a ich ataki mają ograniczony zasięg.
