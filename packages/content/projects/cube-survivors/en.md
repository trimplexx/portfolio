---
name: "Cube Survivors"
context: "University team project"
category: "study"
order: 6
year: "2023–2024"
team: "5 people"
role: "Enemy behaviour: spawning, movement and attacks"
tech:
  - "Unity"
  - "C#"
summary:
  - "A roguelike game, built as a team."
links:
  code:
    - "https://github.com/trimplexx/Cube-Survivors"
gallery:
  - src: "./screenshots/menu.webp"
    alt: "Main menu"
  - src: "./screenshots/pause.webp"
    alt: "Pause menu"
  - src: "./screenshots/map.webp"
    alt: "Gameplay on the map"
  - src: "./screenshots/map-2.webp"
    alt: "The map with enemies"
  - src: "./screenshots/projectiles.webp"
    alt: "Two kinds of projectiles"
  - src: "./screenshots/fire-ice.webp"
    alt: "Fire and ice projectiles"
  - src: "./screenshots/upgrades.webp"
    alt: "Power upgrade panel"
  - src: "./screenshots/bonus-attack.webp"
    alt: "Bonus attack"
  - src: "./screenshots/health.webp"
    alt: "Health bar"
  - src: "./screenshots/champion.webp"
    alt: "Second character"
---

## What it does

- The character shoots automatically in the direction it faces, while the player steers (WASD) and dodges waves of enemies.
- Defeated enemies give points, spent on upgrading special powers such as fire and ice projectiles.

## How it is built

- Unity and C#, with models and textures from the Cube World Kit by Quaternius.
- Enemies spawn in waves at fixed intervals, move towards the player with random sprints and jumps, and their attacks have a limited range.
