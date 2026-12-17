export interface GuitarString {
  frequency: number | null;
  fret: number | null;
  width: number;
}

export const cSharpMajor = {
  label: "C#",
  baseFret: 4,
  fretLines: [0.58, 0.66, 0.74, 0.82, 0.9],
  strings: [
    { frequency: 415.3, fret: 4, width: 1 },
    { frequency: 349.23, fret: 6, width: 1.4 },
    { frequency: 277.18, fret: 6, width: 1.8 },
    { frequency: 207.65, fret: 6, width: 2.2 },
    { frequency: 138.59, fret: 4, width: 2.6 },
    { frequency: null, fret: null, width: 3 },
  ] satisfies GuitarString[],
} as const;
