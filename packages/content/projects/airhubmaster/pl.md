---
name: "AirHubMaster"
context: "Projekt zespołowy na studiach"
category: "study"
order: 8
year: "2023"
team: "6 osób"
role: "Widoki aplikacji: flota, personel, sklep, przyloty i odloty"
tech:
  - "Java 11"
  - "Android"
  - "Material Design"
  - "OkHttp"
  - "Gson"
summary:
  - "Mobilna gra o zarządzaniu lotniskiem, robiona w grupie."
links:
  code:
    - "https://github.com/trimplexx/AirHubMaster"
---

## Co robi

- Gracz zarządza własnym lotniskiem: kupuje samoloty, zatrudnia personel z kwalifikacjami i obsługuje przyloty i odloty.

## Jak jest zbudowana

- Java 11 i Android z komponentami Material Design, interfejs oparty na fragmentach.
- Dane gry pochodzą z osobnego REST API; aplikacja łączy się z nim przez OkHttp i mapuje odpowiedzi na obiekty przez Gson.
