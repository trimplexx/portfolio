---
name: "ProjektZUS"
category: "study"
order: 10
year: "2022–2023"
role: "Everything"
tech:
  - "C#"
  - ".NET 6"
  - "Windows Forms"
  - "SQL Server"
  - "ADO.NET"
summary:
  - "A calculator for Polish social security contributions (ZUS) that I used to learn object-oriented programming."
links:
  code:
    - "https://github.com/trimplexx/ProjektZUS"
---

## What it does

- After signing in, the user keeps a list of employees with their details and gross pay.
- The app calculates their Polish social security (ZUS) contributions and shows a summary.

## How it is built

- Windows Forms on .NET 6, with each tab as a separate form.
- Data in SQL Server, queried through ADO.NET (`SqlConnection`, `SqlCommand`), with errors handled by custom exceptions.
