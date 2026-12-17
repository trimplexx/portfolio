export interface StringState {
  y: Float32Array;
  v: Float32Array;
  tension: number;
  grabbed: boolean;
  grabX: number;
  grabDepth: number;
}

export const pointsPerString = 56;
export const damping = 0.985;

export function createString(tension: number, points = pointsPerString): StringState {
  return {
    y: new Float32Array(points),
    v: new Float32Array(points),
    tension,
    grabbed: false,
    grabX: 0.5,
    grabDepth: 0,
  };
}

export function shapeGrab(string: StringState): void {
  const { y, v } = string;
  const last = y.length - 1;
  const peak = Math.min(last - 1, Math.max(1, Math.round(string.grabX * last)));
  for (let j = 0; j <= last; j++) {
    y[j] =
      j <= peak ? (string.grabDepth * j) / peak : (string.grabDepth * (last - j)) / (last - peak);
    v[j] = 0;
  }
}

export function step(string: StringState): number {
  if (string.grabbed) {
    shapeGrab(string);
    return Math.abs(string.grabDepth) * 20;
  }
  const { y, v, tension } = string;
  let energy = 0;
  for (let j = 1; j < y.length - 1; j++) {
    v[j] = (v[j] + tension * (y[j - 1] + y[j + 1] - 2 * y[j])) * damping;
  }
  for (let j = 1; j < y.length - 1; j++) {
    y[j] = y[j] + v[j];
    energy += Math.abs(y[j]);
  }
  return energy;
}

export function crossed(previous: number, current: number, line: number): boolean {
  return previous !== current && (previous - line) * (current - line) <= 0;
}
