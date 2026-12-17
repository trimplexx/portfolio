---
name: "Web Signature"
context: "Projekt zespołowy na studiach"
category: "study"
order: 1
year: "2023–2024"
team: "5 osób"
role: "Rejestracja i logowanie, edycja konta oraz szyfrowanie AES i generowanie kluczy RSA, we frontendzie i w API"
tech:
  - "React"
  - "ASP.NET Core"
  - "SQL Server"
  - "JWT"
  - "RSA"
  - "AES"
  - "Tailwind CSS"
summary:
  - "Projekt zespołowy: aplikacja do składania podpisów cyfrowych pod dokumentami i sprawdzania, czy nikt ich potem nie zmienił."
links:
  code:
    - "https://github.com/trimplexx/web-signature-ui"
    - "https://github.com/trimplexx/web-signature-web-api"
gallery:
  - src: "./screenshots/home.webp"
    alt: "Strona główna"
  - src: "./screenshots/login.webp"
    alt: "Logowanie"
  - src: "./screenshots/register.webp"
    alt: "Rejestracja"
  - src: "./screenshots/navigation.webp"
    alt: "Menu po zalogowaniu"
  - src: "./screenshots/account.webp"
    alt: "Zmiana danych konta"
  - src: "./screenshots/password.webp"
    alt: "Zmiana hasła"
  - src: "./screenshots/keys.webp"
    alt: "Generowanie kluczy RSA"
  - src: "./screenshots/aes.webp"
    alt: "Szyfrowanie pliku AES"
  - src: "./screenshots/sign.webp"
    alt: "Tworzenie podpisu cyfrowego"
  - src: "./screenshots/verify.webp"
    alt: "Weryfikacja podpisu"
---

## Co robi

- Generuje parę kluczy RSA dla użytkownika.
- Podpisuje pliki PDF, DOCX i TXT kluczem prywatnym i sprawdza podpis kluczem publicznym. Weryfikacja pokazuje, czy plik zmienił się po podpisaniu.
- Szyfruje i odszyfrowuje pliki algorytmem AES.

## Jak jest zbudowana

- Frontend w React z Tailwind CSS, API w ASP.NET Core, dane w SQL Server.
- Podpis to skrót dokumentu zaszyfrowany kluczem prywatnym RSA; weryfikacja porównuje go ze skrótem pliku.
- Uwierzytelnianie przez JWT, wrażliwe dane w bazie szyfrowane AES, komunikacja po HTTPS.
