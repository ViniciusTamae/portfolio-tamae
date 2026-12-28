/** Sorteio com semente: a figura sai igual a cada desenho e a cada mudança de tamanho. */
export function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (Math.imul(state ^ (state >>> 15), 2246822519) + 0x9e3779b9) | 0;
    return ((state ^ (state >>> 13)) >>> 0) / 4294967296;
  };
}

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export const easeOut = (value: number) => 1 - Math.pow(1 - value, 3);
export const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;
