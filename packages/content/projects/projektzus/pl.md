---
name: "ProjektZUS"
category: "study"
order: 10
year: "2022–2023"
role: "Całość"
tech:
  - "C#"
  - ".NET 6"
  - "Windows Forms"
  - "SQL Server"
  - "ADO.NET"
summary:
  - "Kalkulator składek ZUS, na którym uczyłem się programowania obiektowego."
links:
  code:
    - "https://github.com/trimplexx/ProjektZUS"
---

## Co robi

- Po zalogowaniu użytkownik prowadzi listę pracowników z danymi i wynagrodzeniem brutto.
- Aplikacja liczy dla nich składki ZUS i pokazuje podsumowanie.

## Jak jest zbudowany

- Windows Forms na .NET 6, każda zakładka to osobny formularz.
- Dane w SQL Server, zapytania przez ADO.NET (`SqlConnection`, `SqlCommand`), błędy obsługiwane własnymi wyjątkami.
