---
name: "monogame-lab"
context: "University motion graphics lab"
category: "study"
order: 7
year: "2024"
role: "All four programs"
tech:
  - "C#"
  - ".NET 6"
  - "MonoGame 3.8"
summary:
  - "Four small 2D and 3D programs, from Pong to a robot arm."
links:
  code:
    - "https://github.com/trimplexx/monogame-lab"
gallery:
  - src: "./screenshots/board.webp"
    alt: "Texture board"
  - src: "./screenshots/pong.webp"
    alt: "A Pong-style game"
  - src: "./screenshots/solar-system.webp"
    alt: "A solar system of cube planets"
  - src: "./screenshots/robot-arm.webp"
    alt: "A 3D robot arm"
---

## What it does

- An 11 × 11 board where textures from a palette are placed; clicking a tile again rotates it by 90°.
- A Pong-style game.
- A solar system of cube planets moving along orbits.
- A three-part 3D robot arm controlled with the keyboard.

## How it is built

- .NET 6 and MonoGame 3.8 (DesktopGL); each program is a separate project with an `Update` and `Draw` loop.
- The 2D programs draw sprites with `SpriteBatch`, and Pong detects rectangle collisions.
- The 3D scenes build cubes from a custom vertex buffer and draw them with `BasicEffect` and a perspective camera.
- Planets and arm segments move by composing rotation, scale and translation matrices, with each segment inheriting the previous one's transform.
