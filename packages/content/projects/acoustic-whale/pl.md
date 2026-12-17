---
name: "Acoustic Whale"
context: "Projekt zespołowy na studiach"
category: "study"
order: 5
year: "2023–2024"
team: "5 osób"
role: "Korektor i efekty dźwięku, skróty klawiszowe, biblioteka utworów i dopracowanie interfejsu"
tech:
  - "C#"
  - "WPF"
  - "NAudio"
  - "SoundTouch"
  - "TagLibSharp"
summary:
  - "Odtwarzacz audio z korektorem i efektami, robiony w grupie."
links:
  code:
    - "https://github.com/trimplexx/Acoustic-Whale"
gallery:
  - src: "./screenshots/banner.webp"
    alt: "Logo aplikacji"
  - src: "./screenshots/player.webp"
    alt: "Główne okno odtwarzacza z playlistą"
  - src: "./screenshots/settings.webp"
    alt: "Ustawienia korektora i efektów"
---

## Co robi

- Odtwarza MP3, WAV, WMA, MP4 i FLAC z playlisty i biblioteki sortowanej po tytule, wykonawcy, albumie i długości.
- Ma tryb losowy, powtarzanie, płynne przejścia między utworami oraz przełączanie mono i stereo.
- Brzmienie zmienia ośmiopasmowy korektor i efekty: przester, chorus, echo i tryb nightcore.

## Jak jest zbudowany

- Interfejs w WPF, odtwarzanie i łańcuch efektów na NAudio, zmiana tempa i wysokości dźwięku przez SoundTouch.
- Metadane i okładki odczytuje z plików TagLibSharp.
