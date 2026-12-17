---
name: "monogame-lab"
context: "Laboratorium grafiki ruchomej na studiach"
category: "study"
order: 7
year: "2024"
role: "Wszystkie cztery programy"
tech:
  - "C#"
  - ".NET 6"
  - "MonoGame 3.8"
summary:
  - "Cztery małe programy 2D i 3D, od Ponga po ramię robota."
links:
  code:
    - "https://github.com/trimplexx/monogame-lab"
gallery:
  - src: "./screenshots/board.webp"
    alt: "Plansza z teksturami"
  - src: "./screenshots/pong.webp"
    alt: "Gra w stylu Ponga"
  - src: "./screenshots/solar-system.webp"
    alt: "Układ Słoneczny z sześciennych planet"
  - src: "./screenshots/robot-arm.webp"
    alt: "Ramię robota w 3D"
---

## Co robi

- Plansza 11 × 11, na której układa się tekstury z palety; ponowne kliknięcie obraca kafel o 90°.
- Gra w stylu Ponga.
- Układ Słoneczny z sześciennych planet krążących po orbitach.
- Trójczłonowe ramię robota w 3D sterowane klawiaturą.

## Jak jest zbudowany

- .NET 6 i MonoGame 3.8 (DesktopGL), każdy program to osobny projekt z pętlą `Update` i `Draw`.
- Programy 2D rysują sprite'y przez `SpriteBatch`, a Pong wykrywa kolizje prostokątów.
- Sceny 3D budują sześciany z własnego bufora wierzchołków i rysują je przez `BasicEffect` z kamerą perspektywiczną.
- Ruch planet i członów ramienia to złożenie macierzy obrotu, skali i przesunięcia, w którym każdy człon dziedziczy transformację poprzedniego.
