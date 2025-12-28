/**
 * Tests for array utility functions
 */

import { shuffleArray, pickRandomItems } from './array'

describe('Array Utilities', () => {
  describe('shuffleArray', () => {
    it('should return an array with the same length', () => {
      const original = [1, 2, 3, 4, 5]
      const shuffled = shuffleArray(original)
      expect(shuffled).toHaveLength(original.length)
    })

    it('should contain all original elements', () => {
      const original = [1, 2, 3, 4, 5]
      const shuffled = shuffleArray(original)
      expect(shuffled.sort()).toEqual(original.sort())
    })

    it('should not modify the original array', () => {
      const original = [1, 2, 3, 4, 5]
      const originalCopy = [...original]
      shuffleArray(original)
      expect(original).toEqual(originalCopy)
    })

    it('should produce different orders (probabilistic test)', () => {
      const original = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      const results = new Set()
      
      // Run shuffle 100 times and check we get different results
      for (let i = 0; i < 100; i++) {
        const shuffled = shuffleArray(original)
        results.add(shuffled.join(','))
      }
      
      // Should have multiple different orderings
      expect(results.size).toBeGreaterThan(1)
    })

    it('should handle empty array', () => {
      const original: number[] = []
      const shuffled = shuffleArray(original)
      expect(shuffled).toEqual([])
    })

    it('should handle single element array', () => {
      const original = [1]
      const shuffled = shuffleArray(original)
      expect(shuffled).toEqual([1])
    })
  })

  describe('pickRandomItems', () => {
    it('should return requested number of items', () => {
      const original = [1, 2, 3, 4, 5]
      const picked = pickRandomItems(original, 3)
      expect(picked).toHaveLength(3)
    })

    it('should return all items if count exceeds array length', () => {
      const original = [1, 2, 3]
      const picked = pickRandomItems(original, 10)
      expect(picked).toHaveLength(3)
    })

    it('should return subset of original items', () => {
      const original = [1, 2, 3, 4, 5]
      const picked = pickRandomItems(original, 3)
      picked.forEach(item => {
        expect(original).toContain(item)
      })
    })

    it('should not modify original array', () => {
      const original = [1, 2, 3, 4, 5]
      const originalCopy = [...original]
      pickRandomItems(original, 3)
      expect(original).toEqual(originalCopy)
    })
  })
})
