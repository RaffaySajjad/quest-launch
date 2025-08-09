import { describe, it, expect } from 'vitest'

describe('Basic test setup', () => {
  it('should work correctly', () => {
    expect(1 + 1).toBe(2)
  })
  
  it('should handle string operations', () => {
    expect('Fun Marketing').toContain('Marketing')
  })
})