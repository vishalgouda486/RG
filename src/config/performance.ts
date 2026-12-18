export function quality() {
  return (navigator.hardwareConcurrency || 4) <= 2
    ? 0
    : innerWidth < 800 || navigator.hardwareConcurrency < 8
      ? 1
      : 2;
}
export const pixels = [1, 1.25, 1.7],
  counts = [120, 290, 680];
