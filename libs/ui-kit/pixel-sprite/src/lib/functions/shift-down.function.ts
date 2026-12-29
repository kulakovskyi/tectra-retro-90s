export function shiftDown(frame: string[]): string[] {
  return ['.'.repeat(frame[0].length), ...frame.slice(0, -1)];
}
