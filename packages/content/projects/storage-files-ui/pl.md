---
name: "storage-files-ui"
category: "study"
order: 3
year: "2024–2025"
role: "Frontend aplikacji"
tech:
  - "React 18"
  - "Vite"
  - "React95"
  - "styled-components"
  - "Tailwind CSS"
  - "React Router"
  - "Axios"
summary:
  - "Menadżer plików, który wygląda i zachowuje się jak Windows 95."
links:
  code:
    - "https://github.com/trimplexx/storage-files-ui"
gallery:
  - src: "./screenshots/files.webp"
    alt: "Pliki na pulpicie w stylu Windows 95"
  - src: "./screenshots/context-menu.webp"
    alt: "Menu kontekstowe pliku"
  - src: "./screenshots/upload.webp"
    alt: "Okno wysyłania plików"
  - src: "./screenshots/options.webp"
    alt: "Menu konta"
  - src: "./screenshots/login.webp"
    alt: "Logowanie"
---

## Co robi

- Rejestracja, logowanie i edycja danych konta w oknach w stylu Windows 95.
- Wysyłanie do 5 plików naraz (do 5 MB każdy), pobieranie i usuwanie, także zbiorczo.
- Lista plików ze stronicowaniem, ikonami zależnymi od typu i menu kontekstowym pod prawym przyciskiem myszy.

## Jak jest zbudowany

- React 18 z Vite. Okna, przyciski i ikony pochodzą z biblioteki React95 (styled-components), a układ na różnych ekranach z Tailwind CSS.
- Komunikacja z API przez Axios z tokenem w nagłówku, stan sesji i listy plików w React Context.
- Routing w React Router z osobnymi ścieżkami dla logowania, rejestracji i widoku plików.
