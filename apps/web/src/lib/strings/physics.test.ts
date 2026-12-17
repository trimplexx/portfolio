import { describe, expect, it } from "vitest";
import { createString, crossed, shapeGrab, step } from "./physics";

describe("shapeGrab", () => {
  it("bends the string into a triangle peaking under the pointer", () => {
    const string = createString(0.4, 11);
    string.grabX = 0.3;
    string.grabDepth = 12;
    shapeGrab(string);
    expect(string.y[0]).toBe(0);
    expect(string.y[3]).toBe(12);
    expect(string.y[10]).toBe(0);
  });
});

describe("step", () => {
  it("keeps a string at rest still", () => {
    const string = createString(0.4);
    expect(step(string)).toBe(0);
  });

  it("lets a released string fade out", () => {
    const string = createString(0.4);
    string.grabX = 0.5;
    string.grabDepth = 20;
    shapeGrab(string);
    const early = step(string);
    for (let i = 0; i < 600; i++) step(string);
    expect(step(string)).toBeLessThan(early / 10);
  });
});

describe("crossed", () => {
  it("detects the pointer moving across the string line", () => {
    expect(crossed(90, 110, 100)).toBe(true);
    expect(crossed(110, 90, 100)).toBe(true);
  });

  it("ignores movement on one side of the line", () => {
    expect(crossed(80, 95, 100)).toBe(false);
    expect(crossed(100, 100, 100)).toBe(false);
  });
});
