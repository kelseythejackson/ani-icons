/** Gzip sizes of the built package. See measure.mjs. */
export function measure(dist?: string): {
  base: number;
  icons: Record<string, number>;
  total: number;
  playback: number;
  status: number;
};
