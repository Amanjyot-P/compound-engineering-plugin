import { describe, expect, test } from "bun:test"
import { clampLineCount } from "./helpers/dummy-omp-workflow-fixture"

describe("clampLineCount", () => {
  test("clamps a value above the max down to the max", () => {
    expect(clampLineCount(50, 10)).toBe(10)
  })

  test("passes through a value within range", () => {
    expect(clampLineCount(5, 10)).toBe(5)
  })

  test("floors negative values to zero", () => {
    expect(clampLineCount(-3, 10)).toBe(0)
  })

  test("throws when max is negative", () => {
    expect(() => clampLineCount(1, -1)).toThrow("max must be non-negative")
  })
})
