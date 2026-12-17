export interface PluckOptions {
  frequency: number;
  sampleRate: number;
  seconds: number;
  random?: () => number;
}

export function pluck({
  frequency,
  sampleRate,
  seconds,
  random = Math.random,
}: PluckOptions): Float32Array<ArrayBuffer> {
  const length = Math.floor(sampleRate * seconds);
  const period = Math.max(2, Math.round(sampleRate / frequency));
  const decay = 0.4985;
  const ring = Float32Array.from({ length: period }, () => random() * 2 - 1);
  const samples = new Float32Array(length);
  let index = 0;
  for (let i = 0; i < length; i++) {
    const current = ring[index];
    const next = ring[(index + 1) % period];
    samples[i] = current;
    ring[index] = decay * (current + next);
    index = (index + 1) % period;
  }
  return samples;
}
