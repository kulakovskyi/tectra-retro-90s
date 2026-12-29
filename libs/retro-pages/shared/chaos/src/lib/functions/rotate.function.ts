export function rotate(symbol: string): string {
  const base = symbol >= 'a' ? 97 : 65;
  return String.fromCharCode(((symbol.charCodeAt(0) - base + 13) % 26) + base);
}
