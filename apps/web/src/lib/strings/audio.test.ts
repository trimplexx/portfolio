import { describe, expect, it } from "vitest";
import { pluck } from "./audio";

const rms = (samples: Float32Array) =>
  Math.sqrt(samples.reduce((sum, sample) => sum + sample * sample, 0) / samples.length);

describe("pluck", () => {
  it("renders the requested duration", () => {
    expect(pluck({ frequency: 440, sampleRate: 8000, seconds: 0.5 })).toHaveLength(4000);
  });

  it("repeats with the period of the note", () => {
    const samples = pluck({ frequency: 400, sampleRate: 8000, seconds: 0.2, random: () => 0.75 });
    expect(samples[0]).toBeCloseTo(0.5);
    expect(samples[20]).toBeCloseTo(0.4985);
  });

  it("decays over time", () => {
    const samples = pluck({ frequency: 220, sampleRate: 8000, seconds: 3 });
    expect(rms(samples.subarray(23000))).toBeLessThan(rms(samples.subarray(0, 1000)) / 4);
  });
});
