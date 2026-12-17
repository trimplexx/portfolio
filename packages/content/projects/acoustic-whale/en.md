---
name: "Acoustic Whale"
context: "University team project"
category: "study"
order: 5
year: "2023–2024"
team: "5 people"
role: "Equalizer and audio effects, keyboard shortcuts, the music library and interface polish"
tech:
  - "C#"
  - "WPF"
  - "NAudio"
  - "SoundTouch"
  - "TagLibSharp"
summary:
  - "An audio player with an equalizer and effects, built as a team."
links:
  code:
    - "https://github.com/trimplexx/Acoustic-Whale"
gallery:
  - src: "./screenshots/banner.webp"
    alt: "App logo"
  - src: "./screenshots/player.webp"
    alt: "Main player window with the playlist"
  - src: "./screenshots/settings.webp"
    alt: "Equalizer and effect settings"
---

## What it does

- Plays MP3, WAV, WMA, MP4 and FLAC from a playlist and a library sortable by title, artist, album and length.
- Shuffle, repeat, smooth fades between tracks and mono or stereo output.
- An eight-band equalizer and effects shape the sound: distortion, chorus, delay and a nightcore mode.

## How it is built

- A WPF interface, with playback and the effect chain on NAudio and tempo and pitch changes through SoundTouch.
- TagLibSharp reads metadata and album art from the files.
