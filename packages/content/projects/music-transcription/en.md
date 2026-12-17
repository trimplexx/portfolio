---
name: "Transcribing guitar recordings into tablature"
context: "Master's thesis, Silesian University of Technology"
category: "thesis"
order: 1
year: "2025"
role: "Independent research"
tech:
  - "Python"
  - "PyTorch"
  - "librosa"
  - "nnAudio"
  - "mirdata"
  - "mir_eval"
  - "pretty_midi"
summary:
  - "A neural network (CRNN) listens to a guitar recording and writes down the string and fret of every note played."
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

## The problem

Tablature says which string and fret to play. The same pitch can be played in several places on the neck, and up to six strings sound at once in a recording, so pitch detection alone is not enough: the model also has to decide the fingering.

## How it works

- **Input:** a CQT spectrogram of a 22.05 kHz recording, 168 bins (7 octaves of 24) from E2, hop of 512 samples, about 23 ms per frame.
- **Encoder:** five convolutional layers (32–128 channels) with BatchNorm and ReLU. Pooling runs only along frequency, so the model keeps full time resolution.
- **Sequence:** a two-layer bidirectional GRU (768 units, dropout 0.5) gives every frame context from its neighbours.
- **Output:** two heads trained together. One detects note onsets on each of the 6 strings, the other classifies the fret (20 frets, open string and silence).
- **Augmentation:** time stretch, noise, reverb, band-pass EQ, clipping and SpecAugment, so the model copes with amateur recordings.
- **Export:** text tablature and a MIDI file.

## Data and results

- GuitarSet: 360 recordings by 6 guitarists, split 80/10/10 (288/36/36 tracks).
- On the test split, F1 is 0.874 for multi-pitch estimation (MPE) and 0.857 for tablature agreement (TDR).
