export const locales = ["pl", "en"] as const;
export type Locale = (typeof locales)[number];
export const sections = ["about", "work", "studies"] as const;

const pl = {
  title: "Łukasz Krawczyk: programista C# i React",
  description: "Programista C# i React z Gdańska. Praca, projekty i studia.",
  tagline: "Programista C# i React.",
  strings: {
    label: "Sześć strun gitary z chwytem akordu C#",
    hint: "przeciągnij po strunach: to akord C#",
    soundOn: "dźwięk: wł.",
    soundOff: "dźwięk: wył.",
  },
  nav: {
    label: "Główna",
    about: "O mnie",
    work: "Praca",
    studies: "Studia",
  },
  otherLocale: { name: "English", short: "EN" },
  about: {
    heading: "O mnie",
    copyHint: "kliknij adres, żeby go skopiować",
    copied: "skopiowano",
    stack: "Stack technologiczny",
    daily: "Na co dzień",
    basics: "Znam podstawy",
    cat: "Mój kot",
  },
  cv: { pl: "CV (PL)", en: "CV (EN)" },
  newTab: "(otwiera się w nowej karcie)",
  work: {
    heading: "Praca",
    timeline: "Oś czasu pracy",
    previous: "Wcześniejsze",
    next: "Późniejsze",
  },
  projects: {
    readMore: "Czytaj więcej",
    back: "Strona główna",
    year: "Rok",
    role: "Rola",
    team: "Zespół",
    solo: "Samodzielnie",
    tech: "Technologie",
    links: "Linki",
    code: "Kod",
    document: "Praca (PDF)",
    screenshots: "Zrzuty ekranu",
    enlarge: "Powiększ",
    close: "Zamknij",
  },
  studies: {
    heading: "Studia",
    summary: "Informatyka, Politechnika Śląska: inżynierka 2020–2024, magisterka 2024–2025.",
    thesis: "praca magisterska",
    tab: "Fragment tabulatury",
    table: {
      caption: "Projekty ze studiów",
      name: "Nazwa",
      description: "Opis",
      tech: "Technologia",
    },
  },
  footer: { contact: "Kontakt", source: "Kod źródłowy" },
  notFound: { heading: "Nie ma takiej strony", home: "Strona główna" },
};

export type Dictionary = typeof pl;

const en: Dictionary = {
  title: "Łukasz Krawczyk: C# and React developer",
  description: "C# and React developer based in Gdańsk. Work, projects and studies.",
  tagline: "C# and React developer.",
  strings: {
    label: "Six guitar strings fretted as a C# chord",
    hint: "drag across the strings: it is a C# chord",
    soundOn: "sound: on",
    soundOff: "sound: off",
  },
  nav: {
    label: "Main",
    about: "About",
    work: "Work",
    studies: "Studies",
  },
  otherLocale: { name: "Polski", short: "PL" },
  about: {
    heading: "About",
    copyHint: "click the address to copy it",
    copied: "copied",
    stack: "Tech stack",
    daily: "Day to day",
    basics: "Familiar with",
    cat: "My cat",
  },
  cv: { pl: "CV (PL)", en: "CV (EN)" },
  newTab: "(opens in a new tab)",
  work: { heading: "Work", timeline: "Work timeline", previous: "Earlier", next: "Later" },
  projects: {
    readMore: "Read more",
    back: "Home",
    year: "Year",
    role: "Role",
    team: "Team",
    solo: "Solo",
    tech: "Technologies",
    links: "Links",
    code: "Code",
    document: "Thesis (PDF, in Polish)",
    screenshots: "Screenshots",
    enlarge: "Enlarge",
    close: "Close",
  },
  studies: {
    heading: "Studies",
    summary:
      "Computer Science, Silesian University of Technology: BSc (Eng.) 2020–2024, MSc 2024–2025.",
    thesis: "master's thesis",
    tab: "Tablature excerpt",
    table: {
      caption: "University projects",
      name: "Name",
      description: "Description",
      tech: "Technology",
    },
  },
  footer: { contact: "Contact", source: "Source code" },
  notFound: { heading: "This page does not exist", home: "Home page" },
};

const dictionaries: Record<Locale, Dictionary> = { pl, en };

export function toLocale(value: string | undefined): Locale {
  return value === "en" ? "en" : "pl";
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
