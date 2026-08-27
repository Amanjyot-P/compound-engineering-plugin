// Test-only fixture for the Multica-to-GitHub OMP workflow integration test.
// Not imported by any production code.

export function clampLineCount(value: number, max: number): number {
  if (max < 0) throw new Error("max must be non-negative")
  if (value < 0) return 0
  return Math.min(value, max)
}
