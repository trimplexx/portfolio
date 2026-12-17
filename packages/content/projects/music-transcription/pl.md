---
name: "Transkrypcja nagrań gitarowych na tabulaturę"
context: "Praca magisterska, Politechnika Śląska"
category: "thesis"
order: 1
year: "2025"
role: "Samodzielna praca badawcza"
tech:
  - "Python"
  - "PyTorch"
  - "librosa"
  - "nnAudio"
  - "mirdata"
  - "mir_eval"
  - "pretty_midi"
summary:
  - "Sieć neuronowa (CRNN) słucha nagrania gitary i zapisuje, na której strunie i którym progu zagrano każdy dźwięk."
links:
  code:
    - "https://github.com/trimplexx/music-transcription"
  document: "/documents/lukasz-krawczyk-praca-magisterska.pdf"
tab:
  - chords: ["D", "E", "A", "D"]
    staff: |
      e|--------2---|--------0---|--------0---|--------2---|
      B|------3---3-|------0---0-|------2---2-|------3---3-|
      G|----2-------|----1-------|----2-------|----2-------|
      D|-0----------|------------|------------|-0----------|
      A|------------|------------|-0----------|------------|
      E|------------|-0----------|------------|------------|
  - chords: ["B", "E", "E", "F"]
    staff: |
      e|--------2---|--------0---|--------0---|--------1---|
      B|------4---4-|------0---0-|------0---0-|------1---1-|
      G|----4-------|----1-------|----1-------|----2-------|
      D|------------|------------|------------|------------|
      A|-2----------|------------|------------|------------|
      E|------------|-0----------|-0----------|-1----------|
---

## Problem

Tabulatura mówi, którą strunę i który próg zagrać. Ten sam dźwięk da się zagrać w kilku miejscach gryfu, a w nagraniu brzmi naraz do sześciu strun, więc sama detekcja wysokości dźwięku nie wystarcza: model musi rozstrzygnąć też palcowanie.

## Jak to działa

- **Wejście:** spektrogram CQT z nagrania 22,05 kHz, 168 pasm (7 oktaw po 24) od E2, krok 512 próbek, czyli około 23 ms na ramkę.
- **Enkoder:** pięć warstw konwolucyjnych (32–128 kanałów) z BatchNorm i ReLU. Pooling działa tylko w osi częstotliwości, więc model zachowuje pełną rozdzielczość w czasie.
- **Sekwencja:** dwuwarstwowy dwukierunkowy GRU (768 jednostek, dropout 0,5) daje każdej ramce kontekst z sąsiednich ramek.
- **Wyjście:** dwie głowice uczone razem. Jedna wykrywa początki dźwięków na każdej z 6 strun, druga klasyfikuje próg (20 progów, struna pusta i cisza).
- **Augmentacja:** zmiana tempa, szum, pogłos, filtr pasmowy, przesterowanie i SpecAugment, żeby model radził sobie z amatorskimi nagraniami.
- **Eksport:** tabulatura tekstowa i plik MIDI.

## Dane i wyniki

- GuitarSet: 360 nagrań od 6 gitarzystów, podział 80/10/10 (288/36/36 utworów).
- Na zbiorze testowym F1 wynosi 0,874 dla rozpoznawania wysokości dźwięków (MPE) i 0,857 dla zgodności tabulatury (TDR).
