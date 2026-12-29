export function recolor(frame: string[], swaps: Record<string, string>): string[] {
  return frame.map((row) => [...row].map((symbol) => swaps[symbol] ?? symbol).join(''));
}
